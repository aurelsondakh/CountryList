import React from 'react';
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

import Ionicons from 'react-native-vector-icons/Ionicons';

import { FontSize } from '../constant/font';

//hooks
import { useTheme } from '../hooks/useTheme';

type SearchBarProps = {
  value?: string;
  onChangeText?: (text: string) => void;

  placeholder?: string;

  asButton?: boolean;
  onPress?: () => void;
};

const SearchBar = ({
  value = '',
  onChangeText,

  placeholder = 'Search country...',

  asButton = false,
  onPress,
}: SearchBarProps) => {

  const colors = useTheme();

  const Container = asButton ? TouchableOpacity : View;

  return (
    <Container
      {...(asButton && {
        onPress,
        activeOpacity: 0.8,
      })}
      style={[
        styles.container,
        {
          backgroundColor: colors.card,
          borderColor: colors.border,
        },
      ]}
    >
      <Ionicons
        name="search"
        size={20}
        color={colors.inactive}
        style={styles.icon}
      />

      {asButton ? (
        <Text
          style={[
            styles.placeholderText,
            {
              color: colors.inactive,
            },
          ]}
        >
          {placeholder}
        </Text>
      ) : (
        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={colors.inactive}
          style={[
            styles.input,
            {
              color: colors.text,
            },
          ]}
        />
      )}
    </Container>
  );
};

export default SearchBar;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 54,
    borderWidth: 1,
    borderRadius: 18,
    paddingHorizontal: 14,
    marginHorizontal: 16,
    marginTop: 10,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },

  icon: {
    marginRight: 10,
  },

  input: {
    flex: 1,
    fontSize: FontSize.medium,
    paddingVertical: 0,
  },

  placeholderText: {
    flex: 1,
    fontSize: FontSize.medium,
  },
});
