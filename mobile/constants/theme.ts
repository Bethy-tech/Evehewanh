import { Platform } from 'react-native';
import type { FontScaleMode, LanguageCode } from '@/types';

/**
 * SheCanReach Design System
 * Primary: Deep Purple (#38234D)
 * Secondary: Lavender (#EEE8F5 / #8D6BB0)
 * Background: Warm Cream (#FAF8F5) & White (#FFFFFF)
 * Accent: Soft Coral (#E67E73)
 */
export const Palette = {
  // Brand Core — White & Light Green
  plum: '#1E5E42', // Deep forest green primary
  plumDark: '#14422E',
  plumLight: '#2E7D5B',
  lavender: '#4FA37B', // Soft medium green
  lavenderSoft: '#EBF7F0', // Light green surface
  lavenderMuted: '#D6EFE0',
  lavenderBorder: '#CBE6D6',

  // Backgrounds & Surfaces
  cream: '#FFFFFF', // Primary white background
  creamWarm: '#F6FBF8', // Subtle light green tint
  white: '#FFFFFF',
  surfaceTint: '#F2F9F5',

  // Accents
  coral: '#3B9B6E', // Light-green accent
  coralSoft: '#E6F5ED',
  coralDark: '#267350',

  // Semantic & Trust
  sage: '#1E6B4B',
  sageSoft: '#E6F4ED',
  amber: '#9A6012',
  amberSoft: '#FDF4E6',
  danger: '#B4333B',
  dangerSoft: '#FCEAEB',

  // Neutrals & Ink
  ink: '#15221B',
  inkSecondary: '#475950',
  inkMuted: '#6D7F75',
  border: '#E1ECE5',
  shadow: '#143827',

  // Neutral Weather Quick-Exit Screen Palette (ZERO brand cues)
  weatherSkyTop: '#E9F2FA',
  weatherSkyCard: '#FFFFFF',
  weatherBlue: '#2A6BB3',
  weatherBlueSoft: '#DCEBF9',
  weatherInk: '#1A2633',
  weatherMuted: '#5D6E82',
  weatherBorder: '#DAE4EE',
} as const;

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
} as const;

export const Radii = {
  sm: 10,
  md: 14,
  lg: 18,
  xl: 24,
  pill: 999,
} as const;

export const Shadows = {
  card: Platform.select({
    ios: {
      shadowColor: Palette.shadow,
      shadowOffset: { width: 0, height: 6 },
      shadowOpacity: 0.06,
      shadowRadius: 16,
    },
    android: {
      elevation: 3,
    },
    default: {
      boxShadow: '0px 6px 18px rgba(39, 21, 56, 0.06)',
    },
  }),
  elevated: Platform.select({
    ios: {
      shadowColor: Palette.shadow,
      shadowOffset: { width: 0, height: 10 },
      shadowOpacity: 0.1,
      shadowRadius: 24,
    },
    android: {
      elevation: 6,
    },
    default: {
      boxShadow: '0px 10px 26px rgba(39, 21, 56, 0.10)',
    },
  }),
} as const;

export function getFontFamily(language: LanguageCode, weight: 'regular' | 'medium' | 'semibold' | 'bold' = 'regular') {
  if (language === 'am') {
    switch (weight) {
      case 'bold':
      case 'semibold':
        return 'NotoSansEthiopic_700Bold';
      case 'medium':
        return 'NotoSansEthiopic_500Medium';
      default:
        return 'NotoSansEthiopic_400Regular';
    }
  }
  switch (weight) {
    case 'bold':
      return 'PlusJakartaSans_700Bold';
    case 'semibold':
      return 'PlusJakartaSans_600SemiBold';
    case 'medium':
      return 'PlusJakartaSans_500Medium';
    default:
      return 'PlusJakartaSans_400Regular';
  }
}

/**
 * Ethiopic Fidel glyphs require slightly taller line heights on Android/iOS
 * so diacritic strokes are never vertically clipped.
 */
export function getScaledTextStyle(
  baseSize: number,
  language: LanguageCode,
  fontScale: FontScaleMode,
  weight: 'regular' | 'medium' | 'semibold' | 'bold' = 'regular'
) {
  const scaleFactor = fontScale === 'large' ? 1.16 : 1;
  const fontSize = Math.round(baseSize * scaleFactor);
  const lineMultiplier = language === 'am' ? 1.52 : 1.38;
  return {
    fontSize,
    lineHeight: Math.round(fontSize * lineMultiplier),
    fontFamily: getFontFamily(language, weight),
    ...(Platform.OS === 'android' ? { includeFontPadding: true } : {}),
  };
}
