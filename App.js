import React, { useEffect, useState } from 'react';
import { NavigationContainer, DarkTheme } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, ActivityIndicator, StatusBar, StyleSheet, Platform } from 'react-native';
import { getData, KEYS } from './src/utils/storage';
import { BarChart2, BookOpen, Clock, Flame, Layout, LucideTimer, Moon, Smartphone, Target, Timer, Trophy, User, Zap, LayoutDashboard, Timer as TimerIcon } from 'lucide-react-native';

import Dashboard from './src/screens/Dashboard';
import Onboarding from './src/screens/Onboarding';
import Analytics from './src/screens/Analytics';
import Journal from './src/screens/Journal';
import Pomodoro from './src/screens/Pomodoro';
import Profile from './src/screens/Profile';
import Auth from './src/screens/Auth';
import Tools from './src/screens/Tools';
import CalorieTracker from './src/screens/CalorieTracker';
import Meditation from './src/screens/Meditation';
import BookSummaries from './src/screens/BookSummaries';
import Blocker from './src/screens/Blocker';
import WaterTracker from './src/screens/WaterTracker';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

const CustomTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    background: '#050505',
    card: '#050505',
    text: '#FFFFFF',
    border: '#1C1C1E',
  },
};

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: {
          backgroundColor: '#050505',
          borderTopWidth: 1,
          borderTopColor: '#1C1C1E',
          height: Platform.OS === 'ios' ? 88 : 64,
          paddingBottom: Platform.OS === 'ios' ? 32 : 12,
        },
        tabBarActiveTintColor: '#007AFF',
        tabBarInactiveTintColor: '#444',
        tabBarLabelStyle: { fontSize: 10, fontWeight: 'bold' },
        tabBarIcon: ({ color, size }) => {
          if (route.name === 'Today') return <LayoutDashboard color={color} size={size} />;
          if (route.name === 'Journal') return <BookOpen color={color} size={size} />;
          if (route.name === 'Timer') return <TimerIcon color={color} size={size} />;
        },
      })}
    >
      <Tab.Screen name="Today" component={Dashboard} />
      <Tab.Screen name="Stats" component={Analytics} options={{ tabBarIcon: ({ color }) => <BarChart2 color={color} size={24} /> }} />
      <Tab.Screen name="Journal" component={Journal} />
      <Tab.Screen name="Timer" component={Pomodoro} />
    </Tab.Navigator>
  );
}

export default function App() {
  const [loading, setLoading] = useState(true);
  const [initialRoute, setInitialRoute] = useState('Auth');

  useEffect(() => {
    const checkUser = async () => {
      const session = await getData(KEYS.CURRENT_SESSION);
      if (session) {
          const user = await getData(KEYS.USER_DATA);
          if (user) setInitialRoute('Main');
          else setInitialRoute('Onboarding');
      } else {
          setInitialRoute('Auth');
      }
      setLoading(false);
    };
    checkUser();
  }, []);

  if (loading) {
    return (
      <View style={{ flex: 1, backgroundColor: '#050505', justifyContent: 'center' }}>
        <StatusBar barStyle="light-content" backgroundColor="#050505" />
        <ActivityIndicator color="#007AFF" size="large" />
      </View>
    );
  }

  return (
    <NavigationContainer theme={CustomTheme}>
      <StatusBar barStyle="light-content" backgroundColor="#050505" />
      <Stack.Navigator initialRouteName={initialRoute} screenOptions={{ headerShown: false, animationEnabled: true }}>
        <Stack.Screen name="Auth" component={Auth} />
        <Stack.Screen name="Onboarding" component={Onboarding} />
        <Stack.Screen name="Main" component={MainTabs} />
        <Stack.Screen name="Profile" component={Profile} />
        <Stack.Screen name="Tools" component={Tools} />
        <Stack.Screen name="Pomodoro" component={Pomodoro} />
        <Stack.Screen name="CalorieTracker" component={CalorieTracker} />
        <Stack.Screen name="Meditation" component={Meditation} />
        <Stack.Screen name="BookSummaries" component={BookSummaries} />
        <Stack.Screen name="Blocker" component={Blocker} />
        <Stack.Screen name="WaterTracker" component={WaterTracker} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
