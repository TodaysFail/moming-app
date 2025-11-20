import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';

import LoginScreen from '@/features/Auth/screens/LoginScreen';
import RecordScreen from '@/features/MomentRecord/screens/RecordScreen';
import DrawScreen from '@/features/MomentDraw/screens/DrawScreen';
import ArchiveScreen from '@/features/MomentArchive/screens/ArchiveScreen';
import { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

const RootNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Record" component={RecordScreen} />
        <Stack.Screen name="Draw" component={DrawScreen} />
        <Stack.Screen name="Archive" component={ArchiveScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default RootNavigator;