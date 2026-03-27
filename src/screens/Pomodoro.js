import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Platform, Alert, Modal } from 'react-native';
import { Timer, Play, Pause, RotateCcw, X, Clock } from 'lucide-react-native';

export default function Pomodoro() {
    const [baseMinutes, setBaseMinutes] = useState(25);
    const [seconds, setSeconds] = useState(25 * 60);
    const [isActive, setIsActive] = useState(false);
    const [modalVisible, setModalVisible] = useState(false);

    useEffect(() => {
        let interval = null;
        if (isActive && seconds > 0) {
            interval = setInterval(() => {
                setSeconds(sec => sec - 1);
            }, 1000);
        } else if (seconds === 0) {
            setIsActive(false);
            Alert.alert("Time's up!", "Take a break.");
        } else {
            clearInterval(interval);
        }
        return () => clearInterval(interval);
    }, [isActive, seconds]);

    const formatTime = (sec) => {
        const mins = Math.floor(sec / 60);
        const s = sec % 60;
        return `${mins}:${s < 10 ? '0' : ''}${s}`;
    };

    const handleSetDuration = (mins) => {
        setBaseMinutes(mins);
        setSeconds(mins * 60);
        setIsActive(false);
        setModalVisible(false);
    };

    return (
        <View style={styles.container}>
            <TouchableOpacity 
                style={styles.timerCircle} 
                onPress={() => setModalVisible(true)}
                activeOpacity={0.9}
            >
                <Timer color="#007AFF" size={48} />
                <Text style={styles.timeText}>{formatTime(seconds)}</Text>
                <View style={styles.labelRow}>
                    <Text style={styles.label}>{baseMinutes} MIN FOCUS</Text>
                </View>
            </TouchableOpacity>
            
            <View style={styles.controlsRow}>
                <TouchableOpacity 
                    style={[styles.mainButton, isActive ? styles.buttonActive : styles.buttonInactive]}
                    onPress={() => setIsActive(!isActive)}
                    activeOpacity={0.8}
                >
                    {isActive ? <Pause color="#FFF" size={32} /> : <Play color="#FFF" size={32} />}
                </TouchableOpacity>
                
                <TouchableOpacity 
                    style={styles.resetButton}
                    onPress={() => { setIsActive(false); setSeconds(baseMinutes * 60); }}
                    activeOpacity={0.8}
                >
                    <RotateCcw color="#8E8E93" size={28} />
                </TouchableOpacity>
            </View>

            <Modal visible={modalVisible} transparent animationType="slide">
                <View style={styles.modalOverlay}>
                    <View style={styles.modalCard}>
                        <View style={styles.modalHeader}>
                            <Text style={styles.modalTitle}>Set Duration</Text>
                            <TouchableOpacity onPress={() => setModalVisible(false)}>
                                <X color="#FFF" size={24} />
                            </TouchableOpacity>
                        </View>
                        
                        <View style={styles.optionsGrid}>
                            {[10, 15, 25, 45, 60, 90].map(mins => (
                                <TouchableOpacity 
                                    key={mins} 
                                    style={[styles.optionItem, baseMinutes === mins && styles.optionItemActive]}
                                    onPress={() => handleSetDuration(mins)}
                                >
                                    <Clock color={baseMinutes === mins ? "#FFF" : "#8E8E93"} size={20} />
                                    <Text style={[styles.optionText, baseMinutes === mins && styles.optionTextActive]}>{mins} min</Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                    </View>
                </View>
            </Modal>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#050505',
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 24,
    },
    timerCircle: {
        width: 280,
        height: 280,
        borderRadius: 140,
        backgroundColor: '#1C1C1E',
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 8,
        borderColor: '#2C2C2E',
    },
    timeText: {
        color: '#FFF',
        fontSize: 64,
        fontWeight: '900',
        marginTop: 12,
        fontVariant: ['tabular-nums'],
    },
    labelRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 8,
        backgroundColor: '#2C2C2E',
        paddingHorizontal: 12,
        paddingVertical: 4,
        borderRadius: 12,
    },
    label: {
        color: '#007AFF',
        fontSize: 10,
        fontWeight: '900',
        letterSpacing: 2,
    },
    controlsRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 64,
    },
    mainButton: {
        width: 88,
        height: 88,
        borderRadius: 44,
        alignItems: 'center',
        justifyContent: 'center',
        marginHorizontal: 24,
        shadowColor: '#007AFF',
        shadowOffset: { width: 0, height: 10 },
        shadowRadius: 20,
    },
    buttonActive: {
        backgroundColor: '#1C1C1E',
        borderWidth: 1,
        borderColor: '#2C2C2E',
        shadowOpacity: 0,
    },
    buttonInactive: {
        backgroundColor: '#007AFF',
        shadowOpacity: 0.3,
    },
    resetButton: {
        width: 64,
        height: 64,
        borderRadius: 32,
        backgroundColor: '#1C1C1E',
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: '#2C2C2E',
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.85)',
        justifyContent: 'flex-end',
    },
    modalCard: {
        backgroundColor: '#1C1C1E',
        borderTopLeftRadius: 32,
        borderTopRightRadius: 32,
        padding: 32,
        paddingBottom: Platform.OS === 'ios' ? 60 : 40,
    },
    modalHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 32,
    },
    modalTitle: {
        color: '#FFF',
        fontSize: 24,
        fontWeight: '900',
    },
    optionsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        gap: 12,
    },
    optionItem: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#050505',
        width: '48%',
        padding: 20,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: '#2C2C2E',
    },
    optionItemActive: {
        backgroundColor: '#007AFF',
        borderColor: '#007AFF',
    },
    optionText: {
        color: '#8E8E93',
        fontSize: 16,
        fontWeight: 'bold',
        marginLeft: 12,
    },
    optionTextActive: {
        color: '#FFF',
    },
});
