import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, Platform, Dimensions } from 'react-native';
import { ChevronLeft, MonitorOff, Shield, Smartphone, Zap } from 'lucide-react-native';

export default function Blocker({ navigation }) {
    const [isBlocking, setIsBlocking] = useState(false);
    const [seconds, setSeconds] = useState(0);

    useEffect(() => {
        let interval;
        if (isBlocking) {
            interval = setInterval(() => setSeconds(s => s + 1), 1000);
        } else {
            setSeconds(0);
        }
        return () => clearInterval(interval);
    }, [isBlocking]);

    const formatTime = (s) => {
        const mins = Math.floor(s / 60);
        const secs = s % 60;
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <ChevronLeft color="#FFF" size={28} />
                </TouchableOpacity>
                <Text style={styles.title}>SCREEN TERMINATOR</Text>
                <View style={{ width: 28 }} />
            </View>

            <View style={styles.content}>
                <View style={[styles.mainIcon, isBlocking && styles.activeIcon]}>
                    {isBlocking ? (
                        <Shield color="#FF2D55" size={60} fill="#FF2D5520" />
                    ) : (
                        <Smartphone color="#FFF" size={60} />
                    )}
                </View>

                <Text style={styles.statusTitle}>{isBlocking ? 'SHIELD ACTIVE' : 'SHIELD OFFLINE'}</Text>
                <Text style={styles.statusSub}>
                    {isBlocking ? "All dopamine sources redirected. Focus maintained." : "Ready to neutralize digital distractions."}
                </Text>

                {isBlocking && (
                    <View style={styles.timerBox}>
                        <Text style={styles.timerText}>{formatTime(seconds)}</Text>
                        <Text style={styles.timerLabel}>CLEAN FOCUS TIME</Text>
                    </View>
                )}

                <TouchableOpacity 
                    style={[styles.toggleBtn, isBlocking && styles.toggleBtnActive]} 
                    onPress={() => setIsBlocking(!isBlocking)}
                >
                    <Text style={[styles.toggleText, isBlocking && styles.toggleTextActive]}>
                        {isBlocking ? 'DISENGAGE' : 'ENGAGE SHIELD'}
                    </Text>
                    <Zap color={isBlocking ? '#FFF' : '#000'} size={20} fill={isBlocking ? '#FFF' : '#000'} />
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#050505' },
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 24, paddingTop: Platform.OS === 'ios' ? 0 : 40 },
    title: { color: '#FFF', fontSize: 13, fontWeight: '900', letterSpacing: 2 },
    content: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 32 },
    mainIcon: { width: 140, height: 140, borderRadius: 70, backgroundColor: '#1C1C1E', alignItems: 'center', justifyContent: 'center', marginBottom: 40, borderWidth: 1, borderColor: '#2C2C2E' },
    activeIcon: { borderColor: '#FF2D5540', backgroundColor: '#FF2D5510' },
    statusTitle: { color: '#FFF', fontSize: 28, fontWeight: '900', marginBottom: 8 },
    statusSub: { color: '#8E8E93', fontSize: 16, fontWeight: '600', textAlign: 'center', marginBottom: 60, lineHeight: 24 },
    timerBox: { alignItems: 'center', marginBottom: 40 },
    timerText: { color: '#FFF', fontSize: 64, fontWeight: '900' },
    timerLabel: { color: '#FF2D55', fontSize: 10, fontWeight: '900', letterSpacing: 2 },
    toggleBtn: { backgroundColor: '#FFF', paddingHorizontal: 40, paddingVertical: 24, borderRadius: 40, flexDirection: 'row', alignItems: 'center', gap: 12 },
    toggleBtnActive: { backgroundColor: '#FF2D55' },
    toggleText: { color: '#000', fontSize: 18, fontWeight: '900' },
    toggleTextActive: { color: '#FFF' }
});
