package com.strayanimalmap.data

import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.update
import kotlinx.coroutines.withContext
import com.strayanimalmap.BuildConfig
import org.json.JSONArray
import org.json.JSONObject
import java.net.HttpURLConnection
import java.net.URL

interface RescueRepository {
    val state: StateFlow<RescueUiState>
    suspend fun refresh()
    suspend fun toggleFollow(animalId: String)
    suspend fun submitReport(title: String, location: String, detail: String)
    suspend fun completeTask(taskId: String)
}

class ApiRescueRepository(
    private val baseUrl: String = BuildConfig.API_BASE_URL,
    private val fallback: InMemoryRescueRepository = InMemoryRescueRepository(),
) : RescueRepository {
    private val _state = MutableStateFlow(fallback.state.value)
    override val state: StateFlow<RescueUiState> = _state.asStateFlow()

    override suspend fun refresh() {
        runCatching {
            val dashboard = getJsonObject("/dashboard")
            _state.value = _state.value.copy(
                metrics = dashboard.getJSONArray("stats").mapObjects {
                    DashboardMetric(
                        label = it.getString("label"),
                        value = it.get("value").toString(),
                        delta = it.getString("delta"),
                    )
                },
                animals = getJsonArray("/animals").mapObjects { it.toAnimal() },
                reports = getJsonArray("/reports").mapObjects { it.toReport() },
                tasks = getJsonArray("/tasks").mapObjects { it.toTask() },
                feed = getJsonArray("/feed").mapObjects { it.toFeedItem() },
            )
        }.onFailure {
            _state.value = fallback.state.value
        }
    }

    override suspend fun toggleFollow(animalId: String) {
        _state.update { current ->
            current.copy(
                animals = current.animals.map { animal ->
                    if (animal.id == animalId) {
                        val followed = !animal.followed
                        animal.copy(followed = followed, followers = animal.followers + if (followed) 1 else -1, updatedAt = "刚刚")
                    } else {
                        animal
                    }
                },
            )
        }
    }

    override suspend fun submitReport(title: String, location: String, detail: String) {
        val created = postJson(
            path = "/reports",
            payload = JSONObject()
                .put("title", title)
                .put("location", location)
                .put("detail", detail)
                .put("reporter", _state.value.profile.name),
        ).toReport()
        _state.update { current ->
            current.copy(
                reports = listOf(created) + current.reports,
                feed = listOf(FeedItem("FD-${System.currentTimeMillis()}", "线索", title, "新线索已提交到后台审核。", "刚刚")) + current.feed,
            )
        }
    }

    override suspend fun completeTask(taskId: String) {
        runCatching {
            patchJson("/tasks/$taskId", JSONObject().put("status", "done")).toTask()
        }
        _state.update { current ->
            current.copy(
                tasks = current.tasks.map { task ->
                    if (task.id == taskId) task.copy(status = "done", assignee = current.profile.name, dueAt = "已完成") else task
                },
                feed = listOf(FeedItem("FD-${System.currentTimeMillis()}", "回执", "任务 $taskId 已完成", "处理状态已同步到任务面板。", "刚刚")) + current.feed,
            )
        }
    }

    private suspend fun getJsonArray(path: String): JSONArray = withContext(Dispatchers.IO) {
        JSONArray(request(path, "GET"))
    }

    private suspend fun getJsonObject(path: String): JSONObject = withContext(Dispatchers.IO) {
        JSONObject(request(path, "GET"))
    }

    private suspend fun postJson(path: String, payload: JSONObject): JSONObject = withContext(Dispatchers.IO) {
        JSONObject(request(path, "POST", payload))
    }

    private suspend fun patchJson(path: String, payload: JSONObject): JSONObject = withContext(Dispatchers.IO) {
        JSONObject(request(path, "PATCH", payload, admin = true))
    }

    private fun request(path: String, method: String, payload: JSONObject? = null, admin: Boolean = false): String {
        val connection = URL("$baseUrl$path").openConnection() as HttpURLConnection
        connection.requestMethod = method
        connection.connectTimeout = 4_000
        connection.readTimeout = 4_000
        connection.setRequestProperty("Content-Type", "application/json")
        if (admin) connection.setRequestProperty("Authorization", "Bearer local-admin-token")
        if (payload != null) {
            connection.doOutput = true
            connection.outputStream.use { it.write(payload.toString().toByteArray()) }
        }
        val stream = if (connection.responseCode in 200..299) connection.inputStream else connection.errorStream
        return stream.bufferedReader().use { it.readText() }
    }
}

