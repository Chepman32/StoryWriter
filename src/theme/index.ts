/**
 * Theme System - Complete theme configuration
 */

import {LightColors, DarkColors, ColorScheme} from './colors';
import {typography} from './typography';
import {spacing, borderRadius, iconSizes, hitSlop, shadows} from './spacing';
import {useColorScheme} from 'react-native';
import {create} from 'zustand';
import {persist, createJSONStorage} from 'zustand/middleware';
import {MMKV} from 'react-native-mmkv';

// MMKV storage for theme persistence
const storage = new MMKV({
  id: 'theme-storage',
});

const mmkvStorage = {
  getItem: (name: string) => {
    const value = storage.getString(name);
    return value ?? null;
  },
  setItem: (name: string, value: string) => {
    storage.set(name, value);
  },
  removeItem: (name: string) => {
    storage.delete(name);
  },
};

export type ThemeMode = 'light' | 'dark' | 'auto';

export interface Theme {
  colors: ColorScheme;
  typography: typeof typography;
  spacing: typeof spacing;
  borderRadius: typeof borderRadius;
  iconSizes: typeof iconSizes;
  hitSlop: typeof hitSlop;
  shadows: typeof shadows;
  isDark: boolean;
}

interface ThemeStore {
  mode: ThemeMode;
  setMode: (mode: ThemeMode) => void;
  toggleTheme: () => void;
}

export const useThemeStore = create<ThemeStore>()(
  persist(
    (set, get) => ({
      mode: 'auto',
      setMode: (mode: ThemeMode) => set({mode}),
      toggleTheme: () => {
        const current = get().mode;
        const next = current === 'light' ? 'dark' : 'light';
        set({mode: next});
      },
    }),
    {
      name: 'theme-storage',
      storage: createJSONStorage(() => mmkvStorage),
    },
  ),
);

export const useTheme = (): Theme => {
  const systemColorScheme = useColorScheme();
  const mode = useThemeStore(state => state.mode);

  const isDark =
    mode === 'auto' ? systemColorScheme === 'dark' : mode === 'dark';

  const colors = isDark ? DarkColors : LightColors;

  return {
    colors,
    typography,
    spacing,
    borderRadius,
    iconSizes,
    hitSlop,
    shadows,
    isDark,
  };
};

export {LightColors, DarkColors};
export * from './colors';
export * from './typography';
export * from './spacing';
