import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, ScrollView, SafeAreaView, Platform } from 'react-native';
import { Apple, Plus, ChevronLeft, Flame, TrendingUp } from 'lucide-react-native';

export default function CalorieTracker({ navigation }) {
    const [calories, setCalories] = useState('0');
    const [meals, setMeals] = useState([]);
    const [input, setInput] = useState('');

    const addMeal = () => {
        if (!input) return;
        setMeals([{ id: Date.now(), val: parseInt(input) }, ...meals]);
        setCalories(c => (parseInt(c) + parseInt(input)).toString());
        setInput('');
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <ChevronLeft color="#FFF" size={28} />
                </TouchableOpacity>
                <Text style={styles.title}>CALORIE ENGINE</Text>
                <View style={{ width: 28 }} />
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent}>
                <View style={styles.mainCircle}>
                    <Apple color="#FF9500" size={40} />
                    <Text style={styles.calVal}>{calories}</Text>
                    <Text style={styles.calLabel}>KCAL TODAY</Text>
                </View>

                <View style={styles.inputSection}>
                    <TextInput 
                        style={styles.input} 
                        placeholder="Add KCAL" 
                        placeholderTextColor="#444"
                        keyboardType="numeric"
                        value={input}
                        onChangeText={setInput}
                    />
                    <TouchableOpacity style={styles.addBtn} onPress={addMeal}>
                        <Plus color="#000" size={24} />
                    </TouchableOpacity>
                </View>

                <Text style={styles.sectionTitle}>LOGS</Text>
                {meals.map(m => (
                    <View key={m.id} style={styles.mealRow}>
                        <Flame color="#FF9500" size={20} />
                        <Text style={styles.mealVal}>+{m.val} KCAL</Text>
                        <Text style={styles.mealTime}>Recently</Text>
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
    scrollContent: { padding: 24, alignItems: 'center' },
    mainCircle: { width: 200, height: 200, borderRadius: 100, backgroundColor: '#1C1C1E', alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: '#FF950030', marginBottom: 40 },
    calVal: { color: '#FFF', fontSize: 48, fontWeight: '900', marginTop: 10 },
    calLabel: { color: '#FF9500', fontSize: 10, fontWeight: '900', letterSpacing: 1 },
    inputSection: { flexDirection: 'row', width: '100%', gap: 12, marginBottom: 40 },
    input: { flex: 1, backgroundColor: '#1C1C1E', borderRadius: 20, padding: 20, color: '#FFF', fontSize: 18, fontWeight: 'bold' },
    addBtn: { width: 70, height: 70, borderRadius: 20, backgroundColor: '#FF9500', alignItems: 'center', justifyContent: 'center' },
    sectionTitle: { alignSelf: 'flex-start', color: '#444', fontSize: 11, fontWeight: '900', letterSpacing: 1.5, marginBottom: 16 },
    mealRow: { width: '100%', backgroundColor: '#1C1C1E', padding: 20, borderRadius: 24, flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
    mealVal: { color: '#FFF', fontSize: 16, fontWeight: 'bold', marginLeft: 16, flex: 1 },
    mealTime: { color: '#444', fontSize: 12, fontWeight: 'bold' }
});
