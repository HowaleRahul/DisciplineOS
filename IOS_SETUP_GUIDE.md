# Standalone iOS Guide - DisciplineOS

This is a **standalone, offline-first** iOS app. All your data stays on your device. No backend server or MongoDB is required.

## 📋 Prerequisites
1.  **iPhone**: For running the app.
2.  **Expo Go App**: Download it from the [iOS App Store](https://apps.apple.com/app/expo-go/id982107779).
3.  **Windows PC**: To serve the app files to your phone.

---

## 🚀 Step 1: Launch the App
1.  Open the `client_temp` directory in your terminal.
2.  Run `npm install`.
3.  Run `npx expo start --tunnel`.
4.  **Scan the QR Code** with your iPhone's camera.
5.  Follow the prompt to open in **Expo Go**.

---

## 🎯 How to Use DisciplineOS
1.  **Onboarding**: The app starts with a 4-step questionnaire to generate your **66-day roadmap**.
2.  **Dashboard**: Track your habits, gain **XP**, and level up.
3.  **All Features Unlocked**: You have full access to the **Pomodoro Timer**, **Daily Journal**, and unlimited habit tracking.
4.  **Offline Persistence**: Your progress is saved automatically on your iPhone even if you close the app.

---

## ⚠️ Troubleshooting
- **Cannot read properties of undefined (reading 'body')**: This is an Expo/Ngrok error. Run `npx expo start --tunnel --clear` to fix it.
- **QR Code Error**: If the camera scanning fails, manually type the address shown in your terminal into the **"Enter URL manually"** section of the Expo Go app.
- **Connection Issues**: Ensure your iPhone and PC reflect the same Wi-Fi or use the `--tunnel` flag as shown above.
1.  **Account**: Create a new account on the **Register** screen.
2.  **Plan**: Complete the 4-step questionnaire. The AI will generate a **66-day habit roadmap** based on your answers.
3.  **Track**: On the Dashboard, tap the checkmarks next to your habits to earn **XP**.
4.  **Level Up**: Reach 100 XP to level up.
5.  **Tools**: Use the **Pomodoro Timer** for focus sessions and the **Journal** for daily reflection.
6.  **Premium**: Use the "Upgrade" toggle on the dashboard to test premium features (tracked habits > 5).

---

## ⚠️ Troubleshooting
- **Cannot connect to server**: Double-check that your iPhone and PC are on the **exact same Wi-Fi** and that your IP address in `client/src/api/client.js` is correct.
- **MongoDB Error**: Ensure the MongoDB service is running in Windows Services or via `mongod`.
