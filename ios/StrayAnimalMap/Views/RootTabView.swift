import SwiftUI

struct RootTabView: View {
    @EnvironmentObject var store: AppStore

    var body: some View {
        TabView {
            DashboardView()
                .tabItem { Label("总览", systemImage: "square.grid.2x2") }
            MapView()
                .tabItem { Label("地图", systemImage: "map") }
            ReportView()
                .tabItem { Label("发布", systemImage: "plus.circle") }
            TaskBoardView()
                .tabItem { Label("任务", systemImage: "checklist") }
            FeedView()
                .tabItem { Label("社区", systemImage: "bubble.left.and.bubble.right") }
            ProfileView()
                .tabItem { Label("我的", systemImage: "person.crop.circle") }
        }
        .tint(RescueTheme.accent)
        .background(RescueTheme.background)
    }
}

