import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React from 'react';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';

//hooks
import { useTheme } from '../hooks/useTheme';

type HeaderProps = {
  title: string;
  includeFiler?: boolean;
};

const Header = ({ title, includeFiler = false }: HeaderProps) => {
  const navigation = useNavigation();
  const colors = useTheme();

  return (
    <View style={[styles.container, { borderBottomColor: colors.border }]}>
      <TouchableOpacity style={styles.backButtonContainer} onPress={() => navigation.goBack()}>
        <Ionicons name="chevron-back" size={18} color={colors.inactive} />
      </TouchableOpacity>
      <Text style={[styles.titleText, { color: colors.text }]}>{title}</Text>
      {includeFiler && (
        <TouchableOpacity>
          <Ionicons name="filter-outline" size={18} color={colors.inactive} />
        </TouchableOpacity>
      )}
    </View>
  );
};

export default Header;

const styles = StyleSheet.create({
  container: {
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
  },
  backButtonContainer: {
    marginRight: 16,
  },
  titleText: {
    flex: 1,
    marginRight: 16,
  },
});
