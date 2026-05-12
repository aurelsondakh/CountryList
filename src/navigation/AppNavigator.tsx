import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { TabNavigator } from './TabNavigator';
import Placeholder from '../screens/Placeholder';
import CountrySearch from '../screens/country/CountrySearch';
import CountryDetail from '../screens/country/CountryDetail';
import { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen
          name="MainTabs"
          component={TabNavigator}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="CountrySearch"
          component={CountrySearch}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="CountryDetail"
          component={CountryDetail}
          options={{ headerShown: false }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
