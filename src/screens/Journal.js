import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, FlatList, StyleSheet, Platform } from 'react-native';
import { getData, saveData, KEYS } from '../utils/storage';
import { Calendar, Plus } from 'lucide-react-native';

export default function Journal() {
    const [entries, setEntries] = useState([]);
    const [content, setContent] = useState('');

    const fetchEntries = async () => {
        const saved = await getData(KEYS.JOURNAL);
        if (saved) setEntries(saved);
    };

    const handleSave = async () => {
        if (!content) return;
        const newEntry = {
            id: Date.now().toString(),
            content,
            createdAt: new Date().toISOString()
        };
        const updated = [newEntry, ...entries];
        setEntries(updated);
        setContent('');
        await saveData(KEYS.JOURNAL, updated);
    };

    useEffect(() => {
        fetchEntries();
    }, []);

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Daily Journal</Text>
            
            <View style={styles.inputCard}>
                <TextInput 
                    style={styles.input} 
                    placeholder="Reflect on your day..." 
                    placeholderTextColor="#444" 
                    multiline 
                    value={content} 
                    onChangeText={setContent} 
                />
                <TouchableOpacity style={styles.saveButton} onPress={handleSave} activeOpacity={0.8}>
                    <Text style={styles.saveButtonText}>Save Entry</Text>
                </TouchableOpacity>
            </View>

            <Text style={styles.sectionTitle}>PAST REFLECTIONS</Text>
            <FlatList 
                data={entries}
                keyExtractor={item => item.id}
                contentContainerStyle={styles.listContent}
                renderItem={({ item }) => (
                    <View style={styles.entryCard}>
                        <View style={styles.entryHeader}>
                            <Calendar color="#007AFF" size={14} />
                            <Text style={styles.entryDate}>{new Date(item.createdAt).toLocaleDateString()}</Text>
                        </View>
                        <Text style={styles.entryContent}>{item.content}</Text>
                    </View>
                )}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#050505',
        paddingHorizontal: 24,
        paddingTop: Platform.OS === 'ios' ? 60 : 40,
    },
    title: {
        color: '#FFF',
        fontSize: 34,
        fontWeight: '900',
        marginBottom: 32,
    },
    inputCard: {
        backgroundColor: '#1C1C1E',
        padding: 20,
        borderRadius: 24,
        marginBottom: 32,
        borderWidth: 1,
        borderColor: '#2C2C2E',
    },
    input: {
        color: '#FFF',
        fontSize: 17,
        height: 120,
        textAlignVertical: 'top',
    },
    saveButton: {
        backgroundColor: '#007AFF',
        paddingVertical: 14,
        borderRadius: 16,
        alignItems: 'center',
        marginTop: 16,
    },
    saveButtonText: {
        color: '#FFF',
        fontWeight: 'bold',
        fontSize: 16,
    },
    sectionTitle: {
        color: '#8E8E93',
        fontSize: 13,
        fontWeight: '900',
        letterSpacing: 2,
        marginBottom: 16,
        marginLeft: 4,
    },
    listContent: {
        paddingBottom: 40,
    },
    entryCard: {
        backgroundColor: '#1C1C1E',
        padding: 20,
        borderRadius: 24,
        marginBottom: 16,
        borderWidth: 1,
        borderColor: '#2C2C2E',
    },
    entryHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 10,
    },
    entryDate: {
        color: '#007AFF',
        fontSize: 12,
        fontWeight: '700',
        marginLeft: 6,
    },
    entryContent: {
        color: '#E5E5EA',
        fontSize: 16,
        lineHeight: 24,
    },
});
