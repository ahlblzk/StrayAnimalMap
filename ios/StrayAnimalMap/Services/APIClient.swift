import Foundation

actor APIClient {
    static let shared = APIClient()

    private let baseURL = URL(string: Bundle.main.object(forInfoDictionaryKey: "API_BASE_URL") as? String ?? "http://127.0.0.1:8787/api")!
    private let session = URLSession.shared
    private let decoder: JSONDecoder = {
        let decoder = JSONDecoder()
        decoder.dateDecodingStrategy = .iso8601
        return decoder
    }()

    func loadAnimals() async -> [RescueAnimal] {
        await load("/animals", fallback: MockData.animals)
    }

    func loadTasks() async -> [RescueTask] {
        await load("/tasks", fallback: MockData.tasks)
    }

    func loadFeed() async -> [FeedPost] {
        await load("/feed", fallback: MockData.feed)
    }

    func loadReports() async -> [FieldReport] {
        await load("/reports", fallback: MockData.reports)
    }

    func loadProfile() async -> VolunteerProfile {
        MockData.profile
    }

    func submitReport(title: String, species: String, trait: String, location: String, detail: String, reporter: String) async -> FieldReport {
        let payload: [String: String] = [
            "title": title,
            "species": species,
            "trait": trait,
            "location": location,
            "detail": detail,
            "reporter": reporter
        ]
        return await send("/reports", method: "POST", payload: payload, fallback: FieldReport(id: "RP-\(Int(Date().timeIntervalSince1970))", title: title, reporter: reporter, status: "pending", createdAt: "刚刚", location: location, detail: detail))
    }

    func completeTask(_ taskId: String) async -> RescueTask? {
        await send("/tasks/\(taskId)", method: "PATCH", payload: ["status": "done"], admin: true, fallback: nil as RescueTask?)
    }

    private func load<T: Decodable>(_ path: String, fallback: T) async -> T {
        do {
            let (data, response) = try await session.data(from: endpoint(path))
            guard (response as? HTTPURLResponse)?.statusCode ?? 500 < 300 else { return fallback }
            return try decoder.decode(T.self, from: data)
        } catch {
            return fallback
        }
    }

    private func send<T: Decodable, P: Encodable>(_ path: String, method: String, payload: P, admin: Bool = false, fallback: T) async -> T {
        do {
            var request = URLRequest(url: endpoint(path))
            request.httpMethod = method
            request.setValue("application/json", forHTTPHeaderField: "Content-Type")
            if admin {
                request.setValue("Bearer local-admin-token", forHTTPHeaderField: "Authorization")
            }
            request.httpBody = try JSONEncoder().encode(payload)
            let (data, response) = try await session.data(for: request)
            guard (response as? HTTPURLResponse)?.statusCode ?? 500 < 300 else { return fallback }
            return try decoder.decode(T.self, from: data)
        } catch {
            return fallback
        }
    }

    private func endpoint(_ path: String) -> URL {
        baseURL.appendingPathComponent(path.trimmingCharacters(in: CharacterSet(charactersIn: "/")))
    }
}

enum MockData {
    static let animals: [RescueAnimal] = [
        .init(id: "AN-001", name: "小橙", species: "猫", trait: "左耳缺口", status: .verified, urgency: .normal, location: "青龙桥附近", latitude: 30.27442, longitude: 120.15518, sightings: 14, followers: 32, tasks: 1, lastSeen: "2 分钟前", note: "固定投喂点附近活动，状态稳定。"),
        .init(id: "AN-002", name: "小白", species: "狗", trait: "后腿轻微跛行", status: .urgent, urgency: .urgent, location: "城西桥下辅路", latitude: 30.27936, longitude: 120.14592, sightings: 7, followers: 18, tasks: 2, lastSeen: "刚刚", note: "需要转运和笼具支持。"),
        .init(id: "AN-003", name: "墨点", species: "猫", trait: "奶牛色", status: .stable, urgency: .stable, location: "桂花公园东门", latitude: 30.26781, longitude: 120.16402, sightings: 19, followers: 21, tasks: 0, lastSeen: "18 分钟前", note: "已绝育，投喂点维护正常。")
    ]

    static let reports: [FieldReport] = [
        .init(id: "RP-001", title: "城西桥下发现跛行犬", reporter: "林夏", status: "pending", createdAt: "10 分钟前", location: "城西桥下辅路", detail: "需要尽快复核并派车。")
    ]

    static let tasks: [RescueTask] = [
        .init(id: "TK-001", title: "小白现场转运", status: "doing", priority: "urgent", assignee: "林夏", dueAt: "今天 18:30"),
        .init(id: "TK-002", title: "补充投喂点清水", status: "open", priority: "normal", assignee: "未分配", dueAt: "今天 20:00"),
        .init(id: "TK-003", title: "小橙体外驱虫回执", status: "done", priority: "normal", assignee: "阿风", dueAt: "已完成")
    ]

    static let feed: [FeedPost] = [
        .init(id: "FD-001", kind: "投喂点", title: "青龙桥投喂点已更换防雨箱", body: "雨天不再泡水，线索稳定。"),
        .init(id: "FD-002", kind: "回执", title: "小白转运回执已提交", body: "任务完成状态已同步。")
    ]

    static let profile = VolunteerProfile(name: "林夏", city: "杭州", verified: true, sightingCount: 19, acceptedTasks: 4, completedTasks: 3, publishedReports: 2)
}
