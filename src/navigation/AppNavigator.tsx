import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Screens
import IntroScreen from '../screens/IntroScreen';
import EdenScreen from '../screens/EdenScreen';

export type RootStackParamList = {
  Intro: undefined;
  Eden: undefined;
  // Future sections (all start with E)
  Expulsion: undefined;
  // ... 7 more E sections
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Intro"
        screenOptions={{
          headerShown: false, // Full-screen, no distracting UI chrome
          animation: 'fade',
          gestureEnabled: false, // We handle our own transitions
        }}
      >
        <Stack.Screen name="Intro" component={IntroScreen} />
        <Stack.Screen name="Eden" component={EdenScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
