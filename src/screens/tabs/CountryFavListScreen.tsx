import {
  StyleSheet,
  View,
  FlatList,
  Text,
  TouchableOpacity,
  useColorScheme,
} from 'react-native';
import React from 'react';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/types';

// Components
import BaseScreen from '../../components/BaseScreen';
import CountryCard from '../../components/CountryCard';

// Store
import { useCountryStore } from '../../store/countryStrore';

// Hooks
import { useTheme } from '../../hooks/useTheme';

//constant
import { palette } from '../../constant/colors';
import { FontSize, FontWeight } from '../../constant/font';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

const CountryFavListScreen = () => {
  const navigation = useNavigation<NavigationProp>();
  const colors = useTheme();
  const isDarkMode = useColorScheme() === 'dark';

  const { favorites } = useCountryStore();

  return (
    <BaseScreen>
      <View style={styles.itemContainer}>
        {favorites.length === 0 ? (
          <View style={styles.centerContainer}>
            <Text style={[styles.emptyText, { color: colors.inactive }]}>
              You haven't added any favorites yet.
            </Text>
            <TouchableOpacity
              style={[
                styles.exploreButton,
                { backgroundColor: colors.primary },
              ]}
              onPress={() => navigation.navigate('Country')}
            >
              <Text
                style={[
                  styles.exploreText,
                  { color: isDarkMode ? palette.black : palette.white },
                ]}
              >
                Explore Countries
              </Text>
            </TouchableOpacity>
          </View>
        ) : (
          <FlatList
            data={favorites}
            keyExtractor={item => item.cca3}
            renderItem={({ item }) => <CountryCard data={item} />}
            contentContainerStyle={styles.contentContainer}
            showsVerticalScrollIndicator={false}
          />
        )}
      </View>
    </BaseScreen>
  );
};

export default CountryFavListScreen;

const styles = StyleSheet.create({
  itemContainer: {
    flex: 1,
    marginTop: 16,
  },
  contentContainer: {
    paddingBottom: 24,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  emptyText: {
    fontSize: FontSize.large,
    textAlign: 'center',
    marginBottom: 20,
    lineHeight: 24,
  },
  exploreButton: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 12,
  },
  exploreText: {
    fontWeight: FontWeight.bold,
    fontSize: FontSize.medium,
  },
});
