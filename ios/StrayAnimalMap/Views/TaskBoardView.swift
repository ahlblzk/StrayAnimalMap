import SwiftUI

struct TaskBoardView: View {
    @EnvironmentObject var store: AppStore

    var body: some View {
        NavigationStack {
            ScrollView {
                VStack(alignment: .leading, spacing: 16) {
                    SectionCard(title: "救助任务") {
                        ForEach(store.tasks) { task in
                            TaskRow(task: task) {
                                Task { await store.completeTask(task) }
                            }
                        }
                    }
                }
                .padding()
            }
            .background(RescueTheme.background.ignoresSafeArea())
            .navigationTitle("任务")
        }
    }
}
