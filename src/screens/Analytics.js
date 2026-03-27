import React from 'react';
import { View, Text, StyleSheet, ScrollView, SafeAreaView, Platform, Dimensions } from 'react-native';
import { TrendingUp, BarChart2, PieChart, Activity, Calendar } from 'lucide-react-native';

const { width } = Dimensions.get('window');

export default function Analytics() {
    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.greeting}>DATA TERMINAL</Text>
                <Text style={styles.title}>Evolution Stats</Text>
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent}>
                {/* Main Progress Chart (Mock) */}
                <View style={styles.chartCard}>
                    <View style={styles.chartHeader}>
                        <TrendingUp color="#007AFF" size={20} />
                        <Text style={styles.chartTitle}>HABIT ADHERENCE</Text>
                    </View>
                    <View style={styles.mockChart}>
                        {[40, 70, 45, 90, 65, 80, 95].map((h, i) => (
                            <View key={i} style={styles.chartBarContainer}>
                                <View style={[styles.chartBar, { height: h }]} />
                                <Text style={styles.barLabel}>{['M','T','W','T','F','S','S'][i]}</Text>
                            </View>
                        ))}
                    </View>
                </View>

                {/* Grid Stats */}
                <View style={styles.statsGrid}>
                    <View style={styles.statBox}>
                        <Activity color="#32D74B" size={20} />
                        <Text style={styles.statVal}>88%</Text>
                        <Text style={styles.statLabel}>AVG FOCUS</Text>
                    </View>
                    <View style={styles.statBox}>
                        <Calendar color="#FF9500" size={20} />
                        <Text style={styles.statVal}>12</Text>
                        <Text style={styles.statLabel}>DAYS COMPLETED</Text>
                    </View>
                </View>

                {/* Discipline Level (Mock) */}
                <View style={styles.disciplineCard}>
                    <Text style={styles.discTitle}>DISCIPLINE QUOTIENT</Text>
                    <Text style={styles.discScore}>92/100</Text>
                    <View style={styles.fullProgressBg}>
                        <View style={[styles.fullProgressFill, { width: '92%' }]} />
                    </View>
                    <Text style={styles.discSub}>Top 5% of users this week</Text>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#050505' },
    header: { paddingHorizontal: 24, paddingTop: Platform.OS === 'android' ? 40 : 10, marginBottom: 20 },
    greeting: { color: '#007AFF', fontSize: 10, fontWeight: '900', letterSpacing: 2 },
    title: { color: '#FFF', fontSize: 28, fontWeight: '900', marginTop: 4 },
    scrollContent: { paddingHorizontal: 24, paddingBottom: 40 },
    chartCard: { backgroundColor: '#1C1C1E', padding: 24, borderRadius: 32, marginBottom: 24, borderWidth: 1, borderColor: '#2C2C2E' },
    chartHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 24, gap: 8 },
    chartTitle: { color: '#FFF', fontSize: 12, fontWeight: '900', letterSpacing: 1 },
    mockChart: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', height: 120, paddingHorizontal: 10 },
    chartBarContainer: { alignItems: 'center', gap: 8 },
    chartBar: { width: 12, backgroundColor: '#007AFF', borderRadius: 6 },
    barLabel: { color: '#444', fontSize: 10, fontWeight: '900' },
    statsGrid: { flexDirection: 'row', gap: 12, marginBottom: 24 },
    statBox: { flex: 1, backgroundColor: '#1C1C1E', padding: 20, borderRadius: 28, alignItems: 'center', borderWidth: 1, borderColor: '#2C2C2E' },
    statVal: { color: '#FFF', fontSize: 24, fontWeight: '900', marginTop: 8 },
    statLabel: { color: '#8E8E93', fontSize: 9, fontWeight: '900', letterSpacing: 1, marginTop: 2 },
    disciplineCard: { backgroundColor: '#1C1C1E', padding: 32, borderRadius: 32, alignItems: 'center', borderWidth: 1, borderColor: '#007AFF30' },
    discTitle: { color: '#007AFF', fontSize: 11, fontWeight: '900', letterSpacing: 2, marginBottom: 8 },
    discScore: { color: '#FFF', fontSize: 42, fontWeight: '900' },
    fullProgressBg: { width: '100%', height: 8, backgroundColor: '#000', borderRadius: 4, marginVertical: 20, overflow: 'hidden' },
    fullProgressFill: { height: '100%', backgroundColor: '#007AFF' },
    discSub: { color: '#8E8E93', fontSize: 13, fontWeight: '600' }
});
