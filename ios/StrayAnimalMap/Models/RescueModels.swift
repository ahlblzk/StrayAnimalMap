import Foundation

struct RescueAnimal: Identifiable, Hashable, Codable {
    let id: String
    var name: String
    var species: String
    var trait: String
    var status: AnimalStatus
    var urgency: Urgency
    var location: String
    var latitude: Double
    var longitude: Double
    var sightings: Int
    var followers: Int
    var tasks: Int
    var lastSeen: String
    var note: String

    enum CodingKeys: String, CodingKey {
        case id, name, species, trait, status, urgency, location, latitude, longitude, sightings, followers, tasks, note
        case lastSeen = "updatedAt"
    }

    init(
        id: String,
        name: String,
        species: String,
        trait: String,
        status: AnimalStatus,
        urgency: Urgency,
        location: String,
        latitude: Double,
        longitude: Double,
        sightings: Int,
        followers: Int,
        tasks: Int,
        lastSeen: String,
        note: String
    ) {
        self.id = id
        self.name = name
        self.species = species
        self.trait = trait
        self.status = status
        self.urgency = urgency
        self.location = location
        self.latitude = latitude
        self.longitude = longitude
        self.sightings = sightings
        self.followers = followers
        self.tasks = tasks
        self.lastSeen = lastSeen
        self.note = note
    }

    init(from decoder: Decoder) throws {
        let container = try decoder.container(keyedBy: CodingKeys.self)
        id = try container.decode(String.self, forKey: .id)
        name = try container.decode(String.self, forKey: .name)
        species = try container.decodeIfPresent(String.self, forKey: .species) ?? "未知"
        trait = try container.decodeIfPresent(String.self, forKey: .trait) ?? ""
        status = try container.decodeIfPresent(AnimalStatus.self, forKey: .status) ?? .pending
        urgency = try container.decodeIfPresent(Urgency.self, forKey: .urgency) ?? .normal
        location = try container.decodeIfPresent(String.self, forKey: .location) ?? ""
        latitude = try container.decodeIfPresent(Double.self, forKey: .latitude) ?? 30.27442
        longitude = try container.decodeIfPresent(Double.self, forKey: .longitude) ?? 120.15518
        sightings = try container.decodeIfPresent(Int.self, forKey: .sightings) ?? 0
        followers = try container.decodeIfPresent(Int.self, forKey: .followers) ?? 0
        tasks = try container.decodeIfPresent(Int.self, forKey: .tasks) ?? 0
        lastSeen = try container.decodeIfPresent(String.self, forKey: .lastSeen) ?? "刚刚"
        note = try container.decodeIfPresent(String.self, forKey: .note) ?? "来自云端同步。"
    }
}

enum AnimalStatus: String, CaseIterable, Codable {
    case pending
    case verified
    case urgent
    case stable
    case adopted
}

enum Urgency: String, CaseIterable, Codable {
    case normal
    case urgent
    case stable
}

struct FieldReport: Identifiable, Hashable, Codable {
    let id: String
    var title: String
    var reporter: String
    var status: String
    var createdAt: String
    var location: String
    var detail: String
}

struct RescueTask: Identifiable, Hashable, Codable {
    let id: String
    var title: String
    var status: String
    var priority: String
    var assignee: String
    var dueAt: String
}

struct FeedPost: Identifiable, Hashable, Codable {
    let id: String
    var kind: String
    var title: String
    var body: String
}

struct VolunteerProfile: Hashable, Codable {
    var name: String
    var city: String
    var verified: Bool
    var sightingCount: Int
    var acceptedTasks: Int
    var completedTasks: Int
    var publishedReports: Int
}
