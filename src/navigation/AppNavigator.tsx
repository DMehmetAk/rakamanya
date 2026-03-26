import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList } from './types';
import { BottomTabNavigator } from './BottomTabNavigator';
import { CountAndTapScreen } from '../screens/games/CountAndTapScreen';
import { DoubleTroubleScreen } from '../screens/games/DoubleTroubleScreen';
import { EasyMathScreen } from '../screens/games/EasyMathScreen';
import { MissingNumberScreen } from '../screens/games/MissingNumberScreen';
import { ClosestNumberScreen } from '../screens/games/ClosestNumberScreen';
import { NumberMatchScreen } from '../screens/games/NumberMatchScreen';
import { ChallengeScreen } from '../screens/games/ChallengeScreen';
import { LevelCompleteScreen } from '../screens/LevelCompleteScreen';
import { LevelMapScreen } from '../screens/LevelMapScreen';
import { SettingsScreen } from '../screens/SettingsScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

export const AppNavigator: React.FC = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
      }}
    >
      <Stack.Screen name="MainTabs" component={BottomTabNavigator} />
      <Stack.Screen name="LevelMap" component={LevelMapScreen} />
      <Stack.Screen name="CountAndTap" component={CountAndTapScreen} />
      <Stack.Screen name="DoubleTrouble" component={DoubleTroubleScreen} />
      <Stack.Screen name="EasyMath" component={EasyMathScreen} />
      <Stack.Screen name="MissingNumber" component={MissingNumberScreen} />
      <Stack.Screen name="ClosestNumber" component={ClosestNumberScreen} />
      <Stack.Screen name="NumberMatch" component={NumberMatchScreen} />
      <Stack.Screen name="Challenge" component={ChallengeScreen} />
      <Stack.Screen
        name="LevelComplete"
        component={LevelCompleteScreen}
        options={{ animation: 'fade' }}
      />
      <Stack.Screen name="Settings" component={SettingsScreen} />
    </Stack.Navigator>
  );
};
