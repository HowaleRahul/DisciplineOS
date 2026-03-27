import React, { useState, useEffect, useCallback, useRef } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView, Platform, Alert, Dimensions, Animated, StatusBar, Modal, TextInput } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { getData, saveData, KEYS } from '../utils/storage';
import { 
    Zap, Moon, CheckCircle2, Trophy, User as UserIcon, Plus, X, 
    Flame, Target, TrendingUp, Award, Activity, Star
} from 'lucide-react-native';

const { width } = Dimensions.get('window');

const QUOTES = [
    { text: "Discipline is the bridge between goals and accomplishment.", author: "Jim Rohn" },
    { text: "He who has a why to live can bear almost any how.", author: "Nietzsche" },
    { text: "The first and greatest victory is to conquer yourself.", author: "Plato" },
    { text: "Amateurs sit and wait for inspiration, the rest of us just get up and go to work.", author: "Stephen King" }
];

const ACHIEVEMENTS = [
    { id: 'first_quest', title: 'Initiate', icon: Star, color: '#FFD700', description: 'Complete your first quest' },
    { id: 'level_5', title: 'Novice', icon: Award, color: '#007AFF', description: 'Reach level 5' },
    { id: 'streak_3', title: 'Disciplined', icon: Flame, color: '#FF9500', description: '3-day streak' },
];