class InMemoryRescueRepository : RescueRepository {
    private val initialState = RescueUiState(
        metrics = listOf(
            DashboardMetric("活跃动物", "128", "+12%"),
            DashboardMetric("待审核线索", "24", "+3"),
            DashboardMetric("执行中任务", "17", "9 urgent"),
            DashboardMetric("认证志愿者", "942", "+86"),
        ),
        animals = listOf(
            Animal("AN-001", "小橙", "猫", "左耳缺口", "verified", "normal", "青龙桥附近", 32, 14, "2 分钟前"),
            Animal("AN-002", "小白", "狗", "后腿轻微跛行", "urgent", "urgent", "城西桥下辅路", 18, 7, "刚刚"),
            Animal("AN-003", "墨点", "猫", "奶牛色", "stable", "stable", "桂花公园东门", 21, 19, "18 分钟前"),
        ),
        reports = listOf(
            RescueReport("RP-20240601", "城西桥下发现跛行犬", "林夏", "pending", "10 分钟前", "城西桥下辅路", "需要尽快复核并派车。"),
            RescueReport("RP-20240602", "青龙桥投喂点新增猫粮桶", "阿风", "approved", "26 分钟前", "青龙桥附近", "已同步到投喂点地图。"),
        ),
        tasks = listOf(
            RescueTask("TK-001", "小白现场转运", "doing", "urgent", "林夏", "今天 18:30"),
            RescueTask("TK-002", "补充投喂点清水", "open", "normal", "未分配", "今天 20:00"),
            RescueTask("TK-003", "小橙体外驱虫回执", "done", "normal", "阿风", "已完成"),
        ),
        feed = listOf(
            FeedItem("FD-001", "投喂点", "青龙桥投喂点已更换防雨箱", "志愿者上传了新的现场照片，周边线索稳定。", "5 分钟前"),
            FeedItem("FD-002", "回执", "小白转运已提交回执", "任务完成状态已同步给管理端。", "22 分钟前"),
        ),
        profile = UserProfile("林夏", "志愿者", "杭州", 1860, 28, 12),
    )

    private val _state = MutableStateFlow(initialState)
    override val state: StateFlow<RescueUiState> = _state.asStateFlow()

    override suspend fun refresh() = Unit

    override suspend fun toggleFollow(animalId: String) {
        _state.update { current ->
            current.copy(
                animals = current.animals.map { animal ->
                    if (animal.id == animalId) {
                        val followed = !animal.followed
                        animal.copy(followed = followed, followers = animal.followers + if (followed) 1 else -1, updatedAt = "刚刚")
                    } else {
                        animal
                    }
                },
            )
        }
    }

    override suspend fun submitReport(title: String, location: String, detail: String) {
        val next = RescueReport("RP-${System.currentTimeMillis()}", title, _state.value.profile.name, "pending", "刚刚", location, detail)
        _state.update { current ->
            current.copy(
                reports = listOf(next) + current.reports,
                feed = listOf(FeedItem("FD-${System.currentTimeMillis()}", "线索", title, "新线索已提交到后台审核。", "刚刚")) + current.feed,
            )
        }
    }

    override suspend fun completeTask(taskId: String) {
        _state.update { current ->
            current.copy(
                tasks = current.tasks.map { task ->
                    if (task.id == taskId) task.copy(status = "done", assignee = current.profile.name, dueAt = "已完成") else task
                },
                feed = listOf(FeedItem("FD-${System.currentTimeMillis()}", "回执", "任务 $taskId 已完成", "处理状态已同步到任务面板。", "刚刚")) + current.feed,
            )
        }
    }
}

private fun JSONObject.toAnimal(): Animal = Animal(
    id = getString("id"),
    name = getString("name"),
    species = optString("species", "未知"),
    trait = optString("trait", ""),
    status = optString("status", "pending"),
    urgency = optString("urgency", "normal"),
    location = optString("location", ""),
    followers = optInt("followers", 0),
    sightings = optInt("sightings", 0),
    updatedAt = optString("updatedAt", "刚刚"),
)

private fun JSONObject.toReport(): RescueReport = RescueReport(
    id = getString("id"),
    title = getString("title"),
    reporter = optString("reporter", "匿名用户"),
    status = optString("status", "pending"),
    createdAt = optString("createdAt", "刚刚"),
    location = optString("location", ""),
    detail = optString("detail", ""),
)

private fun JSONObject.toTask(): RescueTask = RescueTask(
    id = getString("id"),
    title = getString("title"),
    status = optString("status", "open"),
    priority = optString("priority", "normal"),
    assignee = optString("assignee", "未分配"),
    dueAt = optString("dueAt", ""),
)

private fun JSONObject.toFeedItem(): FeedItem = FeedItem(
    id = getString("id"),
    kind = optString("kind", "动态"),
    title = getString("title"),
    body = optString("body", ""),
    createdAt = optString("createdAt", "刚刚"),
)

private inline fun <T> JSONArray.mapObjects(transform: (JSONObject) -> T): List<T> =
    (0 until length()).map { index -> transform(getJSONObject(index)) }
