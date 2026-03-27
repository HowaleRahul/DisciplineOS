import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, StyleSheet, Dimensions, Platform } from 'react-native';
import { getData, KEYS } from '../utils/storage';
import { Zap, Moon, Sun, Battery } from 'lucide-react-native';

const { width } = Dimensions.get('window');

export default function EnergyView() {
    const [user, setUser] = useState(null);
    const [currentTime, setCurrentTime] = useState(new Date());

    // Simulated Circadian Rhythm Algorithm
    const getEnergyLevel = (hour) => {
        const wakeHour = 7; // Default to 7 AM
        const relativeHour = (hour - wakeHour + 24) % 24;
        
        // Rise style curve: 
        // 0-4h after waking: Rise to Peak
        // 4-8h after waking: Dip
        // 8-12h after waking: Rebound
        // 12-16h after waking: Wind down
        // 16-24h after waking: Sleep
        if (relativeHour < 4) return 0.4 + (relativeHour / 4) * 0.6; // Rise
        if (relativeHour < 8) return 1.0 - ((relativeHour - 4) / 4) * 0.5; // Dip
        if (relativeHour < 12) return 0.5 + ((relativeHour - 8) / 4) * 0.4; // Rebound
        if (relativeHour < 16) return 0.9 - ((relativeHour - 12) / 4) * 0.9; // Wind down
        return 0.1; // Sleep
    };

    const loadData = async () => {
        const userData = await getData(KEYS.USER);
        if (userData) setUser(userData);
    };

    useEffect(() => {
        loadData();
        const interval = setInterval(() => setCurrentTime(new Date()), 60000);
        return () => clearInterval(interval);
    }, []);

    const hours = Array.from({ length: 24 }, (_, i) => (i + new Date().getHours() - 4 + 24) % 24);

    return (
        <View style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContent}>
                <Text style={styles.title}>Your Energy</Text>
                
                {/* Energy Status Card */}
                <View style={styles.statusCard}>
                    <Zap color="#007AFF" size={32} fill="#007AFF" />
                    <Text style={styles.statusTitle}>Peak Energy</Text>
                    <Text style={styles.statusSubtitle}>10:00 AM - 1:00 PM</Text>
                    <Text style={styles.description}>You're currently in your morning peak. This is the best time for deep work.</Text>
                </View>

                {/* Rhythm Graph */}
                <View style={styles.graphWrapper}>
                    <Text style={styles.sectionTitle}>CIRCADIAN RHYTHM</Text>
                    <View style={styles.graphContainer}>
                        {hours.map((h, i) => {
                            const level = getEnergyLevel(h);
                            const isCurrent = h === currentTime.getHours();
                            return (
                                <View key={i} style={styles.barWrapper}>
                                    <View style={[
                                        styles.bar, 
                                        { height: `${level * 100}%`, backgroundColor: isCurrent ? '#007AFF' : '#1C1C1E' }
                                    ]} />
                                    <Text style={[styles.hourText, isCurrent && styles.hourTextActive]}>{h === 0 ? '12a' : h > 12 ? `${h-12}p` : `${h}a`}</Text>
                                </View>
                            );
                        })}
                    </View>
                </View>

                {/* Sleep Debt Section */}
                <View style={styles.debtCard}>
                    <View style={styles.debtCircle}>
                        <Text style={styles.debtValue}>+1.4h</Text>
                        <Text style={styles.debtLabel}>SLEEP DEBT</Text>
                    </View>
                    <View style={styles.debtInfo}>
                        <Text style={styles.debtDescription}>Your sleep debt is low. You're set up for 14 hours of high focus today.</Text>
                        <View style={styles.indicatorRow}>
                            <Battery color="#32D74B" size={16} /><Text style={styles.indicatorText}>Optimal</Text>
                        </View>
                    </View>
                </View>

                {/* Upcoming Schedule */}
                <Text style={styles.sectionTitle}>UPCOMING EVENTS</Text>
                <View style={styles.eventRow}>
                    <Sun color="#FF9500" size={20} />
                    <View style={styles.eventInfo}>
                        <Text style={styles.eventTime}>2:00 PM</Text>
                        <Text style={styles.eventName}>Social Dip</Text>
                    </View>
                </View>
                <View style={styles.eventRow}>
                    <Moon color="#5856D6" size={20} />
                    <View style={styles.eventInfo}>
                        <Text style={styles.eventTime}>9:30 PM</Text>
                        <Text style={styles.eventName}>Wind Down</Text>
                    </View>
                </View>
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#050505',
    },
    scrollContent: {
        paddingHorizontal: 24,
        paddingTop: Platform.OS === 'ios' ? 60 : 40,
        paddingBottom: 40,
    },
    title: {
        color: '#FFF',
        fontSize: 34,
        fontWeight: '900',
        marginBottom: 24,
    },
    statusCard: {
        backgroundColor: '#1C1C1E',
        borderRadius: 32,
        padding: 24,
        marginBottom: 32,
        borderWidth: 1,
        borderColor: '#2C2C2E',
    },
    statusTitle: {
        color: '#FFF',
        fontSize: 24,
        fontWeight: 'bold',
        marginTop: 16,
    },
    statusSubtitle: {
        color: '#007AFF',
        fontSize: 14,
        fontWeight: 'bold',
        marginTop: 4,
    },
    description: {
        color: '#8E8E93',
        fontSize: 15,
        lineHeight: 22,
        marginTop: 12,
    },
    graphWrapper: {
        marginBottom: 32,
    },
    sectionTitle: {
        color: '#8E8E93',
        fontSize: 13,
        fontWeight: '900',
        letterSpacing: 2,
        marginBottom: 20,
        marginLeft: 4,
    },
    graphContainer: {
        flexDirection: 'row',
        height: 120,
        alignItems: 'flex-end',
        justifyContent: 'space-between',
    },
    barWrapper: {
        flex: 1,
        alignItems: 'center',
        marginHorizontal: 1,
    },
    bar: {
        width: '100%',
        borderRadius: 2,
        minHeight: 4,
    },
    hourText: {
        color: '#444',
        fontSize: 8,
        fontWeight: 'bold',
        marginTop: 8,
    },
    hourTextActive: {
        color: '#007AFF',
    },
    debtCard: {
        backgroundColor: '#1C1C1E',
        borderRadius: 32,
        padding: 24,
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 32,
        borderWidth: 1,
        borderColor: '#2C2C2E',
    },
    debtCircle: {
        width: 100,
        height: 100,
        borderRadius: 50,
        borderWidth: 6,
        borderColor: '#007AFF',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 20,
    },
    debtValue: {
        color: '#FFF',
        fontSize: 20,
        fontWeight: '900',
    },
    debtLabel: {
        color: '#8E8E93',
        fontSize: 8,
        fontWeight: 'bold',
    },
    debtInfo: {
        flex: 1,
    },
    debtDescription: {
        color: '#FFF',
        fontSize: 14,
        fontWeight: '600',
        lineHeight: 20,
    },
    indicatorRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 10,
    },
    indicatorText: {
        color: '#32D74B',
        fontSize: 12,
        fontWeight: '700',
        marginLeft: 6,
    },
    eventRow: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#1C1C1E',
        padding: 16,
        borderRadius: 20,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: '#2C2C2E',
    },
    eventInfo: {
        marginLeft: 16,
    },
    eventTime: {
        color: '#007AFF',
        fontSize: 12,
        fontWeight: '700',
    },
    eventName: {
        color: '#FFF',
        fontSize: 16,
        fontWeight: 'bold',
    },
});
