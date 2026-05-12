import React from 'react';
import { StyleSheet, View, ScrollView } from 'react-native';
import { useTheme } from '../hooks/useTheme';
import Skeleton from './Skeleton';

const CountryDetailSkeleton = () => {
  const colors = useTheme();

  return (
    <ScrollView showsVerticalScrollIndicator={false} style={{ flex: 1 }}>
      {/* Flag Skeleton */}
      <View style={styles.imageContainer}>
        <Skeleton width="100%" height={200} borderRadius={16} />
      </View>

      <View style={styles.content}>
        {/* Full Name Skeleton */}
        <Skeleton width="80%" height={30} borderRadius={8} style={{ marginBottom: 12 }} />

        {/* Badge Skeleton */}
        <Skeleton width={100} height={24} borderRadius={20} style={{ marginBottom: 24 }} />

        {/* Info Grid Skeleton */}
        <View style={styles.infoGrid}>
          {/* Row 1 */}
          <View style={styles.tileSkeleton}>
            <Skeleton width="100%" height={80} borderRadius={16} />
          </View>
          <View style={styles.tileSkeleton}>
            <Skeleton width="100%" height={80} borderRadius={16} />
          </View>

          {/* Row 2 */}
          <View style={styles.tileSkeleton}>
            <Skeleton width="100%" height={80} borderRadius={16} />
          </View>
          <View style={styles.tileSkeleton}>
             {/* Spacer agar sejajar jika data aslinya ganjil/genap */}
            <Skeleton width="100%" height={80} borderRadius={16} />
          </View>

          {/* Full Width Tiles */}
          <Skeleton width="100%" height={90} borderRadius={16} style={{ marginBottom: 12 }} />
          <Skeleton width="100%" height={90} borderRadius={16} style={{ marginBottom: 12 }} />
        </View>
      </View>
    </ScrollView>
  );
};

export default CountryDetailSkeleton;

const styles = StyleSheet.create({
  imageContainer: {
    width: '100%',
    padding: 20,
  },
  content: {
    paddingHorizontal: 20,
  },
  infoGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  tileSkeleton: {
    width: '48%',
    marginBottom: 12,
  },
});