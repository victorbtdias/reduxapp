import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import SecondScreen from '../screens/Second';
import ThirdScreen from '../screens/Third';
import HomeScreen from '../screens/Home';

export type AppStackParamList = {
  HomeScreen: undefined;
  SecondScreen: undefined;
  ThirdScreen: undefined;
};

const Stack = createStackNavigator<AppStackParamList>();

export default function Routes() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        cardStyle: { backgroundColor: '#FFF', flex: 1 },
      }}
    >
      <Stack.Screen name="HomeScreen" component={HomeScreen} />
      <Stack.Screen name="SecondScreen" component={SecondScreen} />
      <Stack.Screen name="ThirdScreen" component={ThirdScreen} />
    </Stack.Navigator>
  );
}
