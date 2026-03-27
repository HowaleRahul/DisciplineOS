import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, SafeAreaView, Platform, Animated } from 'react-native';
import { ChevronLeft, Droplets, Plus, RotateCcw } from 'lucide-react-native';
import { getData, saveData, KEYS } from '../utils/storage';

export default function WaterTracker({ navigation }) {
    const [ml, setMl] = useState(0);
    const fillAnim = useRef(new Animated.Value(0)).current;
    
    const goal = 2000; // 2L

    useEffect(() => {
        const loadWater = async () => {
            const today = new Date().toDateString();
            const waterData = await getData(KEYS.WATER_LOG) || {};
            if (waterData[today]) setMl(waterData[today]);
        };
        loadWater();
    }, []);

    useEffect(() => {
        Animated.timing(fillAnim, {
            toValue: Math.min(ml / goal, 1),
            duration: 500,
            useNativeDriver: false
        }).start();

        const syncWater = async () => {
            const today = new Date().toDateString();
            const waterData = await getData(KEYS.WATER_LOG) || {};
            waterData[today] = ml;
            await saveData(KEYS.WATER_LOG, waterData);
        };
        syncWater();
    }, [ml]);

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <ChevronLeft color="#FFF" size={28} />
                </TouchableOpacity>
                <Text style={styles.title}>HYDRATION ENGINE</Text>
                <TouchableOpacity onPress={() => setMl(0)}>
                    <RotateCcw color="#444" size={20} />
                </TouchableOpacity>
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent}>
                <View style={styles.bottleContainer}>
                    <View style={styles.bottleOutline}>
                        <Animated.View style={[styles.bottleFill, { height: fillAnim.interpolate({ inputRange: [0, 1], outputRange: ['0%', '100%'] }) }]} />
                        <Droplets color="#FFF" size={40} style={styles.waterIcon} />
                    </View>
                    <Text style={styles.mlText}>{ml} <Text style={styles.mlSub}>/ {goal} ML</Text></Text>
                </View>

                <View style={styles.controls}>
                    {[250, 500, 750].map(amount => (
                        <TouchableOpacity key={amount} style={styles.addBtn} onPress={() => setMl(m => m + amount)}>
                            <Plus color="#007AFF" size={20} />
                            <Text style={styles.addBtnText}>{amount}ml</Text>
                        </TouchableOpacity>
                    ))}
                </View>

                <View style={styles.statsCard}>
                    <Text style={styles.statTitle}>HYDRATION STATUS</Text>
                    <Text style={styles.statStatus}>{ml >= goal ? 'OPTIMIZED' : 'INSUFFICIENT'}</Text>
                    <Text style={styles.statTip}>Water is the primary fuel for cognitive focus.</Text>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#050505' },
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 24, paddingTop: Platform.OS === 'ios' ? 0 : 40 },
    title: { color: '#FFF', fontSize: 13, fontWeight: '900', letterSpacing: 2 },
    scrollContent: { padding: 32, alignItems: 'center' },
    bottleContainer: { alignItems: 'center', marginBottom: 60 },
    bottleOutline: { width: 140, height: 240, borderRadius: 30, borderWidth: 3, borderColor: '#1C1C1E', overflow: 'hidden', justifyContent: 'flex-end', backgroundColor: '#0A0A0A' },
    bottleFill: { width: '100%', backgroundColor: '#007AFF' },
    waterIcon: { position: 'absolute', top: '50%', left: '50%', transform: [{ translateX: -20 }, { translateY: -20 }], opacity: 0.3 },
    mlText: { color: '#FFF', fontSize: 42, fontWeight: '900', marginTop: 32 },
    mlSub: { color: '#444', fontSize: 18 },
    controls: { flexDirection: 'row', gap: 12, marginBottom: 40 },
    addBtn: { backgroundColor: '#1C1C1E', paddingHorizontal: 20, paddingVertical: 16, borderRadius: 20, flexDirection: 'row', alignItems: 'center', gap: 8, borderWidth: 1, borderColor: '#2C2C2E' },
    addBtnText: { color: '#FFF', fontWeight: 'bold' },
    statsCard: { backgroundColor: '#1C1C1E', padding: 32, borderRadius: 32, width: '100%', borderWidth: 1, borderColor: '#007AFF20' },
    statTitle: { color: '#007AFF', fontSize: 11, fontWeight: '900', letterSpacing: 2, marginBottom: 8 },
    statStatus: { color: '#FFF', fontSize: 24, fontWeight: '900', marginBottom: 12 },
    statTip: { color: '#8E8E93', fontSize: 14, fontWeight: '600', lineHeight: 20 }
});
