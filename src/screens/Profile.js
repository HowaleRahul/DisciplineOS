import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Platform, Alert } from 'react-native';
import { getData, saveData, saveGlobalData, KEYS } from '../utils/storage';
import { User, LogOut, Award, Flame, Calendar, Clock, LogOut as LogOutIcon, Star } from 'lucide-react-native';

export default function Profile({ navigation }) {
    const [user, setUser] = useState(null);

    useEffect(() => {
        const fetchUser = async () => {
            const data = await getData(KEYS.USER_DATA);
            if (data) setUser(data);
        };
        fetchUser();
    }, []);

    const handleLogout = async () => {
        await saveGlobalData(KEYS.CURRENT_SESSION, null);
        navigation.replace('Auth');
    };

    const handleReset = () => {
        Alert.alert(
            "RESET PROGRESS",
            "This will delete all your habits and progress. Are you sure?",
            [
                { text: "Cancel", style: "cancel" },
                { 
                    text: "Reset", 
                    style: "destructive",
                    onPress: async () => {
                        await saveData(KEYS.USER_DATA, null);
                        await saveData(KEYS.HABITS, null);
                        await saveData(KEYS.JOURNAL, null);
                        await saveData(KEYS.WATER_LOG, null);
                        navigation.replace('Onboarding');
                    }
                }
            ]
        );
    };

    if (!user) return null;

    return (
        <View style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContent}>
                <View style={styles.header}>
                    <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                        <Text style={styles.backText}>Close</Text>
                    </TouchableOpacity>
                    <Text style={styles.title}>IDENTITY</Text>
                </View>

                {/* Profile Card */}
                <View style={styles.profileCard}>
                    <View style={styles.avatar}>
                        <User color="#007AFF" size={40} />
                    </View>
                    <Text style={styles.userName}>Operator {user.level * 7}</Text>
                    <Text style={styles.userStatus}>Level {user.level} • {user.streak} Day Streak</Text>
                </View>

                {/* Stats Grid */}
                <Text style={styles.sectionTitle}>METRICS</Text>
                <View style={styles.statsGrid}>
                    <View style={styles.statBox}>
                        <Award color="#FFD700" size={24} />
                        <Text style={styles.statVal}>{user.xp}</Text>
                        <Text style={styles.statLabel}>TOTAL XP</Text>
                    </View>
                    <View style={styles.statBox}>
                        <Flame color="#FF9500" size={24} />
                        <Text style={styles.statVal}>{user.streak}</Text>
                        <Text style={styles.statLabel}>STREAK</Text>
                    </View>
                </View>

                {/* Achievements List */}
                <Text style={styles.sectionTitle}>ACHIEVEMENTS</Text>
                <View style={styles.achievementGrid}>
                    {[
                        { title: 'The Seeker', desc: 'First habit logged', active: true },
                        { title: 'Consistent', desc: '3-day streak', active: user?.streak >= 3 },
                        { title: 'Spartan', desc: 'Hard Mode active', active: user?.hardMode },
                        { title: 'Elite', desc: 'Reach Level 10', active: user?.level >= 10 },
                    ].map((item, idx) => (
                        <View key={idx} style={[styles.achievementCard, !item.active && styles.achievementCardLocked]}>
                            <Star color={item.active ? "#FFD700" : "#333"} size={20} fill={item.active ? "#FFD700" : "transparent"} />
                            <View style={styles.achInfo}>
                                <Text style={[styles.achTitle, !item.active && styles.textLocked]}>{item.title}</Text>
                                <Text style={styles.achDesc}>{item.desc}</Text>
                            </View>
                        </View>
                    ))}
                </View>

                {/* Schedule info */}
                <Text style={styles.sectionTitle}>CHRONOTYPE</Text>
                <View style={styles.infoRow}>
                    <View style={styles.infoContent}>
                        <Clock color="#007AFF" size={20} />
                        <View style={styles.infoTextWrapper}>
                            <Text style={styles.infoLabel}>Sleep Window</Text>
                            <Text style={styles.infoValue}>{user.sleep}</Text>
                        </View>
                    </View>
                </View>

                <View style={styles.infoRow}>
                    <View style={styles.infoContent}>
                        <Calendar color="#32D74B" size={20} />
                        <View style={styles.infoTextWrapper}>
                            <Text style={styles.infoLabel}>Daily Goal</Text>
                            <Text style={styles.infoValue}>{user.fitness} intensity</Text>
                        </View>
                    </View>
                </View>

                {/* Settings */}
                <Text style={styles.sectionTitle}>SETTINGS</Text>
                <View style={styles.settingRow}>
                    <View style={styles.settingInfo}>
                        <Flame color={user?.hardMode ? "#FF9500" : "#444"} size={20} />
                        <Text style={styles.settingLabel}>Hard Mode</Text>
                    </View>
                    <TouchableOpacity 
                        style={[styles.toggle, user?.hardMode && styles.toggleActive]}
                        onPress={async () => {
                            const updated = { ...user, hardMode: !user.hardMode };
                            setUser(updated);
                            await saveData(KEYS.USER_DATA, updated);
                        }}
                    >
                        <View style={[styles.toggleCircle, user?.hardMode && styles.toggleCircleActive]} />
                    </TouchableOpacity>
                </View>

                {/* Actions */}
                <Text style={styles.sectionTitle}>SYSTEM</Text>
                <TouchableOpacity style={[styles.actionButton, { marginBottom: 12 }]} onPress={handleLogout}>
                    <LogOutIcon color="#8E8E93" size={20} />
                    <Text style={styles.actionText}>Logout Session</Text>
                </TouchableOpacity>
                
                <TouchableOpacity style={styles.actionButton} onPress={handleReset}>
                    <LogOut color="#FF3B30" size={20} />
                    <Text style={styles.actionTextRed}>Reset All Progress</Text>
                </TouchableOpacity>

                <View style={styles.footer}>
                    <Text style={styles.versionText}>DisciplineOS v1.0.1</Text>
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
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 32,
    },
    backButton: {
        paddingVertical: 8,
    },
    backText: {
        color: '#007AFF',
        fontSize: 17,
        fontWeight: '600',
    },
    title: {
        color: '#FFF',
        fontSize: 13,
        fontWeight: '900',
        letterSpacing: 2,
    },
    profileCard: {
        alignItems: 'center',
        marginBottom: 40,
    },
    avatar: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: '#1C1C1E',
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: '#2C2C2E',
        marginBottom: 20,
    },
    userName: {
        color: '#FFF',
        fontSize: 24,
        fontWeight: '900',
    },
    userStatus: {
        color: '#8E8E93',
        fontSize: 15,
        fontWeight: '600',
        marginTop: 4,
    },
    sectionTitle: {
        color: '#444',
        fontSize: 11,
        fontWeight: '900',
        letterSpacing: 1.5,
        marginBottom: 16,
        marginTop: 24,
    },
    statsGrid: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        gap: 12,
    },
    statBox: {
        flex: 1,
        backgroundColor: '#1C1C1E',
        padding: 24,
        borderRadius: 24,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#2C2C2E',
    },
    statVal: {
        color: '#FFF',
        fontSize: 24,
        fontWeight: '900',
        marginTop: 12,
    },
    statLabel: {
        color: '#8E8E93',
        fontSize: 10,
        fontWeight: 'bold',
        marginTop: 4,
    },
    achievementGrid: {
        gap: 12,
    },
    achievementCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#1C1C1E',
        padding: 16,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: '#2C2C2E',
    },
    achievementCardLocked: {
        opacity: 0.5,
        borderColor: '#1C1C1E',
    },
    achInfo: {
        marginLeft: 16,
    },
    achTitle: {
        color: '#FFF',
        fontSize: 16,
        fontWeight: 'bold',
    },
    textLocked: {
        color: '#8E8E93',
    },
    achDesc: {
        color: '#8E8E93',
        fontSize: 12,
        marginTop: 2,
    },
    infoRow: {
        backgroundColor: '#1C1C1E',
        padding: 20,
        borderRadius: 24,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: '#2C2C2E',
    },
    infoContent: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    infoTextWrapper: {
        marginLeft: 16,
    },
    infoLabel: {
        color: '#8E8E93',
        fontSize: 13,
        fontWeight: '600',
    },
    infoValue: {
        color: '#FFF',
        fontSize: 16,
        fontWeight: 'bold',
        marginTop: 2,
    },
    settingRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: '#1C1C1E',
        padding: 20,
        borderRadius: 24,
        marginBottom: 24,
        borderWidth: 1,
        borderColor: '#2C2C2E',
    },
    settingInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    settingLabel: {
        color: '#FFF',
        fontSize: 16,
        fontWeight: 'bold',
    },
    toggle: {
        width: 50,
        height: 28,
        borderRadius: 14,
        backgroundColor: '#333',
        padding: 2,
    },
    toggleActive: {
        backgroundColor: '#32D74B',
    },
    toggleCircle: {
        width: 24,
        height: 24,
        borderRadius: 12,
        backgroundColor: '#FFF',
    },
    toggleCircleActive: {
        alignSelf: 'flex-end',
    },
    actionButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#1C1C1E',
        padding: 20,
        borderRadius: 24,
        borderWidth: 1,
        borderColor: '#2C2C2E',
    },
    actionText: {
        color: '#FFF',
        fontSize: 16,
        fontWeight: 'bold',
        marginLeft: 12,
    },
    actionTextRed: {
        color: '#FF3B30',
        fontSize: 16,
        fontWeight: 'bold',
        marginLeft: 12,
    },
    footer: {
        marginTop: 64,
        alignItems: 'center',
    },
    versionText: {
        color: '#444',
        fontSize: 12,
        fontWeight: 'bold',
    },
});
