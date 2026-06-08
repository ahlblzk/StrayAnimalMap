import SwiftUI

struct ProfileView: View {
    @EnvironmentObject var store: AppStore

    var body: some View {
        NavigationStack {
            ScrollView {
                VStack(alignment: .leading, spacing: 16) {
                    SectionCard(title: store.profile.name) {
                        VStack(alignment: .leading, spacing: 8) {
                            Text(store.profile.city).foregroundStyle(RescueTheme.muted)
                            Text(store.profile.verified ? "已认证志愿者" : "未认证")
                                .foregroundStyle(RescueTheme.success)
                            Text(store.lastSyncStatus)
                                .font(.caption)
                                .foregroundStyle(RescueTheme.accent)
                        }
                    }

                    HStack(spacing: 12) {
                        StatCard(title: "线索", value: "\(store.profile.sightingCount)", subtitle: "沉淀")
                        StatCard(title: "接单", value: "\(store.profile.acceptedTasks)", subtitle: "任务")
                    }

                    Button("同步云端") {
                        Task { await store.refresh() }
                    }
                    .buttonStyle(RescuePrimaryButtonStyle())
                }
                .padding()
            }
            .background(RescueTheme.background.ignoresSafeArea())
            .navigationTitle("我的")
        }
    }
}
