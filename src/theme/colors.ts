/**
 * Color System - Semantic color tokens for light/dark mode
 * Following iOS Human Interface Guidelines
 */

export const LightColors = {
  // Primary palette
  primary: '#007AFF',
  primaryLight: '#5AC8FA',
  primaryDark: '#0051D5',

  // Backgrounds
  background: '#FFFFFF',
  backgroundSecondary: '#F2F2F7',
  backgroundTertiary: '#FFFFFF',
  backgroundElevated: '#FFFFFF',

  // Surfaces
  surface: '#FFFFFF',
  surfaceSecondary: '#F2F2F7',
  surfaceTertiary: '#E5E5EA',

  // Text
  text: '#000000',
  textSecondary: '#3C3C43',
  textTertiary: '#8E8E93',
  textQuaternary: '#C7C7CC',
  textInverse: '#FFFFFF',

  // Borders
  border: '#C6C6C8',
  borderSecondary: '#E5E5EA',
  separator: 'rgba(60, 60, 67, 0.29)',

  // Semantic colors
  success: '#34C759',
  warning: '#FF9500',
  error: '#FF3B30',
  info: '#5AC8FA',

  // Overlay
  overlay: 'rgba(0, 0, 0, 0.4)',
  scrim: 'rgba(0, 0, 0, 0.25)',

  // Special
  link: '#007AFF',
  placeholder: '#C7C7CC',
  disabled: '#8E8E93',

  // Shadows
  shadow: 'rgba(0, 0, 0, 0.1)',
  shadowDark: 'rgba(0, 0, 0, 0.2)',
} as const;

export const DarkColors = {
  // Primary palette
  primary: '#0A84FF',
  primaryLight: '#64D2FF',
  primaryDark: '#0051D5',

  // Backgrounds
  background: '#000000',
  backgroundSecondary: '#1C1C1E',
  backgroundTertiary: '#2C2C2E',
  backgroundElevated: '#1C1C1E',

  // Surfaces
  surface: '#1C1C1E',
  surfaceSecondary: '#2C2C2E',
  surfaceTertiary: '#3A3A3C',

  // Text
  text: '#FFFFFF',
  textSecondary: '#EBEBF5',
  textTertiary: '#8E8E93',
  textQuaternary: '#48484A',
  textInverse: '#000000',

  // Borders
  border: '#38383A',
  borderSecondary: '#48484A',
  separator: 'rgba(84, 84, 88, 0.65)',

  // Semantic colors
  success: '#30D158',
  warning: '#FF9F0A',
  error: '#FF453A',
  info: '#64D2FF',

  // Overlay
  overlay: 'rgba(0, 0, 0, 0.6)',
  scrim: 'rgba(0, 0, 0, 0.4)',

  // Special
  link: '#0A84FF',
  placeholder: '#48484A',
  disabled: '#636366',

  // Shadows
  shadow: 'rgba(0, 0, 0, 0.3)',
  shadowDark: 'rgba(0, 0, 0, 0.5)',
} as const;

export type ColorScheme = typeof LightColors;
export type ColorName = keyof ColorScheme;
