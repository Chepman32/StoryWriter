/**
 * Typography System - SF Pro Text/Display with Dynamic Type scaling
 * iOS Human Interface Guidelines compliant
 */

import {Platform, TextStyle} from 'react-native';

const fontFamily = Platform.select({
  ios: 'SF Pro Text',
  android: 'Roboto',
  default: 'System',
});

const fontFamilyDisplay = Platform.select({
  ios: 'SF Pro Display',
  android: 'Roboto',
  default: 'System',
});

export const typography = {
  // Large titles
  largeTitle: {
    fontFamily: fontFamilyDisplay,
    fontSize: 34,
    lineHeight: 41,
    fontWeight: '700' as TextStyle['fontWeight'],
    letterSpacing: 0.374,
  },

  // Titles
  title1: {
    fontFamily: fontFamilyDisplay,
    fontSize: 28,
    lineHeight: 34,
    fontWeight: '700' as TextStyle['fontWeight'],
    letterSpacing: 0.364,
  },
  title2: {
    fontFamily: fontFamilyDisplay,
    fontSize: 22,
    lineHeight: 28,
    fontWeight: '700' as TextStyle['fontWeight'],
    letterSpacing: 0.352,
  },
  title3: {
    fontFamily: fontFamilyDisplay,
    fontSize: 20,
    lineHeight: 25,
    fontWeight: '600' as TextStyle['fontWeight'],
    letterSpacing: 0.38,
  },

  // Headlines
  headline: {
    fontFamily,
    fontSize: 17,
    lineHeight: 22,
    fontWeight: '600' as TextStyle['fontWeight'],
    letterSpacing: -0.408,
  },

  // Body
  body: {
    fontFamily,
    fontSize: 17,
    lineHeight: 22,
    fontWeight: '400' as TextStyle['fontWeight'],
    letterSpacing: -0.408,
  },
  bodyEmphasized: {
    fontFamily,
    fontSize: 17,
    lineHeight: 22,
    fontWeight: '600' as TextStyle['fontWeight'],
    letterSpacing: -0.408,
  },

  // Callout
  callout: {
    fontFamily,
    fontSize: 16,
    lineHeight: 21,
    fontWeight: '400' as TextStyle['fontWeight'],
    letterSpacing: -0.32,
  },

  // Subheadline
  subheadline: {
    fontFamily,
    fontSize: 15,
    lineHeight: 20,
    fontWeight: '400' as TextStyle['fontWeight'],
    letterSpacing: -0.24,
  },

  // Footnote
  footnote: {
    fontFamily,
    fontSize: 13,
    lineHeight: 18,
    fontWeight: '400' as TextStyle['fontWeight'],
    letterSpacing: -0.08,
  },

  // Caption
  caption1: {
    fontFamily,
    fontSize: 12,
    lineHeight: 16,
    fontWeight: '400' as TextStyle['fontWeight'],
    letterSpacing: 0,
  },
  caption2: {
    fontFamily,
    fontSize: 11,
    lineHeight: 13,
    fontWeight: '400' as TextStyle['fontWeight'],
    letterSpacing: 0.06,
  },

  // Monospace (for code/editing)
  monospace: {
    fontFamily: Platform.select({
      ios: 'Menlo',
      android: 'monospace',
      default: 'monospace',
    }),
    fontSize: 15,
    lineHeight: 22,
    fontWeight: '400' as TextStyle['fontWeight'],
  },
} as const;

export type TypographyKey = keyof typeof typography;

// Dynamic Type scaling factors
export const dynamicTypeScaleFactors = {
  xSmall: 0.82,
  small: 0.94,
  medium: 1.0, // Default
  large: 1.12,
  xLarge: 1.23,
  xxLarge: 1.35,
  xxxLarge: 1.47,
} as const;

export type DynamicTypeSize = keyof typeof dynamicTypeScaleFactors;
