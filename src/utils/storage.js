import AsyncStorage from '@react-native-async-storage/async-storage';

export const KEYS = {
    AUTH_LIST: '@auth_users',      // [{ email, password, userId }]
    CURRENT_SESSION: '@session',    // { userId }
    USER_DATA: 'user_',            // user_ID
    HABITS: 'habits_',             // habits_ID
    LOGS: 'logs_',                 // logs_ID
    JOURNAL: 'journal_',           // journal_ID
    WATER_LOG: 'water_',           // water_ID
};

// Internal helper for user-scoped keys
const getScopedKey = async (key) => {
    if (key === KEYS.AUTH_LIST || key === KEYS.CURRENT_SESSION) return key;
    const session = await AsyncStorage.getItem(KEYS.CURRENT_SESSION);
    if (!session) return null;
    const { userId } = JSON.parse(session);
    return `${key}${userId}`;
};

export const saveData = async (key, value) => {
    try {
        const fullKey = await getScopedKey(key);
        if (!fullKey) throw new Error('No active session for scoped data');
        await AsyncStorage.setItem(fullKey, JSON.stringify(value));
    } catch (e) {
        console.error('Save failed', e);
    }
};

export const getData = async (key) => {
    try {
        const fullKey = await getScopedKey(key);
        if (!fullKey) return null;
        const value = await AsyncStorage.getItem(fullKey);
        return value != null ? JSON.parse(value) : null;
    } catch (e) {
        console.error('Read failed', e);
    }
};

// Auth specific functions (bypass scoping)
export const getGlobalData = async (key) => {
    const value = await AsyncStorage.getItem(key);
    return value != null ? JSON.parse(value) : null;
};

export const saveGlobalData = async (key, value) => {
    await AsyncStorage.setItem(key, JSON.stringify(value));
};
