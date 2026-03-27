# DisciplineOS 🧬

DisciplineOS is a high-performance, local-first mobile ecosystem designed for elite habit tracking and personal optimization. Built with React Native and Expo, it offers a gamified "Command Center" to track your evolution through XP, levels, and streaks.

---

## 🚀 Quick Start

### Prerequisites
- [Node.js](https://nodejs.org/) (v16+)
- [Expo Go](https://expo.dev/client) app on your mobile device (to test)

### Installation
1. Clone the repository:
   ```bash
   git clone <your-repo-url>
   cd DisciplineOS
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the project:
   ```bash
   npx expo start
   ```
4. Scan the QR code with your **Expo Go** app (Android) or **Camera** app (iOS).

---

## 💎 Core Features

### 🔐 Multi-User Authentication
- **Local Isolation**: Each user has their own scoped storage.
- **Session Persistence**: Stays logged in using local state management.

### 🧬 Dynamic Onboarding
- **Lifestyle Survey**: Questionnaire-based routine generation.
- **66-Day Roadmap**: Personalized habit schedule based on circadian alignment.

### 🎮 Gamification Engine
- **XP & Leveling**: Earn 10 XP per quest. Level up every 100 XP.
- **Streak Tracking**: Consecutive day counter with visual badges.
- **Hard Mode**: Penalties for missed days (XP loss & streak reset).

### 🛠️ Mini-Tools Hub
- **Hydration Engine**: Visual water tracking with animations.
- **Focus Timer**: Customizable Pomodoro sessions.
- **Zen Terminal**: Guided meditation library.
- **Knowledge Bank**: Swift book summaries for high-performers.
- **Screen Terminator**: Digital shield for deep focus work.

### 📊 Tactical Analytics
- **Data Terminal**: Visual habit adherence charts.
- **Discipline Quotient**: Consistency-based performance scoring.

---

## 🏗️ Technical Stack
- **Framework**: React Native / Expo SDK 54
- **Icons**: Lucide React Native
- **Storage**: AsyncStorage (Local-first architecture)
- **Styling**: Vanilla StyleSheet (Premium OLED Theme)

---

## 🛡️ Implementation Guide
The project follows a modular screen-based architecture:
- `/src/screens`: Core UI components.
- `/src/utils`: Storage wrappers and helper functions.
- `App.js`: Central navigation and authentication portal.

## 📄 License
MIT License. Explore and evolve.
