import Foundation

@MainActor
final class AppStore: ObservableObject {
    @Published var animals: [RescueAnimal] = []
    @Published var reports: [FieldReport] = []
    @Published var tasks: [RescueTask] = []
    @Published var feed: [FeedPost] = []
    @Published var profile = MockData.profile
    @Published var lastSyncStatus = "准备同步"

    init() {
        Task { await refresh() }
    }

    func refresh() async {
        async let animals = APIClient.shared.loadAnimals()
        async let reports = APIClient.shared.loadReports()
        async let tasks = APIClient.shared.loadTasks()
        async let feed = APIClient.shared.loadFeed()
        async let profile = APIClient.shared.loadProfile()

        self.animals = await animals
        self.reports = await reports
        self.tasks = await tasks
        self.feed = await feed
        self.profile = await profile
        self.lastSyncStatus = "已同步 \(Date().formatted(date: .omitted, time: .shortened))"
    }

    func submitReport(species: String, trait: String, location: String, note: String) async {
        let title = "\(location) 发现\(species)"
        let report = await APIClient.shared.submitReport(title: title, species: species, trait: trait, location: location, detail: note, reporter: profile.name)
        reports.insert(report, at: 0)
        feed.insert(.init(id: "FD-\(Int(Date().timeIntervalSince1970))", kind: "线索", title: title, body: "新线索已提交到后台审核。"), at: 0)
        lastSyncStatus = "线索已提交"
    }

    func completeTask(_ task: RescueTask) async {
        _ = await APIClient.shared.completeTask(task.id)
        if let index = tasks.firstIndex(where: { $0.id == task.id }) {
            tasks[index].status = "done"
            tasks[index].assignee = profile.name
            tasks[index].dueAt = "已完成"
        }
        feed.insert(.init(id: "FD-\(Int(Date().timeIntervalSince1970))", kind: "回执", title: "\(task.title) 已完成", body: "处理状态已同步到任务面板。"), at: 0)
        lastSyncStatus = "任务已回执"
    }
}
