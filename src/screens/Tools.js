import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView, Platform } from 'react-native';
import { Timer, Apple, Flower, BookOpen, ChevronRight, MonitorOff, Droplets } from 'lucide-react-native';

const TOOLS = [
    { id: 'pomodoro', title: 'Focus Timer', subtitle: 'Deep work intervals', icon: Timer, color: '#007AFF', screen: 'Pomodoro' },
    { id: 'water', title: 'Water Intake', subtitle: 'Hydration tracking', icon: Droplets, color: '#007AFF', screen: 'WaterTracker' },
    { id: 'calories', title: 'Calorie Tracker', subtitle: 'Daily fuel logging', icon: Apple, color: '#FF9500', screen: 'CalorieTracker' },
    { id: 'meditation', title: 'Guided Meditation', subtitle: 'Mental clarity sessions', icon: Flower, color: '#32D74B', screen: 'Meditation' },
    { id: 'summaries', title: 'Book Summaries', subtitle: 'Key insights from bestsellers', icon: BookOpen, color: '#5856D6', screen: 'BookSummaries' },
    { id: 'blocker', title: 'Screentime Blocker', subtitle: 'Simulate digital focus', icon: MonitorOff, color: '#FF2D55', screen: 'Blocker' }
];

export default function Tools({ navigation }) {
    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.greeting}>WORKSPACE</Text>
                <Text style={styles.title}>Mini Tools</Text>
            </View>
            
            <ScrollView contentContainerStyle={styles.scrollContent}>
                {TOOLS.map((tool) => (
                    <TouchableOpacity 
                        key={tool.id} 
                        style={styles.toolCard}
                        onPress={() => tool.screen && navigation.navigate(tool.screen)}
                        activeOpacity={0.7}
                    >
                        <View style={[styles.iconContainer, { backgroundColor: tool.color + '15' }]}>
                            <tool.icon color={tool.color} size={24} />
                        </View>
                        <View style={styles.toolInfo}>
                            <Text style={styles.toolTitle}>{tool.title}</Text>
                            <Text style={styles.toolSubtitle}>{tool.subtitle}</Text>
                        </View>
                        <ChevronRight color="#444" size={20} />
                    </TouchableOpacity>
                ))}
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#050505',
    },
    header: {
        paddingHorizontal: 24,
        paddingTop: Platform.OS === 'android' ? 40 : 10,
        marginBottom: 20,
    },
    greeting: {
        color: '#007AFF',
        fontSize: 10,
        fontWeight: '900',
        letterSpacing: 2,
    },
    title: {
        color: '#FFF',
        fontSize: 28,
        fontWeight: '900',
        marginTop: 4,
    },
    scrollContent: {
        paddingHorizontal: 24,
        paddingBottom: 40,
    },
    toolCard: {
        backgroundColor: '#1C1C1E',
        flexDirection: 'row',
        alignItems: 'center',
        padding: 24,
        borderRadius: 32,
        marginBottom: 16,
        borderWidth: 1,
        borderColor: '#2C2C2E',
    },
    iconContainer: {
        width: 50,
        height: 50,
        borderRadius: 16,
        alignItems: 'center',
        justifyContent: 'center',
    },
    toolInfo: {
        flex: 1,
        marginLeft: 20,
    },
    toolTitle: {
        color: '#FFF',
        fontSize: 18,
        fontWeight: '800',
    },
    toolSubtitle: {
        color: '#8E8E93',
        fontSize: 13,
        fontWeight: '600',
        marginTop: 2,
    },
});
