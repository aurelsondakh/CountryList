// src/hooks/useTheme.ts
import { useColorScheme } from 'react-native';
import { theme } from '../constant/colors';

export const useTheme = () => {
  const isDarkMode = useColorScheme() === 'dark';
  return isDarkMode ? theme.dark : theme.light;
};