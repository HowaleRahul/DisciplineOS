import SwiftUI

struct JournalView: View {
    @ObservedObject var storage: StorageManager
    @State private var content = ""

    var body: some View {
        VStack(alignment: .leading, spacing: 20) {
            Text("Daily Journal")
                .font(.largeTitle)
                .fontWeight(.bold)
                .foregroundColor(.white)

            VStack(alignment: .trailing) {
                TextEditor(text: $content)
                    .frame(height: 150)
                    .scrollContentBackground(.hidden)
                    .background(Color(white: 0.1))
                    .cornerRadius(12)
                    .foregroundColor(.white)
                
                Button("Save Entry") {
                    let entry = JournalEntry(content: content)
                    storage.journalEntries.insert(entry, at: 0)
                    storage.saveData()
                    content = ""
                }
                .padding()
                .background(Color.blue)
                .foregroundColor(.white)
                .cornerRadius(12)
                .disabled(content.isEmpty)
            }

            Text("Past Reflections")
                .font(.title3)
                .fontWeight(.bold)
                .foregroundColor(.white)

            List(storage.journalEntries) { entry in
                VStack(alignment: .leading, spacing: 8) {
                    HStack {
                        Image(systemName: "calendar")
                        Text(entry.createdAt.formatted(date: .abbreviated, time: .omitted))
                    }
                    .font(.caption)
                    .foregroundColor(.blue)

                    Text(entry.content)
                        .foregroundColor(.white)
                        .lineSpacing(4)
                }
                .padding(.vertical, 8)
                .listRowBackground(Color(white: 0.1))
            }
            .listStyle(.plain)
            .background(Color.black)
        }
        .padding(24)
        .background(Color.black.ignoresSafeArea())
    }
}
