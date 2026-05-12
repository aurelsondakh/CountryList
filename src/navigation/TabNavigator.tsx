import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Ionicons from 'react-native-vector-icons/Ionicons';


// Screen
import Placeholder from '../screens/Placeholder';
import CountryListScreen from '../screens/tabs/CountryListScreen';
import CountryFavListScreen from '../screens/tabs/CountryFavListScreen';

//hooks
import { useTheme } from '../hooks/useTheme';
import { FontSize, FontWeight } from '../constant/font';

const Tab = createBottomTabNavigator();

export const TabNavigator = () => {
  const colors = useTheme()

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,

        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.inactive,

        tabBarStyle: {
          height: 70,
          paddingBottom: 6,
          backgroundColor: colors.card,
          borderTopColor: colors.border,
        },

        tabBarLabelStyle: {
          fontSize: FontSize.small,
          fontWeight: FontWeight.semiBold,
        },

        tabBarIcon: ({ color, size, focused }) => {
          let iconName: string = 'help-circle-outline';

          if (route.name === 'Country') {
            iconName = focused ? 'flag' : 'flag-outline';
          } else {
            iconName = focused ? 'heart' : 'heart-outline';
          }

          return <Ionicons name={iconName} size={24} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Country" component={CountryListScreen} />

      <Tab.Screen
        name="Favorites"
        component={CountryFavListScreen}
      />
    </Tab.Navigator>
  );
};
