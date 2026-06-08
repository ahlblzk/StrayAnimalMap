package com.strayanimalmap.data

data class DashboardMetric(
    val label: String,
    val value: String,
    val delta: String,
)

data class Animal(
    val id: String,
    val name: String,
    val species: String,
    val trait: String,
    val status: String,
    val urgency: String,
    val location: String,
    val followers: Int,
    val sightings: Int,
    val updatedAt: String,
    val followed: Boolean = false,
)

data class RescueReport(
    val id: String,
    val title: String,
    val reporter: String,
    val status: String,
    val createdAt: String,
    val location: String,
    val detail: String,
)

data class RescueTask(
    val id: String,
    val title: String,
    val status: String,
    val priority: String,
    val assignee: String,
    val dueAt: String,
)

data class FeedItem(
    val id: String,
    val kind: String,
    val title: String,
    val body: String,
    val createdAt: String,
)

data class UserProfile(
    val name: String,
    val role: String,
    val city: String,
    val points: Int,
    val completedTasks: Int,
    val activeAnimals: Int,
)

data class RescueUiState(
    val metrics: List<DashboardMetric> = emptyList(),
    val animals: List<Animal> = emptyList(),
    val reports: List<RescueReport> = emptyList(),
    val tasks: List<RescueTask> = emptyList(),
    val feed: List<FeedItem> = emptyList(),
    val profile: UserProfile = UserProfile("", "", "", 0, 0, 0),
)
