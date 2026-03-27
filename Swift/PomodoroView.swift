import SwiftUI

struct PomodoroView: View {
    @State private var secondsRemaining = 25 * 60
    @State private var isActive = false
    @State private var showAlert = false
    
    let timer = Timer.publish(every: 1, on: .main, in: .common).autoconnect()

    var body: some View {
        VStack(spacing: 40) {
            Image(systemName: "timer")
                .font(.system(size: 80))
                .foregroundColor(.blue)

            Text(formatTime(secondsRemaining))
                .font(.system(size: 80, weight: .bold, design: .monospaced))
                .foregroundColor(.white)

            HStack(spacing: 30) {
                Button(action: { isActive.toggle() }) {
                    Image(systemName: isActive ? "pause.fill" : "play.fill")
                        .font(.title)
                        .frame(width: 80, height: 80)
                        .background(isActive ? Color(white: 0.1) : Color.blue)
                        .foregroundColor(.white)
                        .clipShape(Circle())
                }

                Button(action: {
                    isActive = false
                    secondsRemaining = 25 * 60
                }) {
                    Image(systemName: "arrow.clockwise")
                        .font(.title)
                        .frame(width: 80, height: 80)
                        .background(Color(white: 0.1))
                        .foregroundColor(.white)
                        .clipShape(Circle())
                }
            }
        }
        .frame(maxWidth: .infinity, maxHeight: .infinity)
        .background(Color.black.ignoresSafeArea())
        .onReceive(timer) { _ in
            if isActive && secondsRemaining > 0 {
                secondsRemaining -= 1
            } else if secondsRemaining == 0 {
                isActive = false
                showAlert = true
            }
        }
        .alert("Time's up!", isPresented: $showAlert) {
            Button("OK", role: .cancel) { }
        } message: {
            Text("Take a break.")
        }
    }

    func formatTime(_ totalSeconds: Int) -> String {
        let minutes = totalSeconds / 60
        let seconds = totalSeconds % 60
        return String(format: "%02d:%02d", minutes, seconds)
    }
}
