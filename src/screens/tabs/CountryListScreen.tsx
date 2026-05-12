import {
  StyleSheet,
  View,
  FlatList,
  RefreshControl,
  Text,
  TouchableOpacity,
  useColorScheme,
} from 'react-native';
import React, { useState, useEffect } from 'react';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import { RootStackParamList } from '../../navigation/types';

// Components
import BaseScreen from '../../components/BaseScreen';
import CountryCard from '../../components/CountryCard';
import CountryCardSkeleton from '../../components/CountryCardSkeleton';
import SearchBar from '../../components/SearchBar';

// Theme
import { palette } from '../../constant/colors';

//hooks
import { useTheme } from '../../hooks/useTheme';

// Store
import { useCountryStore } from '../../store/countryStrore';
import { FontSize, FontWeight } from '../../constant/font';

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'MainTabs'>;

const CountryListScreen = () => {
  const navigation = useNavigation<NavigationProp>();
  const { visibleCountries, loading, fetchCountries, loadMore, error } =
    useCountryStore();
  const isDarkMode = useColorScheme() === 'dark';
  const colors = useTheme();

  const [search, setSearch] = useState('');

  const handleRefresh = async () => {
    await fetchCountries();
  };

  useEffect(() => {
    fetchCountries();
  }, []);

  if (loading) {
    return (
      <BaseScreen>
        <SearchBar
          value={search}
          onChangeText={setSearch}
          asButton={true}
          onPress={() => navigation.navigate('CountrySearch')}
        />

        <View style={styles.itemContainer}>
          {Array.from({ length: 8 }).map((_, index) => (
            <CountryCardSkeleton key={index} />
          ))}
        </View>
      </BaseScreen>
    );
  }

  if (error) {
    return (
      <BaseScreen>
        <View
          style={[
            styles.centerContainer,
            { backgroundColor: colors.background },
          ]}
        >
          <Text style={[styles.errorText, { color: colors.error }]}>
            {error}
          </Text>

          <TouchableOpacity
            style={[styles.retryButton, { backgroundColor: colors.primary }]}
            onPress={() => fetchCountries()}
          >
            <Text style={{ color: isDarkMode ? palette.black : palette.white }}>
              Try Again
            </Text>
          </TouchableOpacity>
        </View>
      </BaseScreen>
    );
  }
  return (
    <BaseScreen>
      <SearchBar
        value={search}
        onChangeText={setSearch}
        asButton={true}
        onPress={() => navigation.navigate('CountrySearch')}
      />

      <View style={styles.itemContainer}>
        <FlatList
          data={visibleCountries}
          keyExtractor={item => item.name.common}
          onEndReached={loadMore}
          onEndReachedThreshold={0.5}
          refreshControl={
            <RefreshControl refreshing={loading} onRefresh={handleRefresh} />
          }
          renderItem={({ item }) => <CountryCard data={item} />}
          contentContainerStyle={styles.contentContainer}
        />
      </View>
    </BaseScreen>
  );
};

export default CountryListScreen;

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
    paddingHorizontal: 20,
  },
  errorText: {
    fontSize: FontSize.large,
    textAlign: 'center',
    marginBottom: 16,
  },
  retryButton: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  retryText: {
    fontWeight: FontWeight.semiBold,
  },
});
