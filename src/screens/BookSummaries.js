import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView, Platform } from 'react-native';
import { ChevronLeft, BookOpen, Bookmark } from 'lucide-react-native';

const SUMMARIES = [
    { id: '1', title: 'Atomic Habits', author: 'James Clear', insight: 'Small changes lead to remarkable results.' },
    { id: '2', title: 'Deep Work', author: 'Cal Newport', insight: 'Focus is the new IQ.' },
    { id: '3', title: 'Can\'t Hurt Me', author: 'David Goggins', insight: 'Don\'t stop when you\'re tired.' },
];

export default function BookSummaries({ navigation }) {
    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <ChevronLeft color="#FFF" size={28} />
                </TouchableOpacity>
                <Text style={styles.title}>KNOWLEDGE BANK</Text>
                <View style={{ width: 28 }} />
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent}>
                {SUMMARIES.map(book => (
                    <View key={book.id} style={styles.bookCard}>
                        <View style={styles.bookHeader}>
                            <BookOpen color="#5856D6" size={24} />
                            <Text style={styles.bookTitle}>{book.title}</Text>
                        </View>
                        <Text style={styles.author}>by {book.author}</Text>
                        <View style={styles.insightBox}>
                            <Text style={styles.insightText}>"{book.insight}"</Text>
                        </View>
                        <TouchableOpacity style={styles.readMore}>
                            <Text style={styles.readMoreText}>Full Summary</Text>
                            <Bookmark color="#5856D6" size={16} />
                        </TouchableOpacity>
                    </View>
                ))}
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#050505' },
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 24, paddingTop: Platform.OS === 'ios' ? 0 : 40 },
    title: { color: '#FFF', fontSize: 13, fontWeight: '900', letterSpacing: 2 },
    scrollContent: { padding: 24 },
    bookCard: { backgroundColor: '#1C1C1E', padding: 32, borderRadius: 32, marginBottom: 20, borderWidth: 1, borderColor: '#2C2C2E' },
    bookHeader: { flexDirection: 'row', alignItems: 'center', gap: 12 },
    bookTitle: { color: '#FFF', fontSize: 22, fontWeight: '900' },
    author: { color: '#5856D6', fontSize: 12, fontWeight: '900', marginTop: 4, letterSpacing: 1 },
    insightBox: { backgroundColor: '#000', padding: 20, borderRadius: 20, marginTop: 20, borderLeftWidth: 4, borderLeftColor: '#5856D6' },
    insightText: { color: '#EEE', fontSize: 16, fontStyle: 'italic', lineHeight: 24 },
    readMore: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 24 },
    readMoreText: { color: '#FFF', fontWeight: 'bold' }
});
