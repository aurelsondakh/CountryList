import {
  StyleSheet,
  Text,
  View,
  Image,
  ScrollView,
  TouchableOpacity,
  useColorScheme
} from 'react-native';
import React, { useEffect } from 'react';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/types';
import Ionicons from 'react-native-vector-icons/Ionicons';

// Components
import BaseScreen from '../../components/BaseScreen';
import Header from '../../components/Header';
import CountryDetailSkeleton from '../../components/CountryDetailSkeleton';

// Store
import { useCountryStore } from '../../store/countryStrore';

// Hooks
import { useTheme } from '../../hooks/useTheme';

// Theme
import { palette } from '../../constant/colors';

type Props = NativeStackScreenProps<RootStackParamList, 'CountryDetail'>;

const CountryDetail = ({ route, navigation }: Props) => {
  const { countryCode, countryName } = route.params;
  const colors = useTheme();
  const isDarkMode = useColorScheme() === 'dark';

  const {
    fetchDetail,
    selectedCountry,
    detailLoading,
    clearDetail,
    toggleFavorite,
    isFavorite,
  } = useCountryStore();

  const favorite = selectedCountry ? isFavorite(selectedCountry.cca3) : false;

  useEffect(() => {
    fetchDetail(countryCode);
    return () => clearDetail();
  }, [countryCode, fetchDetail, clearDetail]);

  const getLanguages = (langs: any) =>
    langs ? Object.values(langs).join(', ') : '-';
  const getCurrencies = (curr: any) =>
    curr
      ? Object.values(curr)
          .map((c: any) => `${c.name} (${c.symbol})`)
          .join(', ')
      : '-';

  return (
    <BaseScreen>
      <Header title={countryName} />

      {detailLoading ? (
        <CountryDetailSkeleton />
      ) : selectedCountry ? (
        <ScrollView showsVerticalScrollIndicator={false}>
          <View style={styles.imageContainer}>
            <Image
              source={{ uri: selectedCountry.flags?.png }}
              style={styles.flagStyle}
              resizeMode="cover"
            />
          </View>

          <View style={styles.content}>
            <Text style={[styles.fullName, { color: colors.text }]}>
              {selectedCountry.name?.official}
            </Text>

            <View
              style={[
                styles.badge,
                { backgroundColor: colors.badgeBackground },
              ]}
            >
              <Text style={[styles.badgeText, { color: colors.badgeText }]}>
                {selectedCountry.region}
              </Text>
            </View>

            <View style={styles.infoGrid}>
              <InfoTile
                label="Capital"
                value={selectedCountry.capital?.[0]}
                colors={colors}
              />
              <InfoTile
                label="Population"
                value={selectedCountry.population?.toLocaleString()}
                colors={colors}
              />
              <InfoTile
                label="Area"
                value={`${selectedCountry.area?.toLocaleString()} km²`}
                colors={colors}
              />
              <InfoTile
                label="Languages"
                value={getLanguages(selectedCountry.languages)}
                colors={colors}
                fullWidth
              />
              <InfoTile
                label="Currencies"
                value={getCurrencies(selectedCountry.currencies)}
                colors={colors}
                fullWidth
              />
            </View>
            <TouchableOpacity
              onPress={() => toggleFavorite(selectedCountry)}
              style={[
                styles.favButton,
                {
                  backgroundColor: favorite ? colors.card : colors.primary,
                  borderColor: favorite ? colors.error : colors.primary,
                  borderWidth: 1,
                },
              ]}
            >
              <Ionicons
                name={favorite ? 'star' : 'star-outline'}
                size={20}
                color={favorite ? '#FFD700' : isDarkMode ? palette.black : palette.white}
                style={{ marginRight: 10 }}
              />
              <Text
                style={[
                  styles.favButtonText,
                  { color: isDarkMode ? favorite ? palette.white : palette.black : favorite ? palette.black : palette.white },
                ]}
              >
                {favorite ? 'Remove from Favorites' : 'Add to Favorites'}
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      ) : null}
    </BaseScreen>
  );
};

const InfoTile = ({ label, value, colors, fullWidth }: any) => (
  <View
    style={[
      styles.tile,
      {
        backgroundColor: colors.card,
        borderColor: colors.border,
        width: fullWidth ? '100%' : '48%',
      },
    ]}
  >
    <Text style={[styles.label, { color: colors.inactive }]}>{label}</Text>
    <Text style={[styles.value, { color: colors.text }]} numberOfLines={2}>
      {value || '-'}
    </Text>
  </View>
);

export default CountryDetail;

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  imageContainer: {
    width: '100%',
    height: 240,
    padding: 20,
  },
  flagStyle: {
    width: '100%',
    height: '100%',
    borderRadius: 16,
  },
  content: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  fullName: {
    fontSize: 24,
    fontWeight: '800',
    marginBottom: 8,
  },
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    marginBottom: 24,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  infoGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 12,
  },
  tile: {
    padding: 16,
    borderRadius: 16,
    marginBottom: 4,
    borderWidth: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  label: {
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 4,
    textTransform: 'uppercase',
  },
  value: {
    fontSize: 16,
    fontWeight: '700',
  },
  favButton: {
    marginTop: 10,
    flexDirection: 'row',
    height: 56,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 4,
  },
  favButtonText: {
    fontSize: 16,
    fontWeight: '700',
  },
});
