import SwiftUI

struct DashboardView: View {
    @ObservedObject var storage: StorageManager
    @State private var isRefreshing = false

    var body: some View {
        NavigationView {
            ScrollView {
                VStack(alignment: .leading, spacing: 24) {
                    
                    // Header
                    HStack {
                        VStack(alignment: .leading) {
                            Text("Focus of the day")
                                .font(.subheadline)
                                .foregroundColor(.gray)
                            Text("Today's Quests")
                                .font(.largeTitle)
                                .fontWeight(.bold)
                                .foregroundColor(.white)
                        }
                        Spacer()
                        Image(systemName: "person.circle.fill")
                            .resizable()
                            .frame(width: 44, height: 44)
                            .foregroundColor(.gray)
                    }
                    .padding(.top, 40)

                    // Stats Bar
                    HStack(spacing: 12) {
                        StatCard(icon: "trophy.fill", color: .yellow, value: "\(storage.stats.xp)", label: "Total XP")
                        StatCard(icon: "flame.fill", color: .orange, value: "\(storage.stats.streak)", label: "Streak")
                        LevelCard(level: storage.stats.level, xp: storage.stats.xp)
                    }

                    // Quick Actions
                    HStack(spacing: 16) {
                        NavigationLink(destination: PomodoroView()) {
                            QuickActionCard(title: "Pomodoro")
                        }
                        NavigationLink(destination: JournalView(storage: storage)) {
                            QuickActionCard(title: "Journal")
                        }
                    }

                    // Habit List
                    Text("Daily Routine")
                        .font(.title3)
                        .fontWeight(.bold)
                        .foregroundColor(.white)

                    ForEach(storage.habits) { habit in
                        HabitRow(habit: habit) {
                            storage.toggleHabit(id: habit.id)
                        }
                    }
                }
                .padding(.horizontal, 24)
            }
            .background(Color.black.ignoresSafeArea())
            .navigationBarHidden(true)
        }
    }
}

struct StatCard: View {
    let icon: String
    let color: Color
    let value: String
    let label: String

    var body: some View {
        VStack {
            Image(systemName: icon)
                .foregroundColor(color)
                .font(.title3)
            Text(value)
                .font(.headline)
                .foregroundColor(.white)
            Text(label)
                .font(.caption2)
                .foregroundColor(.gray)
        }
        .frame(maxWidth: .infinity)
        .padding()
        .background(Color(white: 0.1))
        .cornerRadius(16)
    }
}

struct LevelCard: View {
    let level: Int
    let xp: Int

    var body: some View {
        VStack {
            Text("Lvl \(level)")
                .fontWeight(.bold)
                .foregroundColor(.blue)
            
            GeometryReader { geo in
                ZStack(alignment: .leading) {
                    RoundedRectangle(cornerRadius: 3)
                        .fill(Color(white: 0.05))
                    RoundedRectangle(cornerRadius: 3)
                        .fill(Color.blue)
                        .frame(width: geo.size.width * CGFloat((xp % (level * 100)) / level) / 100)
                }
            }
            .frame(height: 6)
            .padding(.top, 4)
        }
        .frame(maxWidth: .infinity)
        .padding()
        .background(Color(white: 0.1))
        .cornerRadius(16)
    }
}

struct QuickActionCard: View {
    let title: String
    var body: some View {
        Text(title)
            .fontWeight(.bold)
            .foregroundColor(.white)
            .frame(maxWidth: .infinity)
            .padding(.vertical, 20)
            .background(Color(white: 0.1))
            .cornerRadius(20)
    }
}

struct HabitRow: View {
    let habit: Habit
    let onToggle: () -> Void

    var body: some View {
        HStack {
            VStack(alignment: .leading) {
                Text(habit.title)
                    .font(.headline)
                    .foregroundColor(.white)
                Text(habit.dailyTarget)
                    .font(.caption)
                    .foregroundColor(.gray)
            }
            Spacer()
            Button(action: onToggle) {
                Image(systemName: habit.isCompletedToday ? "checkmark.circle.fill" : "circle")
                    .font(.title)
                    .foregroundColor(habit.isCompletedToday ? .green : .gray)
            }
        }
        .padding()
        .background(Color(white: 0.1))
        .cornerRadius(16)
    }
}
