import React from 'react';
import { Tabs } from 'expo-router';
import { FontAwesome } from '@expo/vector-icons';
import { useColorScheme } from 'react-native';

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      screenOptions={{
        // Tab select korle blue color hobe, na korle grey
        tabBarActiveTintColor: '#2196f3', 
        tabBarInactiveTintColor: '#999',
        headerShown: false, 
        tabBarStyle: {
          paddingBottom: 8,
          height: 65,
          backgroundColor: '#fff',
          borderTopWidth: 1,
          borderTopColor: '#eee',
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '500',
        }
      }}>
      
      {/* 1. Home Dashboard Tab */}
      <Tabs.Screen
        name="index"
        options={{
          title: 'Dashboard',
          tabBarIcon: ({ color }) => <FontAwesome size={24} name="dashboard" color={color} />,
        }}
      />

      {/* 2. Loan History / Explore Tab */}
      <Tabs.Screen
        name="explore"
        options={{
          title: 'History',
          tabBarIcon: ({ color }) => <FontAwesome size={24} name="history" color={color} />,
        }}
      />

      {/* 3. Profile Tab (Tumi chaila eita add korte paro) */}
      {/* <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ color }) => <FontAwesome size={24} name="user" color={color} />,
        }}
      /> 
      */}
    </Tabs>
  );
}