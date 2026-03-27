import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView, Platform, ImageBackground } from 'react-native';
import { ChevronLeft, Play, Clock, Flower } from 'lucide-react-native';

const SESSIONS = [
    { id: '1', title: 'Deep Focus', duration: '10 min', color: '#007AFF' },
    { id: '2', title: 'Morning Clarity', duration: '5 min', color: '#FF9500' },
    { id: '3', title: 'Night Calm', duration: '15 min', color: '#5856D6' },
];

export default function Meditation({ navigation }) {
    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <ChevronLeft color="#FFF" size={28} />
                </TouchableOpacity>
                <Text style={styles.title}>ZEN TERMINAL</Text>
                <View style={{ width: 28 }} />
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent}>
                <View style={styles.hero}>
                    <Flower color="#32D74B" size={40} />
                    <Text style={styles.heroTitle}>Enter Peak Calm</Text>
                </View>

                {SESSIONS.map(s => (
                    <TouchableOpacity key={s.id} style={styles.sessionCard}>
                        <View style={[styles.colorBar, { backgroundColor: s.color }]} />
                        <View style={styles.sessionInfo}>
                            <Text style={styles.sessionTitle}>{s.title}</Text>
                            <View style={styles.durationRow}>
                                <Clock color="#8E8E93" size={14} />
                                <Text style={styles.durationText}>{s.duration}</Text>
                            </View>
                        </View>
                        <TouchableOpacity style={styles.playBtn}>
                            <Play color="#FFF" size={20} fill="#FFF" />
                        </TouchableOpacity>
                    </TouchableOpacity>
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
    hero: { backgroundColor: '#1C1C1E', padding: 40, borderRadius: 40, alignItems: 'center', marginBottom: 32, borderWidth: 1, borderColor: '#32D74B20' },
    heroTitle: { color: '#FFF', fontSize: 24, fontWeight: '900', marginTop: 16 },
    sessionCard: { backgroundColor: '#1C1C1E', height: 100, borderRadius: 28, marginBottom: 16, flexDirection: 'row', alignItems: 'center', overflow: 'hidden' },
    colorBar: { width: 8, height: '100%' },
    sessionInfo: { flex: 1, paddingLeft: 20 },
    sessionTitle: { color: '#FFF', fontSize: 18, fontWeight: '800' },
    durationRow: { flexDirection: 'row', alignItems: 'center', marginTop: 4, gap: 6 },
    durationText: { color: '#8E8E93', fontSize: 13, fontWeight: '600' },
    playBtn: { width: 50, height: 50, borderRadius: 25, backgroundColor: '#333', alignItems: 'center', justifyContent: 'center', marginRight: 20 }
});
