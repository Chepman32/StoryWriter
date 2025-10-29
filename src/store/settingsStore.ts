/**
 * Settings Store - Zustand slice for app settings
 */

import {create} from 'zustand';
import {persist, createJSONStorage} from 'zustand/middleware';
import {MMKV} from 'react-native-mmkv';

const storage = new MMKV({id: 'settings-storage'});

const mmkvStorage = {
  getItem: (name: string) => storage.getString(name) ?? null,
  setItem: (name: string, value: string) => storage.set(name, value),
  removeItem: (name: string) => storage.delete(name),
};

export interface SettingsState {
  // Editor settings
  editorFont: string;
  editorFontSize: number;
  lineSpacing: number;
  paragraphSpacing: number;

  // Auto-save
  autoSave: boolean;
  autoSaveInterval: number; // in seconds

  // Backup
  autoBackup: boolean;
  backupInterval: number; // in hours
  maxBackups: number;

  // Writing goals
  dailyWordGoal: number;
  goalNotifications: boolean;

  // Notifications
  notificationsEnabled: boolean;
  reminderTime: string; // HH:mm format
  reminderDays: number[]; // 0-6 (Sunday-Saturday)

  // Accessibility
  dynamicTypeEnabled: boolean;
  highContrastMode: boolean;
  reduceMotion: boolean;

  // Pro features
  hasPro: boolean;
  proExpiresAt: number | null;
  purchasedThemes: string[];

  // Actions
  updateEditorSettings: (settings: {
    editorFont?: string;
    editorFontSize?: number;
    lineSpacing?: number;
    paragraphSpacing?: number;
  }) => void;
  updateAutoSave: (enabled: boolean, interval?: number) => void;
  updateAutoBackup: (enabled: boolean, interval?: number, maxBackups?: number) => void;
  updateDailyGoal: (goal: number) => void;
  toggleGoalNotifications: () => void;
  updateNotifications: (enabled: boolean, time?: string, days?: number[]) => void;
  updateAccessibility: (settings: {
    dynamicTypeEnabled?: boolean;
    highContrastMode?: boolean;
    reduceMotion?: boolean;
  }) => void;
  unlockPro: (expiresAt?: number) => void;
  addPurchasedTheme: (themeId: string) => void;
  reset: () => void;
}

const defaultSettings = {
  editorFont: 'System',
  editorFontSize: 17,
  lineSpacing: 1.5,
  paragraphSpacing: 12,
  autoSave: true,
  autoSaveInterval: 30,
  autoBackup: true,
  backupInterval: 24,
  maxBackups: 10,
  dailyWordGoal: 500,
  goalNotifications: false,
  notificationsEnabled: false,
  reminderTime: '09:00',
  reminderDays: [1, 2, 3, 4, 5], // Monday-Friday
  dynamicTypeEnabled: true,
  highContrastMode: false,
  reduceMotion: false,
  hasPro: false,
  proExpiresAt: null,
  purchasedThemes: [],
};

export const useSettingsStore = create<SettingsState>()(
  persist(
    set => ({
      ...defaultSettings,

      updateEditorSettings: settings =>
        set(state => ({
          ...state,
          ...settings,
        })),

      updateAutoSave: (enabled, interval) =>
        set(state => ({
          autoSave: enabled,
          autoSaveInterval: interval ?? state.autoSaveInterval,
        })),

      updateAutoBackup: (enabled, interval, maxBackups) =>
        set(state => ({
          autoBackup: enabled,
          backupInterval: interval ?? state.backupInterval,
          maxBackups: maxBackups ?? state.maxBackups,
        })),

      updateDailyGoal: goal =>
        set({
          dailyWordGoal: Math.max(0, goal),
        }),

      toggleGoalNotifications: () =>
        set(state => ({
          goalNotifications: !state.goalNotifications,
        })),

      updateNotifications: (enabled, time, days) =>
        set(state => ({
          notificationsEnabled: enabled,
          reminderTime: time ?? state.reminderTime,
          reminderDays: days ?? state.reminderDays,
        })),

      updateAccessibility: settings =>
        set(state => ({
          ...state,
          ...settings,
        })),

      unlockPro: expiresAt =>
        set({
          hasPro: true,
          proExpiresAt: expiresAt ?? null,
        }),

      addPurchasedTheme: themeId =>
        set(state => ({
          purchasedThemes: [...new Set([...state.purchasedThemes, themeId])],
        })),

      reset: () => set(defaultSettings),
    }),
    {
      name: 'settings-storage',
      storage: createJSONStorage(() => mmkvStorage),
    },
  ),
);
