import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native';
import React from 'react';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import Ionicons from 'react-native-vector-icons/Ionicons';

import { FontSize, FontWeight } from '../constant/font';

//hooks
import { useTheme } from '../hooks/useTheme';

//store
import { useCountryStore } from '../store/countryStrore';

type CountryCardProps = {
  data: any;
};

const CountryCard = ({ data }: CountryCardProps) => {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const colors = useTheme();
  const { toggleFavorite, isFavorite } = useCountryStore();
  const favorite = isFavorite(data.cca3);

  return (
    <TouchableOpacity
      onPress={() =>
        navigation.navigate('CountryDetail', {
          countryCode: data.cca3,
          countryName: data.name.common,
        })
      }
      style={[
        styles.card,
        {
          backgroundColor: colors.card,
          borderColor: colors.border,
        },
      ]}
    >
      <Image
        source={{
          uri: data.flags.png,
        }}
        style={styles.flag}
        resizeMode="cover"
      />

      <View style={styles.content}>
        <Text
          numberOfLines={1}
          style={[
            styles.countryName,
            {
              color: colors.text,
            },
          ]}
        >
          {data.name.common}
        </Text>

        <View
          style={[
            styles.badge,
            {
              backgroundColor: colors.badgeBackground,
            },
          ]}
        >
          <Text
            style={[
              styles.badgeText,
              {
                color: colors.badgeText,
              },
            ]}
          >
            {data.region}
          </Text>
        </View>

        <Text
          style={[
            styles.capital,
            {
              color: colors.inactive,
            },
          ]}
        >
          Capital:{' '}
          <Text
            style={[
              styles.capitalValue,
              {
                color: colors.text,
              },
            ]}
          >
            {data.capital?.[0] ?? '-'}
          </Text>
        </Text>
      </View>
      <TouchableOpacity
        onPress={() => toggleFavorite(data)}
        style={styles.starButton}
      >
        <Ionicons
          name={favorite ? 'star' : 'star-outline'}
          size={22}
          color={favorite ? '#FFD700' : colors.inactive}
        />
      </TouchableOpacity>
    </TouchableOpacity>
  );
};

export default CountryCard;

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 20,
    borderWidth: 1,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    marginHorizontal: 16,
    marginBottom: 10,
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 3,
  },

  flag: {
    width: 64,
    height: 44,
    borderRadius: 12,
    marginRight: 14,
  },

  content: {
    flex: 1,
  },

  countryName: {
    fontSize: FontSize.medium,
    fontWeight: FontWeight.bold,
    marginBottom: 5,
  },

  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    marginBottom: 5,
  },

  badgeText: {
    fontSize: FontSize.small,
    fontWeight: FontWeight.semiBold,
  },

  capital: {
    fontSize: FontSize.small,
  },

  capitalValue: {
    fontWeight: FontWeight.semiBold,
  },
  starButton: {
    padding: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
