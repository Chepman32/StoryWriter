/**
 * Core TypeScript types for StoryWriter application
 */

export type ProjectType = 'novel' | 'screenplay' | 'general';
export type SceneStatus = 'draft' | 'review' | 'final';
export type ExportFormat = 'pdf' | 'markdown' | 'json' | 'txt';

export interface ProjectSettings {
  fontSize: number;
  fontFamily: string;
  lineSpacing: number;
  paragraphSpacing: number;
  pageSize: 'letter' | 'a4' | 'legal';
  margins: {top: number; right: number; bottom: number; left: number};
  autoSave: boolean;
  autoSaveInterval: number; // in seconds
}

export interface Project {
  id: string;
  title: string;
  type: ProjectType;
  createdAt: number;
  updatedAt: number;
  wordCount: number;
  targetWordCount?: number;
  settings: ProjectSettings;
  coverImage?: string;
}

export interface Scene {
  id: string;
  projectId: string;
  title: string;
  content: string;
  order: number;
  status: SceneStatus;
  color?: string;
  notes?: string;
  wordCount: number;
  createdAt: number;
  updatedAt: number;
}

export interface Character {
  id: string;
  projectId: string;
  name: string;
  description: string;
  avatar?: string;
  notes: string;
  createdAt: number;
  updatedAt: number;
}

export interface Location {
  id: string;
  projectId: string;
  name: string;
  description: string;
  image?: string;
  notes: string;
  createdAt: number;
  updatedAt: number;
}

export interface ExportOptions {
  format: ExportFormat;
  includeNotes: boolean;
  includeMetadata: boolean;
  sceneSeparator?: string;
  filename?: string;
}

export interface WritingStatistics {
  totalWords: number;
  totalCharacters: number;
  totalScenes: number;
  averageWordsPerScene: number;
  sessionsToday: number;
  wordsToday: number;
  currentStreak: number;
}

export interface NotificationSchedule {
  id: string;
  enabled: boolean;
  time: string; // HH:mm format
  days: number[]; // 0-6 (Sunday-Saturday)
  message: string;
}

// IAP Product types
export interface IAPProduct {
  productId: string;
  type: 'consumable' | 'non-consumable' | 'subscription';
  price: string;
  currency: string;
  title: string;
  description: string;
  purchased: boolean;
}

export interface Subscription {
  productId: string;
  purchaseDate: number;
  expirationDate: number;
  isActive: boolean;
  isTrialPeriod: boolean;
  autoRenewing: boolean;
}

// Navigation types
export type RootStackParamList = {
  Main: undefined;
  Editor: {projectId: string; sceneId?: string};
  Corkboard: {projectId: string};
  Export: {projectId: string};
  Settings: undefined;
  ProjectSettings: {projectId: string};
  CharacterDetail: {projectId: string; characterId?: string};
  LocationDetail: {projectId: string; locationId?: string};
  IAPStore: undefined;
};

export type MainTabParamList = {
  Library: undefined;
  Templates: undefined;
  Statistics: undefined;
};

// Component prop types for the catalog
export interface BaseComponentProps {
  testID?: string;
  accessibilityLabel?: string;
  accessibilityHint?: string;
}

// Gesture types
export type GestureType =
  | 'tap'
  | 'doubleTap'
  | 'longPress'
  | 'pressAndHold'
  | 'pan'
  | 'pinch'
  | 'fling'
  | 'drag'
  | 'scroll'
  | 'edgeSwipe'
  | 'hover';

// Animation worklet types
export type AnimationWorklet =
  | 'onFocusTransition'
  | 'onPressScaleSpring'
  | 'onDismissSwipe'
  | 'onRevealFling';
