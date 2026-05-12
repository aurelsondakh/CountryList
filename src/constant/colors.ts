export const palette = {
  blue: '#0056A4',

  white: '#FFFFFF',
  black: '#000000',

  darkGray: '#1C1C1E',
  lightGray: '#F2F2F7',

  gray100: '#F3F4F6',
  gray300: '#D1D5DB',
  gray400: '#8E8E93',
  gray500: '#6B7280',
  gray800: '#2C2C2E',

  sky100: '#E0F2FE',
  sky300: '#93C5FD',
  sky700: '#0369A1',

  navy700: '#1E3A5F',
};

export const theme = {
  light: {
    background: palette.white,
    text: palette.black,

    primary: palette.blue,

    card: '#F8F9FA',

    border: palette.gray300,
    inactive: palette.gray500,

    badgeBackground: palette.sky100,
    badgeText: palette.sky700,
    skeleton: '#E5E7EB',
    skeletonHighlight: '#FFFFFF',
    error: '#FF3B30',
  },

  dark: {
    background: palette.black,
    text: palette.white,

    primary: palette.white,

    card: palette.darkGray,

    border: palette.gray800,
    inactive: palette.gray400,

    badgeBackground: palette.navy700,
    badgeText: palette.sky300,
    skeleton: '#2A2A2D',
    skeletonHighlight: '#3A3A3F',
    error: '#FF453A',
  },
};
