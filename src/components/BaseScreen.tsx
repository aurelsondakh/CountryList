import React from 'react';
import { StyleSheet, ViewStyle } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

//hooks
import { useTheme } from '../hooks/useTheme';

interface Props {
  children: React.ReactNode;
  style?: ViewStyle;
  edges?: Array<'top' | 'bottom' | 'left' | 'right'>;
}

const BaseScreen = ({ children, style, edges = ['top', 'right', 'left'] }: Props) => {
  const colors = useTheme();

  return (
    <SafeAreaView 
      style={[styles.container, { backgroundColor: colors.background }, style]} 
      edges={edges}
    >
      {children}
    </SafeAreaView>
  );
};

export default BaseScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});