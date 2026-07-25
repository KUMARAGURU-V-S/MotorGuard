import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import DashboardScreen from '../screens/Dashboard';
import AnalyticsScreen from '../screens/Analytics';
import TestMotorScreen from '../screens/TestMotor';
import DocsScreen from '../screens/Docs';
import { theme } from '../theme';

const Tab = createBottomTabNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{
          headerShown: false,
          tabBarStyle: {
            backgroundColor: theme.colors.surface,
            borderTopColor: theme.colors.border,
            elevation: 10,
            shadowOpacity: 0.25,
            shadowRadius: 5,
          },
          tabBarItemStyle: {
            paddingVertical: 5,
          },
          tabBarActiveTintColor: theme.colors.primary,
          tabBarInactiveTintColor: theme.colors.textSecondary,
        }}
      >
        <Tab.Screen 
          name="Dashboard" 
          component={DashboardScreen} 
          options={{ tabBarLabel: 'Dashboard' }} 
        />
        <Tab.Screen 
          name="Analytics" 
          component={AnalyticsScreen} 
          options={{ tabBarLabel: 'Analytics' }} 
        />
        <Tab.Screen 
          name="Test" 
          component={TestMotorScreen} 
          options={{ tabBarLabel: 'Test Motor' }} 
        />
        <Tab.Screen 
          name="Docs" 
          component={DocsScreen} 
          options={{ tabBarLabel: 'Docs' }} 
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
