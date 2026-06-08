import SwiftUI

struct SectionCard<Content: View>: View {
    let title: String
    @ViewBuilder var content: Content

    init(title: String, @ViewBuilder content: () -> Content) {
        self.title = title
        self.content = content()
    }

    var body: some View {
        VStack(alignment: .leading, spacing: 12) {
            Text(title).font(.headline)
            content
        }
        .padding()
        .background(RescueTheme.panel)
        .clipShape(RoundedRectangle(cornerRadius: 22, style: .continuous))
    }
}

struct StatCard: View {
    let title: String
    let value: String
    let subtitle: String

    var body: some View {
        VStack(alignment: .leading, spacing: 8) {
            Text(title).font(.caption).foregroundStyle(RescueTheme.muted)
            Text(value).font(.system(size: 32, weight: .bold, design: .rounded))
            Text(subtitle).font(.caption).foregroundStyle(RescueTheme.accent)
        }
        .padding()
        .frame(maxWidth: .infinity, alignment: .leading)
        .background(RescueTheme.panel)
        .clipShape(RoundedRectangle(cornerRadius: 18, style: .continuous))
    }
}

struct AnimalRow: View {
    let animal: RescueAnimal

    var body: some View {
        HStack(alignment: .top, spacing: 14) {
            RoundedRectangle(cornerRadius: 16, style: .continuous)
                .fill(animal.urgency == .urgent ? RescueTheme.accent : RescueTheme.panelSoft)
                .frame(width: 54, height: 54)
                .overlay(Text(String(animal.name.prefix(1))).font(.headline).foregroundStyle(.black))
            VStack(alignment: .leading, spacing: 4) {
                Text(animal.name).font(.headline)
                Text("\(animal.species) · \(animal.trait)").foregroundStyle(RescueTheme.muted)
                Text(animal.location).font(.caption).foregroundStyle(RescueTheme.accent)
            }
            Spacer()
            VStack(alignment: .trailing, spacing: 4) {
                Text(animal.lastSeen).font(.caption).foregroundStyle(RescueTheme.muted)
                Text(animal.urgency.rawValue).font(.caption.bold()).foregroundStyle(animal.urgency == .urgent ? RescueTheme.accent : RescueTheme.success)
            }
        }
        .padding()
        .background(RescueTheme.panelSoft)
        .clipShape(RoundedRectangle(cornerRadius: 18, style: .continuous))
    }
}

struct TaskRow: View {
    let task: RescueTask
    var onComplete: (() -> Void)?

    var body: some View {
        HStack(spacing: 12) {
            VStack(alignment: .leading, spacing: 4) {
                Text(task.title).font(.headline)
                Text("\(task.assignee) · \(task.dueAt)").font(.caption).foregroundStyle(RescueTheme.muted)
            }
            Spacer()
            VStack(alignment: .trailing, spacing: 8) {
                Text(task.status)
                    .font(.caption.bold())
                    .padding(.horizontal, 10)
                    .padding(.vertical, 6)
                    .background(task.status == "done" ? RescueTheme.success.opacity(0.15) : RescueTheme.accent.opacity(0.15))
                    .clipShape(Capsule())
                if task.status != "done", let onComplete {
                    Button("完成") { onComplete() }
                        .font(.caption.bold())
                        .foregroundStyle(RescueTheme.accent)
                }
            }
        }
        .padding()
        .background(RescueTheme.panelSoft)
        .clipShape(RoundedRectangle(cornerRadius: 18, style: .continuous))
    }
}

struct RescuePrimaryButtonStyle: ButtonStyle {
    func makeBody(configuration: Configuration) -> some View {
        configuration.label
            .font(.headline)
            .frame(maxWidth: .infinity)
            .padding(.vertical, 14)
            .background(RescueTheme.accent.opacity(configuration.isPressed ? 0.72 : 1))
            .foregroundStyle(.black)
            .clipShape(RoundedRectangle(cornerRadius: 18, style: .continuous))
            .scaleEffect(configuration.isPressed ? 0.98 : 1)
    }
}
