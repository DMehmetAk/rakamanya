import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { MaterialIcons } from '@expo/vector-icons';
import { BottomTabParamList } from './types';
import { HomeScreen } from '../screens/HomeScreen';
import { AwardsScreen } from '../screens/AwardsScreen';
import { HelpScreen } from '../screens/HelpScreen';
import { Colors } from '../theme';

const Tab = createBottomTabNavigator<BottomTabParamList>();

export const BottomTabNavigator: React.FC = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          height: 80,
          backgroundColor: Colors.surface,
          borderTopLeftRadius: 32,
          borderTopRightRadius: 32,
          borderTopWidth: 3,
          borderTopColor: Colors.surfaceContainerLow,
          position: 'absolute',
          elevation: 8,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: -6 },
          shadowOpacity: 0.05,
          shadowRadius: 0,
          paddingBottom: 8,
          paddingTop: 8,
        },
        tabBarActiveTintColor: Colors.white,
        tabBarInactiveTintColor: Colors.onSurface,
        tabBarLabelStyle: {
          fontFamily: 'PlusJakartaSans-Bold',
          fontSize: 12,
          fontWeight: '700',
        },
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarLabel: 'Oyna',
          tabBarIcon: ({ focused, color, size }) => (
            <View
              style={
                focused
                  ? {
                      backgroundColor: Colors.gameSkyBlue,
                      borderRadius: 24,
                      paddingHorizontal: 20,
                      paddingVertical: 6,
                      elevation: 4,
                      shadowColor: Colors.shadowBlue,
                      shadowOffset: { width: 0, height: 4 },
                      shadowOpacity: 1,
                      shadowRadius: 0,
                    }
                  : undefined
              }
            >
              <MaterialIcons
                name="videogame-asset"
                size={28}
                color={focused ? Colors.white : Colors.onSurface}
              />
            </View>
          ),
        }}
      />
      <Tab.Screen
        name="Awards"
        component={AwardsScreen}
        options={{
          tabBarLabel: 'Ödüller',
          tabBarIcon: ({ focused, color, size }) => (
            <MaterialIcons
              name="military-tech"
              size={28}
              color={focused ? Colors.gameSkyBlue : Colors.onSurface}
            />
          ),
        }}
      />
      <Tab.Screen
        name="Help"
        component={HelpScreen}
        options={{
          tabBarLabel: 'Yardım',
          tabBarIcon: ({ focused, color, size }) => (
            <MaterialIcons
              name="help-center"
              size={28}
              color={focused ? Colors.gameSkyBlue : Colors.onSurface}
            />
          ),
        }}
      />
    </Tab.Navigator>
  );
};
