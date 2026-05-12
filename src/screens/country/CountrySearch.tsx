import {
  StyleSheet,
  Text,
  View,
  FlatList,
  ScrollView,
  TouchableOpacity,
  useColorScheme,
} from 'react-native';
import React, { useState, useEffect } from 'react';

// Components
import Header from '../../components/Header';
import BaseScreen from '../../components/BaseScreen';
import SearchBar from '../../components/SearchBar';
import CountryCard from '../../components/CountryCard';

// Store & Theme
import { useCountryStore } from '../../store/countryStrore';
import { useTheme } from '../../hooks/useTheme';
import { palette } from '../../constant/colors';

const REGIONS = ['All', 'Africa', 'Americas', 'Asia', 'Europe', 'Oceania'];

const CountrySearch = () => {
  const colors = useTheme();
  const { countries } = useCountryStore();
  const isDarkMode = useColorScheme() === 'dark';

  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('All');
  const [filteredResults, setFilteredResults] = useState<any[]>([]);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(search);
    }, 500);

    return () => clearTimeout(handler);
  }, [search]);

  useEffect(() => {
    let result = countries;
    if (selectedRegion !== 'All') {
      result = result.filter(c => c.region === selectedRegion);
    }

    if (debouncedSearch) {
      result = result.filter(c =>
        c.name.common.toLowerCase().includes(debouncedSearch.toLowerCase()),
      );
    }

    setFilteredResults(result);
  }, [debouncedSearch, selectedRegion, countries]);

  return (
    <BaseScreen>
      <Header title={'Search Country'} />

      <SearchBar value={search} onChangeText={setSearch} asButton={false} />

      <View style={styles.regionWrapper}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.regionContainer}
        >
          {REGIONS.map(region => (
            <TouchableOpacity
              key={region}
              onPress={() => setSelectedRegion(region)}
              style={[
                styles.regionTab,
                {
                  backgroundColor:
                    selectedRegion === region ? colors.primary : colors.card,
                  borderColor: colors.border,
                },
              ]}
            >
              <Text
                style={[
                  styles.regionText,
                  {
                    color:
                      selectedRegion === region
                        ? isDarkMode
                          ? palette.black
                          : palette.white
                        : colors.text,
                  },
                ]}
              >
                {region}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <View style={styles.listContainer}>
        {filteredResults.length === 0 ? (
          <View style={styles.centerContainer}>
            <Text style={[styles.emptyText, { color: colors.inactive }]}>
              {search
                ? `No countries found for "${search}"`
                : 'Try searching for a country name'}
            </Text>
          </View>
        ) : (
          <FlatList
            data={filteredResults}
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

export default CountrySearch;

const styles = StyleSheet.create({
  regionWrapper: {
    marginTop: 15,
    marginBottom: 5,
  },
  regionContainer: {
    paddingHorizontal: 16,
    gap: 8,
  },
  regionTab: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 12,
    borderWidth: 1,
  },
  regionText: {
    fontSize: 13,
    fontWeight: '600',
  },
  listContainer: {
    flex: 1,
    marginTop: 10,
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
    fontSize: 16,
    textAlign: 'center',
  },
});
