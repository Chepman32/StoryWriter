/**
 * Editor Store - Zustand slice for editor state
 */

import {create} from 'zustand';
import {immer} from 'zustand/middleware/immer';

export interface EditorState {
  // Current context
  currentProjectId: string | null;
  currentSceneId: string | null;

  // Editor state
  cursorPosition: number;
  selectionRange: [number, number] | null;
  isTyping: boolean;
  isFocused: boolean;

  // Content state
  content: string;
  wordCount: number;
  characterCount: number;

  // History for undo/redo
  history: string[];
  historyIndex: number;
  canUndo: boolean;
  canRedo: boolean;

  // Auto-save state
  isDirty: boolean;
  lastSavedAt: number | null;
  isSaving: boolean;

  // Actions
  setCurrentProject: (id: string | null) => void;
  setCurrentScene: (id: string | null) => void;
  updateCursorPosition: (pos: number) => void;
  updateSelection: (range: [number, number] | null) => void;
  setTyping: (isTyping: boolean) => void;
  setFocused: (isFocused: boolean) => void;
  updateContent: (content: string) => void;
  saveToHistory: () => void;
  undo: () => void;
  redo: () => void;
  markAsSaved: () => void;
  setSaving: (isSaving: boolean) => void;
  reset: () => void;
}

const initialState = {
  currentProjectId: null,
  currentSceneId: null,
  cursorPosition: 0,
  selectionRange: null,
  isTyping: false,
  isFocused: false,
  content: '',
  wordCount: 0,
  characterCount: 0,
  history: [],
  historyIndex: -1,
  canUndo: false,
  canRedo: false,
  isDirty: false,
  lastSavedAt: null,
  isSaving: false,
};

const countWords = (text: string): number => {
  if (!text || text.trim().length === 0) return 0;
  return text.trim().replace(/\s+/g, ' ').split(' ').filter(w => w.length > 0).length;
};

export const useEditorStore = create<EditorState>()(
  immer(set => ({
    ...initialState,

    setCurrentProject: id =>
      set(state => {
        state.currentProjectId = id;
      }),

    setCurrentScene: id =>
      set(state => {
        state.currentSceneId = id;
      }),

    updateCursorPosition: pos =>
      set(state => {
        state.cursorPosition = pos;
      }),

    updateSelection: range =>
      set(state => {
        state.selectionRange = range;
      }),

    setTyping: isTyping =>
      set(state => {
        state.isTyping = isTyping;
      }),

    setFocused: isFocused =>
      set(state => {
        state.isFocused = isFocused;
      }),

    updateContent: content =>
      set(state => {
        state.content = content;
        state.wordCount = countWords(content);
        state.characterCount = content.length;
        state.isDirty = true;
      }),

    saveToHistory: () =>
      set(state => {
        // Remove future history if we're not at the end
        if (state.historyIndex < state.history.length - 1) {
          state.history = state.history.slice(0, state.historyIndex + 1);
        }

        // Add current content to history
        state.history.push(state.content);
        state.historyIndex = state.history.length - 1;

        // Limit history size to 50 items
        if (state.history.length > 50) {
          state.history.shift();
          state.historyIndex--;
        }

        state.canUndo = state.historyIndex > 0;
        state.canRedo = false;
      }),

    undo: () =>
      set(state => {
        if (state.historyIndex > 0) {
          state.historyIndex--;
          state.content = state.history[state.historyIndex];
          state.wordCount = countWords(state.content);
          state.characterCount = state.content.length;
          state.canUndo = state.historyIndex > 0;
          state.canRedo = true;
          state.isDirty = true;
        }
      }),

    redo: () =>
      set(state => {
        if (state.historyIndex < state.history.length - 1) {
          state.historyIndex++;
          state.content = state.history[state.historyIndex];
          state.wordCount = countWords(state.content);
          state.characterCount = state.content.length;
          state.canUndo = true;
          state.canRedo = state.historyIndex < state.history.length - 1;
          state.isDirty = true;
        }
      }),

    markAsSaved: () =>
      set(state => {
        state.isDirty = false;
        state.lastSavedAt = Date.now();
        state.isSaving = false;
      }),

    setSaving: isSaving =>
      set(state => {
        state.isSaving = isSaving;
      }),

    reset: () => set(initialState),
  })),
);
