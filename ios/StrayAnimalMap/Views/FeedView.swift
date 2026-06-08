import SwiftUI

struct FeedView: View {
    @EnvironmentObject var store: AppStore

    var body: some View {
        NavigationStack {
            ScrollView {
                VStack(alignment: .leading, spacing: 16) {
                    SectionCard(title: "社区动态") {
                        ForEach(store.feed) { post in
                            VStack(alignment: .leading, spacing: 6) {
                                Text(post.kind).font(.caption).foregroundStyle(RescueTheme.accent)
                                Text(post.title).font(.headline)
                                Text(post.body).foregroundStyle(.secondary)
                            }
                            .padding(.vertical, 8)
                        }
                    }
                }
                .padding()
            }
            .background(RescueTheme.background.ignoresSafeArea())
            .navigationTitle("社区")
        }
    }
}

