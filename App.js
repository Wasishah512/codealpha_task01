import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';

import HomeScreen from './screens/HomeScreen';
import QuizScreen from './screens/QuizScreen';
import StatsScreen from './screens/StatsScreen';
import EditScreen from './screens/EditScreen';
import AddCardScreen from './screens/AddCardScreen';
import { FlashcardProvider } from './context/FlashcardContext';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: {
          backgroundColor: '#fff',
          borderTopColor: '#F3F0FF',
          borderTopWidth: 0.5,
          paddingTop: 8,
          paddingBottom: 4,
          height: 64,
        },
        tabBarActiveTintColor: '#7C3AED',
        tabBarInactiveTintColor: '#A78BFA',
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '700',
          marginBottom: 4,
        },
        tabBarIcon: ({ color, size, focused }) => {
          const icons = {
            Cards: focused ? 'albums' : 'albums-outline',
            Stats: focused ? 'bar-chart' : 'bar-chart-outline',
            Edit: focused ? 'create' : 'create-outline',
            Settings: focused ? 'settings' : 'settings-outline',
          };
          return <Ionicons name={icons[route.name]} size={22} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Cards" component={HomeScreen} />
      <Tab.Screen name="Stats" component={StatsScreen} />
      <Tab.Screen name="Edit" component={EditScreen} />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <FlashcardProvider>
      <NavigationContainer>
        <StatusBar style="light" />
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="Main" component={TabNavigator} />
          <Stack.Screen name="Quiz" component={QuizScreen} />
          <Stack.Screen name="AddCard" component={AddCardScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </FlashcardProvider>
  );
}
