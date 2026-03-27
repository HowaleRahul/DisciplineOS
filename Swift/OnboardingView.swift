import SwiftUI

struct OnboardingView: View {
    @ObservedObject var storage: StorageManager
    @State private var step = 1
    @State private var sleep = ""
    @State private var fitness = ""
    @State private var screenTime = ""
    @Binding var isOnboarded: Bool

    var body: some View {
        VStack(spacing: 30) {
            
            // Progress Bar
            HStack {
                ForEach(1...4, id: \.self) { s in
                    Capsule()
                        .fill(s <= step ? Color.blue : Color(white: 0.1))
                        .frame(height: 4)
                }
            }
            .padding(.top, 40)

            Spacer()

            if step == 1 {
                QuestionStep(title: "How many hours do you sleep?", options: ["< 6 hours", "6-8 hours", "8+ hours"], selection: $sleep) {
                    step += 1
                }
            } else if step == 2 {
                QuestionStep(title: "Fitness level?", options: ["Sedentary", "Active", "Athlete"], selection: $fitness) {
                    step += 1
                }
            } else if step == 3 {
                VStack(spacing: 20) {
                    Image(systemName: "iphone")
                        .font(.system(size: 60))
                        .foregroundColor(.orange)
                    Text("Daily screen time (hours)?")
                        .font(.title2)
                        .fontWeight(.bold)
                        .foregroundColor(.white)
                    TextField("e.g. 5", text: $screenTime)
                        .keyboardType(.numberPad)
                        .padding()
                        .background(Color(white: 0.1))
                        .cornerRadius(12)
                        .foregroundColor(.white)
                        .multilineTextAlignment(.center)
                    
                    Button("Continue") {
                        step += 1
                    }
                    .padding()
                    .frame(maxWidth: .infinity)
                    .background(Color.blue)
                    .foregroundColor(.white)
                    .cornerRadius(12)
                }
            } else {
                VStack(spacing: 20) {
                    Image(systemName: "sparkles")
                        .font(.system(size: 60))
                        .foregroundColor(.purple)
                    Text("Generating your 66-day plan...")
                        .font(.title2)
                        .fontWeight(.bold)
                        .foregroundColor(.white)
                    
                    Button("Start My Roadmap") {
                        generatePlan()
                    }
                    .padding()
                    .frame(maxWidth: .infinity)
                    .background(Color.blue)
                    .foregroundColor(.white)
                    .cornerRadius(12)
                }
            }

            Spacer()
        }
        .padding(30)
        .background(Color.black.ignoresSafeArea())
    }

    func generatePlan() {
        var newHabits = [
            Habit(title: "Sleep 8 Hours", category: "Sleep", dailyTarget: "8 Hours", completions: []),
            Habit(title: "Drink 3L Water", category: "Water", dailyTarget: "3 Liters", completions: []),
            Habit(title: "30 min Exercise", category: "Exercise", dailyTarget: "30 min", completions: []),
            Habit(title: "10 min Meditation", category: "Meditation", dailyTarget: "10 min", completions: [])
        ]
        
        if Int(screenTime) ?? 0 > 5 {
            newHabits.append(Habit(title: "Reduce Screen Time", category: "Custom", dailyTarget: "Under 3 Hours", completions: []))
        }

        storage.habits = newHabits
        storage.stats = UserStats(xp: 0, level: 1, streak: 0)
        storage.saveData()
        isOnboarded = true
    }
}

struct QuestionStep: View {
    let title: String
    let options: [String]
    @Binding var selection: String
    let onNext: () -> Void

    var body: some View {
        VStack(spacing: 20) {
            Text(title)
                .font(.title2)
                .fontWeight(.bold)
                .foregroundColor(.white)
                .multilineTextAlignment(.center)
            
            ForEach(options, id: \.self) { opt in
                Button(action: {
                    selection = opt
                    onNext()
                }) {
                    Text(opt)
                        .padding()
                        .frame(maxWidth: .infinity)
                        .background(selection == opt ? Color.blue : Color(white: 0.1))
                        .foregroundColor(.white)
                        .cornerRadius(12)
                }
            }
        }
    }
}
