import Foundation
import SwiftUI

// MARK: - Models

struct Habit: Identifiable, Codable, Equatable {
    var id: String = UUID().uuidString
    var title: String
    var category: String
    var dailyTarget: String
    var completions: [String] // Array of date strings (e.g., "Mar 27, 2026")
    
    var isCompletedToday: Bool {
        completions.contains(Date().toDateString())
    }
}

struct JournalEntry: Identifiable, Codable {
    var id: String = UUID().uuidString
    var content: String
    var createdAt: Date = Date()
}

struct UserStats: Codable {
    var xp: Int = 0
    var level: Int = 1
    var streak: Int = 0
}

// MARK: - Persistence Helper

class StorageManager: ObservableObject {
    @Published var habits: [Habit] = []
    @Published var journalEntries: [JournalEntry] = []
    @Published var stats: UserStats = UserStats()
    
    private let habitsKey = "habits_data"
    private let journalKey = "journal_data"
    private let statsKey = "user_stats"
    
    init() {
        loadData()
    }
    
    func loadData() {
        if let data = UserDefaults.standard.data(forKey: habitsKey),
           let decoded = try? JSONDecoder().decode([Habit].self, from: data) {
            habits = decoded
        }
        
        if let data = UserDefaults.standard.data(forKey: journalKey),
           let decoded = try? JSONDecoder().decode([JournalEntry].self, from: data) {
            journalEntries = decoded
        }
        
        if let data = UserDefaults.standard.data(forKey: statsKey),
           let decoded = try? JSONDecoder().decode(UserStats.self, from: data) {
            stats = decoded
        }
    }
    
    func saveData() {
        if let encoded = try? JSONEncoder().encode(habits) {
            UserDefaults.standard.set(encoded, forKey: habitsKey)
        }
        if let encoded = try? JSONEncoder().encode(journalEntries) {
            UserDefaults.standard.set(encoded, forKey: journalKey)
        }
        if let encoded = try? JSONEncoder().encode(stats) {
            UserDefaults.standard.set(encoded, forKey: statsKey)
        }
    }
    
    func toggleHabit(id: String) {
        if let index = habits.firstIndex(where: { $0.id == id }) {
            let today = Date().toDateString()
            if !habits[index].completions.contains(today) {
                habits[index].completions.append(today)
                stats.xp += 10
                if stats.xp >= stats.level * 100 {
                    stats.level += 1
                }
                saveData()
            }
        }
    }
}

// MARK: - Extensions

extension Date {
    func toDateString() -> String {
        let formatter = DateFormatter()
        formatter.dateStyle = .medium
        return formatter.string(from: self)
    }
}
