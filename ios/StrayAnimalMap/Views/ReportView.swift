import SwiftUI

struct ReportView: View {
    @EnvironmentObject var store: AppStore
    @State private var species = 0
    @State private var trait = ""
    @State private var location = ""
    @State private var note = ""
    @State private var isSubmitting = false

    private let speciesOptions = ["猫", "狗", "其他"]

    var body: some View {
        NavigationStack {
            ScrollView {
                VStack(alignment: .leading, spacing: 16) {
                    SectionCard(title: "发布线索") {
                        VStack(alignment: .leading, spacing: 12) {
                            Picker("类型", selection: $species) {
                                ForEach(speciesOptions.indices, id: \.self) { index in
                                    Text(speciesOptions[index]).tag(index)
                                }
                            }
                            .pickerStyle(.segmented)

                            styledField("外观特征", text: $trait)
                            styledField("发现位置", text: $location)
                            styledField("当前情况", text: $note, axis: .vertical)

                            Button(isSubmitting ? "提交中" : "提交线索") {
                                Task {
                                    isSubmitting = true
                                    await store.submitReport(species: speciesOptions[species], trait: trait, location: location, note: note)
                                    trait = ""
                                    location = ""
                                    note = ""
                                    isSubmitting = false
                                }
                            }
                            .disabled(location.isEmpty || note.isEmpty || isSubmitting)
                            .buttonStyle(RescuePrimaryButtonStyle())
                        }
                    }

                    SectionCard(title: "最近提交") {
                        ForEach(store.reports.prefix(3)) { report in
                            VStack(alignment: .leading, spacing: 4) {
                                Text(report.title).font(.headline)
                                Text("\(report.location) · \(report.status)").font(.caption).foregroundStyle(RescueTheme.muted)
                            }
                            .padding()
                            .background(RescueTheme.panelSoft)
                            .clipShape(RoundedRectangle(cornerRadius: 16, style: .continuous))
                        }
                    }
                }
                .padding()
            }
            .background(RescueTheme.background.ignoresSafeArea())
            .navigationTitle("发布")
        }
    }

    private func styledField(_ title: String, text: Binding<String>, axis: Axis = .horizontal) -> some View {
        VStack(alignment: .leading, spacing: 6) {
            Text(title).font(.caption).foregroundStyle(RescueTheme.muted)
            if axis == .vertical {
                TextField(title, text: text, axis: .vertical)
                    .lineLimit(3, reservesSpace: true)
                    .padding(12)
                    .background(RescueTheme.panelSoft)
                    .clipShape(RoundedRectangle(cornerRadius: 16, style: .continuous))
            } else {
                TextField(title, text: text)
                    .padding(12)
                    .background(RescueTheme.panelSoft)
                    .clipShape(RoundedRectangle(cornerRadius: 16, style: .continuous))
            }
        }
    }
}
