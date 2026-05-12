import React, { useEffect, useRef } from 'react';
import {
  Animated,
  Easing,
  StyleSheet,
  View,
  ViewStyle,
  DimensionValue,
} from 'react-native';

//hooks
import { useTheme } from '../hooks/useTheme';

type SkeletonProps = {
  width: DimensionValue;
  height: number;
  borderRadius?: number;
  style?: ViewStyle;
};

const Skeleton = ({
  width,
  height,
  borderRadius = 8,
  style,
}: SkeletonProps) => {
  const colors = useTheme();

  const shimmerTranslate = useRef(
    new Animated.Value(-1),
  ).current;

  useEffect(() => {
    Animated.loop(
      Animated.timing(shimmerTranslate, {
        toValue: 1,
        duration: 1600,
        easing: Easing.inOut(Easing.ease),
        useNativeDriver: true,
      }),
    ).start();
  }, []);

  const translateX = shimmerTranslate.interpolate({
    inputRange: [-1, 1],
    outputRange: [-250, 250],
  });

  return (
    <View
      style={[
        styles.container,
        {
          width,
          height,
          borderRadius,
          backgroundColor: colors.skeleton,
        },
        style,
      ]}
    >
      <Animated.View
        style={[
          styles.shimmerWrapper,
          {
            transform: [
              { translateX },
              { rotate: '12deg' },
            ],
          },
        ]}
      >
        <View
          style={[
            styles.shimmer,
            {
              backgroundColor:
                colors.skeletonHighlight,
            },
          ]}
        />
      </Animated.View>
    </View>
  );
};

export default Skeleton;

const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
  },

  shimmerWrapper: {
    position: 'absolute',
    width: '70%',
    height: '220%',
    top: '-60%',
  },

  shimmer: {
    flex: 1,
    opacity: 0.35,
    borderRadius: 999,
  },
});