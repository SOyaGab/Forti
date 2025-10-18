import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaView, StatusBar, Text } from 'react-native';

// Import screens
import DashboardScreen from './src/screens/DashboardScreen';
import ResourcesScreen from './src/screens/ResourcesScreen';
import BackupScreen from './src/screens/BackupScreen';
import IntegrityScreen from './src/screens/IntegrityScreen';
import AssistantScreen from './src/screens/AssistantScreen';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>
      <StatusBar barStyle="light-content" />
      <NavigationContainer>
        <Tab.Navigator
          screenOptions={{
            headerShown: false,
            tabBarActiveTintColor: '#1E3A8A',
            tabBarInactiveTintColor: '#6B7280',
            tabBarStyle: {
              height: 70,
              paddingBottom: 10,
              paddingTop: 10,
            },
          }}
        >
          <Tab.Screen 
            name="Dashboard" 
            component={DashboardScreen}
            options={{ 
              tabBarIcon: ({ color }) => <Text style={{ fontSize: 24 }}>🏠</Text>
            }}
          />
          <Tab.Screen 
            name="Resources" 
            component={ResourcesScreen}
            options={{ 
              tabBarIcon: ({ color }) => <Text style={{ fontSize: 24 }}>📊</Text>
            }}
          />
          <Tab.Screen 
            name="Backup" 
            component={BackupScreen}
            options={{ 
              tabBarIcon: ({ color }) => <Text style={{ fontSize: 24 }}>💾</Text>
            }}
          />
          <Tab.Screen 
            name="Integrity" 
            component={IntegrityScreen}
            options={{ 
              tabBarIcon: ({ color }) => <Text style={{ fontSize: 24 }}>🔒</Text>
            }}
          />
          <Tab.Screen 
            name="Assistant" 
            component={AssistantScreen}
            options={{ 
              tabBarIcon: ({ color }) => <Text style={{ fontSize: 24 }}>🤖</Text>
            }}
          />
        </Tab.Navigator>
      </NavigationContainer>
    </SafeAreaView>
  );
}