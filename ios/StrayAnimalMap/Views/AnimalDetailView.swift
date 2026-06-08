import SwiftUI

struct AnimalDetailView: View {
    let animal: RescueAnimal

    var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 16) {
                hero
                metrics
                detailBlock(title: "近期记录", body: animal.note)
            }
            .padding()
        }
        .background(RescueTheme.background.ignoresSafeArea())
        .navigationTitle(animal.name)
    }

    private var hero: some View {
        VStack(alignment: .leading, spacing: 8) {
            Text(animal.name).font(.largeTitle.bold())
            Text("\(animal.species) · \(animal.trait)")
                .foregroundStyle(RescueTheme.muted)
            Text(animal.location)
                .foregroundStyle(RescueTheme.accent)
        }
        .frame(maxWidth: .infinity, alignment: .leading)
        .padding()
        .background(RescueTheme.panel)
        .clipShape(RoundedRectangle(cornerRadius: 22, style: .continuous))
    }

    private var metrics: some View {
        HStack(spacing: 12) {
            StatCard(title: "目击", value: "\(animal.sightings)", subtitle: animal.lastSeen)
            StatCard(title: "关注", value: "\(animal.followers)", subtitle: "followers")
        }
    }

    private func detailBlock(title: String, body: String) -> some View {
        SectionCard(title: title) {
            Text(body).foregroundStyle(.secondary)
        }
    }
}

