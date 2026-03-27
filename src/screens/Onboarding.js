import React, { useState } from 'react';
import { View, Text, TouchableOpacity, TextInput, ActivityIndicator, StyleSheet, Platform, Dimensions, ScrollView } from 'react-native';
import { saveData, KEYS } from '../utils/storage';
import { ArrowRight, Moon, Target, Smartphone, Activity, Sun, Battery, Dumbbell, Brain, Zap } from 'lucide-react-native';

const { width } = Dimensions.get('window');

export default function Onboarding({ navigation }) {
    const [step, setStep] = useState(1);
    const [loading, setLoading] = useState(false);
    const [answers, setAnswers] = useState({
        sleep: '', wake: '', focus: '', duration: '8', fitness: '', screentime: '', goals: []
    });

    const nextStep = () => setStep(step + 1);

    const generateRoutine = (ans) => {
        const habits = [];
        // Rule-based logic for habit generation
        habits.push({ id: '1', title: `Sleep ${ans.duration} Hours`, category: 'Sleep', dailyTarget: `${ans.duration}h`, completions: [] });
        habits.push({ id: '2', title: 'Drink 3L Water', category: 'Health', dailyTarget: '3L', completions: [] });

        if (ans.fitness === 'High') {
            habits.push({ id: '3', title: 'Intense Workout', category: 'Fitness', dailyTarget: '60m', completions: [] });
        } else {
            habits.push({ id: '3', title: 'Daily Walk', category: 'Fitness', dailyTarget: '30m', completions: [] });
        }

        if (ans.focus === 'Morning') {
            habits.push({ id: '4', title: 'Deep Work Block', category: 'Focus', dailyTarget: '90m', completions: [] });
        }

        if (parseInt(ans.screentime) > 4) {
            habits.push({ id: '5', title: 'No Screen 1h Before Bed', category: 'Digital', dailyTarget: 'Done', completions: [] });
        }

        return habits;
    };

    const handleFinish = async () => {
        setLoading(true);
        try {
            const habits = generateRoutine(answers);
            await saveData(KEYS.USER_DATA, { ...answers, xp: 0, level: 1, streak: 0, hardMode: false, createdAt: new Date().toISOString() });
            await saveData(KEYS.HABITS, habits);
            navigation.replace('Main');
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const renderStep = () => {
        switch (step) {
            case 1:
                return (
                    <View style={styles.stepContainer}>
                        <Moon color="#007AFF" size={60} />
                        <Text style={styles.question}>Your Sleep Window?</Text>
                        <Text style={styles.subQuestion}>When do you usually go to bed?</Text>
                        <View style={styles.optionsGrid}>
                            {['9-10 PM', '10-11 PM', '11-12 PM', '12 AM+'].map(opt => (
                                <TouchableOpacity 
                                    key={opt} 
                                    style={[styles.optionCard, answers.sleep === opt && styles.optionCardActive]} 
                                    onPress={() => setAnswers({...answers, sleep: opt})}
                                >
                                    <Text style={styles.optionText}>{opt}</Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                        <TouchableOpacity style={styles.continueButton} onPress={nextStep} disabled={!answers.sleep}>
                            <Text style={styles.continueText}>Continue</Text>
                        </TouchableOpacity>
                    </View>
                );
            case 2:
                return (
                    <View style={styles.stepContainer}>
                        <Dumbbell color="#FF9500" size={60} />
                        <Text style={styles.question}>Fitness Level?</Text>
                        <Text style={styles.subQuestion}>How active are you currently?</Text>
                        <View style={styles.optionsContainer}>
                            {['Sedentary', 'Moderate', 'High'].map(opt => (
                                <TouchableOpacity 
                                    key={opt} 
                                    style={[styles.optionRow, answers.fitness === opt && styles.optionRowActive]} 
                                    onPress={() => setAnswers({...answers, fitness: opt})}
                                >
                                    <Text style={styles.optionText}>{opt}</Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                        <TouchableOpacity style={styles.continueButton} onPress={nextStep} disabled={!answers.fitness}>
                            <Text style={styles.continueText}>Continue</Text>
                        </TouchableOpacity>
                    </View>
                );
            case 3:
                return (
                    <View style={styles.stepContainer}>
                        <Brain color="#32D74B" size={60} />
                        <Text style={styles.question}>Focus Peak?</Text>
                        <Text style={styles.subQuestion}>When is your brain most sharp?</Text>
                        <View style={styles.optionsContainer}>
                            {['Morning', 'Afternoon', 'Evening'].map(opt => (
                                <TouchableOpacity 
                                    key={opt} 
                                    style={[styles.optionRow, answers.focus === opt && styles.optionRowActive]} 
                                    onPress={() => setAnswers({...answers, focus: opt})}
                                >
                                    <Text style={styles.optionText}>{opt}</Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                        <TouchableOpacity style={styles.continueButton} onPress={nextStep} disabled={!answers.focus}>
                            <Text style={styles.continueText}>Continue</Text>
                        </TouchableOpacity>
                    </View>
                );
            case 4:
                return (
                    <View style={styles.stepContainer}>
                        <Smartphone color="#FF2D55" size={60} />
                        <Text style={styles.question}>Screen Time?</Text>
                        <Text style={styles.subQuestion}>Estimated daily hours on phone?</Text>
                        <TextInput 
                            style={styles.numericInput} 
                            placeholder="e.g. 5" 
                            placeholderTextColor="#444" 
                            keyboardType="numeric" 
                            value={answers.screentime} 
                            onChangeText={v => setAnswers({...answers, screentime: v})} 
                        />
                        <TouchableOpacity style={styles.continueButton} onPress={nextStep} disabled={!answers.screentime}>
                            <Text style={styles.continueText}>Analyze Bio-Data</Text>
                        </TouchableOpacity>
                    </View>
                );
            case 5:
                return (
                    <View style={styles.stepContainer}>
                        <Zap color="#FFD60A" size={60} fill="#FFD60A" />
                        <Text style={styles.question}>Routine Optimized</Text>
                        <Text style={styles.subQuestion}>We've generated your 66-day discipline roadmap.</Text>
                        <View style={styles.previewCard}>
                            <Text style={styles.previewTitle}>PLAN OVERVIEW</Text>
                            <View style={styles.previewItem}>
                                <Text style={styles.previewDot}>•</Text>
                                <Text style={styles.previewText}>Circadian Alignment: {answers.sleep}</Text>
                            </View>
                            <View style={styles.previewItem}>
                                <Text style={styles.previewDot}>•</Text>
                                <Text style={styles.previewText}>{answers.fitness} Intensity Training</Text>
                            </View>
                            <View style={styles.previewItem}>
                                <Text style={styles.previewDot}>•</Text>
                                <Text style={styles.previewText}>Deep Work: {answers.focus}</Text>
                            </View>
                        </View>
                        <TouchableOpacity style={styles.finalizeButton} onPress={handleFinish} disabled={loading}>
                            {loading ? <ActivityIndicator color="#000" /> : (
                                <>
                                    <Text style={styles.finalizeText}>ENTER TERMINAL</Text>
                                    <ArrowRight color="#000" size={20} />
                                </>
                            )}
                        </TouchableOpacity>
                    </View>
                );
        }
    };

    return (
        <View style={styles.container}>
            <View style={styles.progressHeader}>
                <View style={styles.progressBarWrapper}>
                    {[1,2,3,4,5].map(s => <View key={s} style={[styles.progressSegment, s <= step && styles.progressSegmentActive]} />)}
                </View>
            </View>
            <ScrollView contentContainerStyle={styles.scrollContent}>
                {renderStep()}
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#050505',
    },
    progressHeader: {
        paddingTop: Platform.OS === 'ios' ? 60 : 40,
        paddingHorizontal: 32,
        marginBottom: 20,
    },
    progressBarWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    progressSegment: {
        height: 6,
        flex: 1,
        marginHorizontal: 3,
        borderRadius: 3,
        backgroundColor: '#1C1C1E',
    },
    progressSegmentActive: {
        backgroundColor: '#007AFF',
    },
    scrollContent: {
        flexGrow: 1,
        paddingHorizontal: 32,
        paddingBottom: 40,
    },
    stepContainer: {
        flex: 1,
        justifyContent: 'center',
        paddingTop: 40,
    },
    question: {
        color: '#FFF',
        fontSize: 34,
        fontWeight: '900',
        marginTop: 24,
    },
    subQuestion: {
        color: '#8E8E93',
        fontSize: 16,
        fontWeight: '600',
        marginTop: 8,
        marginBottom: 40,
    },
    optionsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 12,
    },
    optionCard: {
        backgroundColor: '#1C1C1E',
        width: '48%',
        paddingVertical: 32,
        borderRadius: 24,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#2C2C2E',
    },
    optionCardActive: {
        backgroundColor: '#007AFF',
        borderColor: '#007AFF',
    },
    optionsContainer: {
        gap: 12,
    },
    optionRow: {
        backgroundColor: '#1C1C1E',
        paddingVertical: 24,
        paddingHorizontal: 24,
        borderRadius: 24,
        borderWidth: 1,
        borderColor: '#2C2C2E',
    },
    optionRowActive: {
        backgroundColor: '#007AFF',
        borderColor: '#007AFF',
    },
    optionText: {
        color: '#FFF',
        fontSize: 18,
        fontWeight: '900',
    },
    numericInput: {
        backgroundColor: '#1C1C1E',
        color: '#FFF',
        fontSize: 48,
        fontWeight: '900',
        padding: 32,
        borderRadius: 32,
        textAlign: 'center',
        borderWidth: 1,
        borderColor: '#2C2C2E',
    },
    continueButton: {
        backgroundColor: '#1C1C1E',
        paddingVertical: 22,
        borderRadius: 24,
        marginTop: 48,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#2C2C2E',
    },
    continueText: {
        color: '#FFF',
        fontWeight: '900',
        fontSize: 18,
    },
    previewCard: {
        backgroundColor: '#1C1C1E',
        padding: 32,
        borderRadius: 32,
        borderWidth: 1,
        borderColor: '#2C2C2E',
        marginTop: 24,
    },
    previewTitle: {
        color: '#007AFF',
        fontSize: 12,
        fontWeight: '900',
        letterSpacing: 2,
        marginBottom: 16,
    },
    previewItem: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
    },
    previewDot: {
        color: '#007AFF',
        fontSize: 20,
        marginRight: 10,
    },
    previewText: {
        color: '#FFF',
        fontSize: 16,
        fontWeight: '700',
    },
    finalizeButton: {
        backgroundColor: '#007AFF',
        paddingVertical: 22,
        borderRadius: 24,
        marginTop: 48,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
    },
    finalizeText: {
        color: '#000',
        fontWeight: '900',
        fontSize: 18,
        marginRight: 10,
    },
});