export default function Dashboard({ navigation }) {
    const [user, setUser] = useState(null);
    const [habits, setHabits] = useState([]);
    const [quote] = useState(QUOTES[Math.floor(Math.random() * QUOTES.length)]);
    const [modalVisible, setModalVisible] = useState(false);
    const [newQuestTitle, setNewQuestTitle] = useState('');
    
    const xpAnim = useRef(new Animated.Value(0)).current;

    const calculateStreak = (habitsList) => {
        if (!habitsList || habitsList.length === 0) return 0;
        const allComps = habitsList.flatMap(h => h.completions);
        const uniqueDates = [...new Set(allComps)].sort((a, b) => new Date(b) - new Date(a));
        if (uniqueDates.length === 0) return 0;
        let streak = 0;
        let checkDate = new Date();
        const todayStr = checkDate.toDateString();
        checkDate.setDate(checkDate.getDate() - 1);
        const yesterdayStr = checkDate.toDateString();
        let currentStr = uniqueDates.includes(todayStr) ? todayStr : (uniqueDates.includes(yesterdayStr) ? yesterdayStr : null);
        if (!currentStr) return 0;
        let dateToTest = new Date(currentStr);
        while (uniqueDates.includes(dateToTest.toDateString())) {
            streak++;
            dateToTest.setDate(dateToTest.getDate() - 1);
        }
        return streak;
    };

    const checkHardMode = async (userData) => {
        if (!userData || !userData.hardMode) return userData;
        const lastActive = userData.lastActive ? new Date(userData.lastActive) : new Date();
        const today = new Date();
        today.setHours(0,0,0,0);
        lastActive.setHours(0,0,0,0);
        const diffDays = Math.floor((today - lastActive) / (1000 * 60 * 60 * 24));
        if (diffDays > 1) {
            const newXp = Math.max(0, userData.xp - (50 * (diffDays - 1)));
            const newLevel = Math.max(1, Math.floor(newXp / 100) + 1);
            Alert.alert("HARD MODE PENALTY", `You were inactive for ${diffDays} days. Lost some XP.`);
            return { ...userData, xp: newXp, level: newLevel, lastActive: new Date().toDateString() };
        }
        return { ...userData, lastActive: new Date().toDateString() };
    };

    const loadData = async () => {
        let userData = await getData(KEYS.USER_DATA);
        let habitsData = await getData(KEYS.HABITS);
        if (userData && habitsData) {
            userData = await checkHardMode(userData);
            userData.streak = calculateStreak(habitsData);
            setUser(userData);
            setHabits(habitsData);
            await saveData(KEYS.USER_DATA, userData);
        }
    };

    useFocusEffect(useCallback(() => { loadData(); }, []));

    useEffect(() => {
        if (user) {
            const progress = (user.xp % 100) / 100;
            Animated.spring(xpAnim, {
                toValue: progress * (width - 48),
                useNativeDriver: false,
                tension: 20,
                friction: 7
            }).start();
        }
    }, [user?.xp]);

    const handleComplete = async (habitId) => {
        const today = new Date().toDateString();
        const updatedHabits = habits.map(h => {
            if (h.id === habitId) {
                const alreadyDone = h.completions.includes(today);
                if (alreadyDone) return h;
                return { ...h, completions: [...h.completions, today] };
            }
            return h;
        });

        let newXp = user.xp + 10;
        let newLevel = user.level;
        if (newXp >= user.level * 100) {
            newLevel += 1;
            Alert.alert("LEVEL UP!", `You've reached level ${newLevel}.`);
        }

        const updatedUser = { ...user, xp: newXp, level: newLevel };
        setHabits(updatedHabits);
        setUser(updatedUser);
        await saveData(KEYS.HABITS, updatedHabits);
        await saveData(KEYS.USER_DATA, updatedUser);
    };

    const addCustomQuest = async () => {
        if (!newQuestTitle) return;
        const newHabit = {
            id: Date.now().toString(),
            title: newQuestTitle,
            category: 'Custom',
            dailyTarget: 'Done',
            completions: []
        };
        const updatedHabits = [...habits, newHabit];
        setHabits(updatedHabits);
        await saveData(KEYS.HABITS, updatedHabits);
        setNewQuestTitle('');
        setModalVisible(false);
    };

    if (!user) return null;

    const today = new Date().toDateString();
    const completedCount = habits.filter(h => h.completions.includes(today)).length;

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="light-content" />
            <ScrollView contentContainerStyle={styles.scrollContent}>
                <View style={styles.header}>
                    <View>
                        <Text style={styles.greeting}>COMMAND CENTER</Text>
                        <Text style={styles.title}>Day {user.streak + 1} of 66</Text>
                    </View>
                    <TouchableOpacity style={styles.profileButton} onPress={() => navigation.navigate('Profile')}>
                        <UserIcon color="#FFF" size={24} />
                    </TouchableOpacity>
                </View>

                <View style={styles.progressSection}>
                    <View style={styles.progressHeader}>
                        <View style={styles.levelBadge}>
                            <Award color="#FFD700" size={14} />
                            <Text style={styles.levelText}>LEVEL {user.level}</Text>
                        </View>
                        <Text style={styles.xpText}>{user.xp % 100} / 100 XP</Text>
                    </View>
                    <View style={styles.progressBarBg}>
                        <Animated.View style={[styles.progressBarFill, { width: xpAnim }]} />
                    </View>
                </View>

                <View style={styles.statsGrid}>
                    <View style={[styles.statBox, { borderColor: '#FF950030' }]}>
                        <Flame color="#FF9500" size={20} fill={user.streak > 0 ? "#FF9500" : "transparent"} />
                        <Text style={styles.statVal}>{user.streak}</Text>
                        <Text style={styles.statLabel}>STREAK</Text>
                    </View>
                    <View style={[styles.statBox, { borderColor: '#007AFF30' }]}>
                        <Activity color="#007AFF" size={20} />
                        <Text style={styles.statVal}>{Math.round((completedCount/habits.length || 0)*100)}%</Text>
                        <Text style={styles.statLabel}>TODAY</Text>
                    </View>
                </View>

                {/* Achievements Preview */}
                <View style={styles.achievementsPreview}>
                    {ACHIEVEMENTS.map((ach) => (
                        <View key={ach.id} style={[styles.achBadge, { backgroundColor: ach.color + '10' }]}>
                            <ach.icon color={ach.color} size={16} />
                        </View>
                    ))}
                    <Text style={styles.achCount}>+ {ACHIEVEMENTS.length} Badges</Text>
                </View>

                <View style={styles.quoteCard}>
                    <Text style={styles.quoteText}>"{quote.text}"</Text>
                    <Text style={styles.quoteAuthor}>— {quote.author}</Text>
                </View>

                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>DAILY MISSIONS</Text>
                    <TouchableOpacity style={styles.addBtnSmall} onPress={() => setModalVisible(true)}>
                        <Plus color="#007AFF" size={20} />
                    </TouchableOpacity>
                </View>

                {habits.map((habit) => {
                    const isDone = habit.completions.includes(today);
                    return (
                        <TouchableOpacity key={habit.id} style={[styles.habitCard, isDone && styles.habitCardDone]} onPress={() => handleComplete(habit.id)} activeOpacity={0.8}>
                            <View style={styles.habitInfo}>
                                <View style={[styles.categoryBadge, { backgroundColor: getCategoryColor(habit.category) }]}>
                                    <Text style={styles.categoryText}>{habit.category.toUpperCase()}</Text>
                                </View>
                                <Text style={[styles.habitTitle, isDone && styles.textDone]}>{habit.title}</Text>
                                <Text style={styles.habitTarget}>{habit.dailyTarget} Goal</Text>
                            </View>
                            <View style={[styles.checkCircle, isDone && styles.checkCircleDone]}>
                                {isDone && <CheckCircle2 color="#32D74B" size={26} />}
                            </View>
                        </TouchableOpacity>
                    );
                })}

                <TouchableOpacity style={styles.roadmapCard}>
                    <View style={styles.roadmapIcon}><Target color="#007AFF" size={24} /></View>
                    <View style={styles.roadmapContent}>
                        <Text style={styles.roadmapTitle}>66-Day Evolution</Text>
                        <Text style={styles.roadmapSubtitle}>View your biological roadmap</Text>
                    </View>
                    <TrendingUp color="#444" size={20} />
                </TouchableOpacity>

            </ScrollView>

            <Modal visible={modalVisible} transparent animationType="slide">
                <View style={styles.modalOverlay}>
                    <View style={styles.modalCard}>
                        <View style={styles.modalHeader}>
                            <Text style={styles.modalTitle}>New Mission</Text>
                            <TouchableOpacity onPress={() => setModalVisible(false)}><X color="#FFF" size={24} /></TouchableOpacity>
                        </View>
                        <TextInput 
                            style={styles.modalInput} 
                            placeholder="Identify Quest Name" 
                            placeholderTextColor="#444" 
                            value={newQuestTitle}
                            onChangeText={setNewQuestTitle}
                            autoFocus
                        />
                        <TouchableOpacity style={styles.createBtn} onPress={addCustomQuest}>
                            <Text style={styles.createBtnText}>Initialize Fragment</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>
        </SafeAreaView>
    );
}

