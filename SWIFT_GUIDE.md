# How to Run DisciplineOS on Your iPhone (Without a Mac)

Since you are using Windows, you cannot use Xcode. However, Apple provides an app called **Swift Playgrounds** that allows you to run real SwiftUI code directly on your iPhone or iPad.

## 📋 Steps to Test the Swift Version

### 1. Install Swift Playgrounds
- Open the **App Store** on your iPhone or iPad.
- Search for and install **"Swift Playgrounds"** (by Apple).

### 2. Create a New App Project
- Open Swift Playgrounds.
- Tap the **"+" (Plus)** button to create a new "App" project.
- Give it a name like "DisciplineOS".

### 3. Copy the Code
You will need to copy the code from the following files I created in your `Swift/` folder:
1. **Models.swift**: Copy this to a new Swift file in the app.
2. **DashboardView.swift**: Copy this to a new Swift file.
3. **OnboardingView.swift**: Copy this to a new Swift file.
4. **PomodoroView.swift**: Copy this to a new Swift file.
5. **JournalView.swift**: Copy this to a new Swift file.
6. **DisciplineOSApp.swift**: This is your main entry point. In Swift Playgrounds, this is usually the `ContentView` or the main App file.

### 4. Run the App
- Tap the **"Run"** (Play) button at the top of the Swift Playgrounds screen.
- The app will launch immediately on your device!

## 💡 Important Notes
- **SF Symbols**: All the icons (like `person.circle.fill`) are built into iOS, so they will show up automatically.
- **Persistence**: Your habits and journal entries will save locally on your phone using `UserDefaults`, just like the React Native version.
- **Limitations**: Swift Playgrounds is great for testing and small apps. For a professional release to the App Store, you will eventually need a Mac with Xcode.

> [!TIP]
> This is a great way to experience the **pure native speed** of SwiftUI compared to React Native!
