import React from 'react';
import {
  StyleSheet,
  View,
} from 'react-native';

import Skeleton from './Skeleton';

//hooks
import { useTheme } from '../hooks/useTheme';

const CountryCardSkeleton = () => {
  const colors = useTheme();

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: colors.card,
          borderColor: colors.border,
        },
      ]}
    >
      <Skeleton
        width={64}
        height={44}
        borderRadius={12}
        style={styles.flag}
      />

      <View style={styles.content}>
        <Skeleton
          width="60%"
          height={18}
          style={styles.name}
        />

        <Skeleton
          width={80}
          height={24}
          borderRadius={999}
          style={styles.badge}
        />

        <Skeleton
          width="40%"
          height={14}
        />
      </View>
    </View>
  );
};

export default CountryCardSkeleton;

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 20,
    borderWidth: 1,
    marginHorizontal: 16,
    marginBottom: 10,
  },

  flag: {
    marginRight: 14,
  },

  content: {
    flex: 1,
  },

  name: {
    marginBottom: 8,
  },

  badge: {
    marginBottom: 8,
  },
});