const getCategoryColor = (cat) => {
    switch (cat.toLowerCase()) {
        case 'sleep': return '#5856D6';
        case 'fitness': return '#FF9500';
        case 'health': return '#32D74B';
        case 'focus': return '#007AFF';
        case 'digital': return '#FF2D55';
        default: return '#1C1C1E';
    }
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#050505' },
    scrollContent: { paddingHorizontal: 24, paddingBottom: 40 },
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32, marginTop: Platform.OS === 'ios' ? 0 : 40 },
    greeting: { color: '#007AFF', fontSize: 10, fontWeight: '900', letterSpacing: 2 },
    title: { color: '#FFF', fontSize: 28, fontWeight: '900', marginTop: 4 },
    profileButton: { width: 50, height: 50, borderRadius: 18, backgroundColor: '#1C1C1E', alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: '#2C2C2E' },
    progressSection: { marginBottom: 24 },
    progressHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
    levelBadge: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#1C1C1E', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 12, borderWidth: 1, borderColor: '#2C2C2E' },
    levelText: { color: '#FFF', fontSize: 11, fontWeight: '900', marginLeft: 6 },
    xpText: { color: '#8E8E93', fontSize: 12, fontWeight: '700' },
    progressBarBg: { height: 10, backgroundColor: '#1C1C1E', borderRadius: 5, overflow: 'hidden', borderWidth: 1, borderColor: '#2C2C2E' },
    progressBarFill: { height: '100%', backgroundColor: '#007AFF', borderRadius: 5 },
    statsGrid: { flexDirection: 'row', gap: 12, marginBottom: 24 },
    statBox: { flex: 1, backgroundColor: '#1C1C1E', padding: 20, borderRadius: 24, alignItems: 'center', borderWidth: 1 },
    statVal: { color: '#FFF', fontSize: 24, fontWeight: '900', marginTop: 8 },
    statLabel: { color: '#8E8E93', fontSize: 10, fontWeight: '900', marginTop: 2, letterSpacing: 1 },
    achievementsPreview: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 32, backgroundColor: '#1C1C1E', padding: 12, borderRadius: 20, borderWidth: 1, borderColor: '#2C2C2E' },
    achBadge: { width: 32, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
    achCount: { color: '#8E8E93', fontSize: 11, fontWeight: '900', marginLeft: 4 },
    quoteCard: { backgroundColor: '#1C1C1E', padding: 24, borderRadius: 32, marginBottom: 32, borderWidth: 1, borderColor: '#2C2C2E' },
    quoteText: { color: '#FFF', fontSize: 15, fontWeight: '600', fontStyle: 'italic', lineHeight: 22, textAlign: 'center', opacity: 0.9 },
    quoteAuthor: { color: '#007AFF', fontSize: 11, fontWeight: '900', textAlign: 'center', marginTop: 16, letterSpacing: 1 },
    sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
    sectionTitle: { color: '#444', fontSize: 11, fontWeight: '900', letterSpacing: 1.5 },
    sectionCount: { color: '#8E8E93', fontSize: 12, fontWeight: '700' },
    addBtnSmall: { backgroundColor: '#1C1C1E', padding: 8, borderRadius: 12, borderWidth: 1, borderColor: '#2C2C2E' },
    habitCard: { backgroundColor: '#1C1C1E', flexDirection: 'row', alignItems: 'center', padding: 22, borderRadius: 28, marginBottom: 12, borderWidth: 1, borderColor: '#2C2C2E' },
    habitCardDone: { backgroundColor: '#050505', borderColor: '#32D74B30' },
    habitInfo: { flex: 1 },
    categoryBadge: { alignSelf: 'flex-start', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6, marginBottom: 10 },
    categoryText: { color: '#FFF', fontSize: 8, fontWeight: '900' },
    habitTitle: { color: '#FFF', fontSize: 18, fontWeight: '800' },
    textDone: { color: '#444', textDecorationLine: 'line-through' },
    habitTarget: { color: '#8E8E93', fontSize: 13, fontWeight: '600', marginTop: 4 },
    checkCircle: { width: 32, height: 32, borderRadius: 16, borderWidth: 2, borderColor: '#2C2C2E', alignItems: 'center', justifyContent: 'center' },
    checkCircleDone: { borderColor: 'transparent' },
    roadmapCard: { backgroundColor: '#1C1C1E', flexDirection: 'row', alignItems: 'center', padding: 24, borderRadius: 32, marginTop: 20, borderWidth: 1, borderColor: '#2C2C2E' },
    roadmapIcon: { width: 48, height: 48, borderRadius: 16, backgroundColor: '#007AFF15', alignItems: 'center', justifyContent: 'center' },
    roadmapContent: { flex: 1, marginLeft: 16 },
    roadmapTitle: { color: '#FFF', fontSize: 16, fontWeight: '800' },
    roadmapSubtitle: { color: '#8E8E93', fontSize: 12, fontWeight: '600', marginTop: 2 },
    modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.9)', justifyContent: 'flex-end' },
    modalCard: { backgroundColor: '#1C1C1E', padding: 32, borderTopLeftRadius: 40, borderTopRightRadius: 40, paddingBottom: 60 },
    modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 },
    modalTitle: { color: '#FFF', fontSize: 24, fontWeight: '900' },
    modalInput: { backgroundColor: '#000', padding: 24, borderRadius: 24, color: '#FFF', fontSize: 18, fontWeight: '800', marginBottom: 32, borderWidth: 1, borderColor: '#2C2C2E' },
    createBtn: { backgroundColor: '#007AFF', paddingVertical: 22, borderRadius: 24, alignItems: 'center' },
    createBtnText: { color: '#FFF', fontWeight: '900', fontSize: 18 }
});
