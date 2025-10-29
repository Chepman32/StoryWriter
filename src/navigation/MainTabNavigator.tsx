/**
 * Main Tab Navigator
 */

import React from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {useTheme} from '../theme';
import {MainTabParamList} from './types';

// Screens
import LibraryScreen from '../screens/LibraryScreen';
import StatisticsScreen from '../screens/StatisticsScreen';

// Custom tab bar icons (placeholder for now)
import {View, Text} from 'react-native';

const Tab = createBottomTabNavigator<MainTabParamList>();

const TabIcon: React.FC<{name: string; color: string; focused: boolean}> = ({
  name,
  color,
  focused,
}) => {
  return (
    <View style={{alignItems: 'center', justifyContent: 'center'}}>
      <Text style={{color, fontSize: 24}}>{focused ? '●' : '○'}</Text>
      <Text style={{color, fontSize: 10}}>{name}</Text>
    </View>
  );
};

const MainTabNavigator: React.FC = () => {
  const theme = useTheme();

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: theme.colors.surface,
          borderTopColor: theme.colors.border,
          borderTopWidth: 1,
          height: 88,
          paddingBottom: 24,
          paddingTop: 8,
        },
        tabBarActiveTintColor: theme.colors.primary,
        tabBarInactiveTintColor: theme.colors.textTertiary,
        tabBarLabelStyle: {
          fontFamily: theme.typography.footnote.fontFamily,
          fontSize: theme.typography.footnote.fontSize,
          fontWeight: '600',
        },
      }}>
      <Tab.Screen
        name="Library"
        component={LibraryScreen}
        options={{
          tabBarIcon: ({color, focused}) => (
            <TabIcon name="Library" color={color} focused={focused} />
          ),
        }}
      />
      <Tab.Screen
        name="Statistics"
        component={StatisticsScreen}
        options={{
          tabBarIcon: ({color, focused}) => (
            <TabIcon name="Stats" color={color} focused={focused} />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

export default MainTabNavigator;
