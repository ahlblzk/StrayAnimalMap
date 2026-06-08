import SwiftUI
import MapKit

struct MapView: View {
    @EnvironmentObject var store: AppStore
    @State private var region = MKCoordinateRegion(
        center: CLLocationCoordinate2D(latitude: 30.27442, longitude: 120.15518),
        span: MKCoordinateSpan(latitudeDelta: 0.05, longitudeDelta: 0.05)
    )
    @State private var selectedAnimal: RescueAnimal?

    var body: some View {
        NavigationStack {
            VStack(spacing: 14) {
                Map(coordinateRegion: $region, annotationItems: store.animals) { animal in
                    MapAnnotation(coordinate: CLLocationCoordinate2D(latitude: animal.latitude, longitude: animal.longitude)) {
                        Button {
                            selectedAnimal = animal
                        } label: {
                            Circle()
                                .fill(animal.urgency == .urgent ? RescueTheme.accent : RescueTheme.accent.opacity(0.8))
                                .frame(width: 14, height: 14)
                                .overlay(Circle().stroke(.white.opacity(0.7), lineWidth: 2))
                        }
                    }
                }
                .frame(height: 280)
                .clipShape(RoundedRectangle(cornerRadius: 22, style: .continuous))

                if let selectedAnimal {
                    NavigationLink {
                        AnimalDetailView(animal: selectedAnimal)
                    } label: {
                        AnimalRow(animal: selectedAnimal)
                    }
                    .buttonStyle(.plain)
                }

                SectionCard(title: "附近线索") {
                    ForEach(store.animals) { animal in
                        AnimalRow(animal: animal)
                    }
                }
                Spacer(minLength: 0)
            }
            .padding()
            .background(RescueTheme.background.ignoresSafeArea())
            .navigationTitle("地图")
        }
    }
}

