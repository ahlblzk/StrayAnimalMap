import SwiftUI

struct DashboardView: View {
    @EnvironmentObject var store: AppStore

    var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 16) {
                header
                statGrid
                urgentRail
                taskRail
            }
            .padding()
        }
        .background(RescueTheme.background.ignoresSafeArea())
    }

    private var header: some View {
        VStack(alignment: .leading, spacing: 8) {
            Text("流浪动物地图")
                .font(.largeTitle.bold())
            Text("统一查看动物、任务、线索和志愿者进度。")
                .foregroundStyle(RescueTheme.muted)
        }
    }

    private var statGrid: some View {
        LazyVGrid(columns: [GridItem(.flexible()), GridItem(.flexible())], spacing: 12) {
            StatCard(title: "活跃动物", value: "128", subtitle: "+12%")
            StatCard(title: "待审核线索", value: "24", subtitle: "+3")
            StatCard(title: "执行中任务", value: "17", subtitle: "9 urgent")
            StatCard(title: "认证志愿者", value: "942", subtitle: "+86")
        }
    }

    private var urgentRail: some View {
        SectionCard(title: "今日优先") {
            ForEach(store.animals.filter { $0.urgency == .urgent }) { animal in
                AnimalRow(animal: animal)
            }
        }
    }

    private var taskRail: some View {
        SectionCard(title: "最近任务") {
            ForEach(store.tasks.prefix(3)) { task in
                TaskRow(task: task)
            }
        }
    }
}

