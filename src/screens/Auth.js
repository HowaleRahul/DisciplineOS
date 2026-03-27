import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ActivityIndicator, KeyboardAvoidingView, Platform, Alert } from 'react-native';
import { saveGlobalData, getGlobalData, KEYS } from '../utils/storage';
import { Lock, Mail, ArrowRight, UserPlus, LogIn } from 'lucide-react-native';

export default function Auth({ navigation }) {
    const [isLogin, setIsLogin] = useState(true);
    const [loading, setLoading] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleAuth = async () => {
        if (!email || !password) return Alert.alert("Error", "Please fill all fields");
        setLoading(true);
        
        try {
            const users = await getGlobalData(KEYS.AUTH_LIST) || [];
            
            if (isLogin) {
                const user = users.find(u => u.email === email && u.password === password);
                if (user) {
                    await saveGlobalData(KEYS.CURRENT_SESSION, { userId: user.userId });
                    navigation.replace('Main');
                } else {
                    Alert.alert("Error", "Invalid credentials");
                }
            } else {
                if (users.find(u => u.email === email)) {
                    return Alert.alert("Error", "User already exists");
                }
                const newUser = { email, password, userId: Date.now().toString() };
                await saveGlobalData(KEYS.AUTH_LIST, [...users, newUser]);
                await saveGlobalData(KEYS.CURRENT_SESSION, { userId: newUser.userId });
                navigation.replace('Onboarding');
            }
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.container}>
            <View style={styles.content}>
                <View style={styles.header}>
                    <View style={styles.logoContainer}>
                        <Lock color="#007AFF" size={40} />
                    </View>
                    <Text style={styles.title}>{isLogin ? 'SECURE LOGIN' : 'CREATE IDENTITY'}</Text>
                    <Text style={styles.subtitle}>ACCESS DISCIPLINEOS TERMINAL</Text>
                </View>

                <View style={styles.form}>
                    <View style={styles.inputWrapper}>
                        <Mail color="#444" size={20} />
                        <TextInput 
                            style={styles.input} 
                            placeholder="Email Address" 
                            placeholderTextColor="#444"
                            value={email}
                            onChangeText={setEmail}
                            autoCapitalize="none"
                        />
                    </View>

                    <View style={styles.inputWrapper}>
                        <Lock color="#444" size={20} />
                        <TextInput 
                            style={styles.input} 
                            placeholder="Access Password" 
                            placeholderTextColor="#444"
                            secureTextEntry
                            value={password}
                            onChangeText={setPassword}
                        />
                    </View>

                    <TouchableOpacity style={styles.authButton} onPress={handleAuth} disabled={loading}>
                        {loading ? <ActivityIndicator color="#FFF" /> : (
                            <>
                                <Text style={styles.authButtonText}>{isLogin ? 'INITIALIZE' : 'CONSTRUCT'}</Text>
                                <ArrowRight color="#FFF" size={20} />
                            </>
                        )}
                    </TouchableOpacity>
                </View>

                <TouchableOpacity style={styles.toggleButton} onPress={() => setIsLogin(!isLogin)}>
                    <Text style={styles.toggleText}>
                        {isLogin ? "DON'T HAVE AN IDENTITY? " : "ALREADY REGISTERED? "}
                        <Text style={styles.toggleHighlight}>{isLogin ? 'CREATE ONE' : 'LOGIN'}</Text>
                    </Text>
                </TouchableOpacity>
            </View>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#050505',
    },
    content: {
        flex: 1,
        justifyContent: 'center',
        paddingHorizontal: 32,
    },
    header: {
        alignItems: 'center',
        marginBottom: 48,
    },
    logoContainer: {
        width: 80,
        height: 80,
        borderRadius: 24,
        backgroundColor: '#1C1C1E',
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: '#2C2C2E',
        marginBottom: 24,
    },
    title: {
        color: '#FFF',
        fontSize: 28,
        fontWeight: '900',
        textAlign: 'center',
    },
    subtitle: {
        color: '#007AFF',
        fontSize: 12,
        fontWeight: '900',
        letterSpacing: 2,
        marginTop: 8,
    },
    form: {
        gap: 16,
    },
    inputWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#1C1C1E',
        borderRadius: 20,
        paddingHorizontal: 20,
        height: 70,
        borderWidth: 1,
        borderColor: '#2C2C2E',
    },
    input: {
        flex: 1,
        color: '#FFF',
        fontSize: 16,
        marginLeft: 12,
        fontWeight: '600',
    },
    authButton: {
        backgroundColor: '#007AFF',
        height: 70,
        borderRadius: 24,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 16,
        shadowColor: '#007AFF',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.3,
        shadowRadius: 20,
    },
    authButtonText: {
        color: '#FFF',
        fontSize: 18,
        fontWeight: '900',
        marginRight: 10,
    },
    toggleButton: {
        marginTop: 32,
        alignItems: 'center',
    },
    toggleText: {
        color: '#8E8E93',
        fontSize: 12,
        fontWeight: '900',
        letterSpacing: 1,
    },
    toggleHighlight: {
        color: '#007AFF',
    },
});
