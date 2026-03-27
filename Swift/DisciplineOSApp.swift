import SwiftUI

@main
struct DisciplineOSApp: App {
    @StateObject private var storage = StorageManager()
    @AppStorage("is_onboarded") private var isOnboarded = false

    var body: some Scene {
        WindowGroup {
            if isOnboarded {
                DashboardView(storage: storage)
            } else {
                OnboardingView(storage: storage, isOnboarded: $isOnboarded)
            }
        }
    }
}
