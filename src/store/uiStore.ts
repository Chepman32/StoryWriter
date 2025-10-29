/**
 * UI Store - Zustand slice for UI state
 */

import {create} from 'zustand';
import {persist, createJSONStorage} from 'zustand/middleware';
import {MMKV} from 'react-native-mmkv';

const storage = new MMKV({id: 'ui-storage'});

const mmkvStorage = {
  getItem: (name: string) => storage.getString(name) ?? null,
  setItem: (name: string, value: string) => storage.set(name, value),
  removeItem: (name: string) => storage.delete(name),
};

export type CorkboardLayout = 'grid' | 'list';
export type EditorView = 'single' | 'split';

export interface UIState {
  // Sidebar
  sidebarVisible: boolean;
  sidebarWidth: number;

  // Corkboard
  corkboardLayout: CorkboardLayout;
  corkboardCardSize: 'small' | 'medium' | 'large';

  // Editor
  editorView: EditorView;
  showLineNumbers: boolean;
  showWordCount: boolean;
  typewriterMode: boolean;
  focusMode: boolean;

  // Modals
  activeModal: string | null;
  modalData: any;

  // Actions
  toggleSidebar: () => void;
  setSidebarWidth: (width: number) => void;
  setCorkboardLayout: (layout: CorkboardLayout) => void;
  setCorkboardCardSize: (size: 'small' | 'medium' | 'large') => void;
  setEditorView: (view: EditorView) => void;
  toggleLineNumbers: () => void;
  toggleWordCount: () => void;
  toggleTypewriterMode: () => void;
  toggleFocusMode: () => void;
  openModal: (modalName: string, data?: any) => void;
  closeModal: () => void;
}

export const useUIStore = create<UIState>()(
  persist(
    (set, get) => ({
      // Initial state
      sidebarVisible: true,
      sidebarWidth: 280,
      corkboardLayout: 'grid',
      corkboardCardSize: 'medium',
      editorView: 'single',
      showLineNumbers: false,
      showWordCount: true,
      typewriterMode: false,
      focusMode: false,
      activeModal: null,
      modalData: null,

      // Actions
      toggleSidebar: () =>
        set(state => ({
          sidebarVisible: !state.sidebarVisible,
        })),

      setSidebarWidth: width =>
        set({
          sidebarWidth: Math.max(200, Math.min(400, width)),
        }),

      setCorkboardLayout: layout =>
        set({
          corkboardLayout: layout,
        }),

      setCorkboardCardSize: size =>
        set({
          corkboardCardSize: size,
        }),

      setEditorView: view =>
        set({
          editorView: view,
        }),

      toggleLineNumbers: () =>
        set(state => ({
          showLineNumbers: !state.showLineNumbers,
        })),

      toggleWordCount: () =>
        set(state => ({
          showWordCount: !state.showWordCount,
        })),

      toggleTypewriterMode: () =>
        set(state => ({
          typewriterMode: !state.typewriterMode,
        })),

      toggleFocusMode: () =>
        set(state => ({
          focusMode: !state.focusMode,
        })),

      openModal: (modalName, data) =>
        set({
          activeModal: modalName,
          modalData: data,
        }),

      closeModal: () =>
        set({
          activeModal: null,
          modalData: null,
        }),
    }),
    {
      name: 'ui-storage',
      storage: createJSONStorage(() => mmkvStorage),
      partialize: state => ({
        sidebarVisible: state.sidebarVisible,
        sidebarWidth: state.sidebarWidth,
        corkboardLayout: state.corkboardLayout,
        corkboardCardSize: state.corkboardCardSize,
        editorView: state.editorView,
        showLineNumbers: state.showLineNumbers,
        showWordCount: state.showWordCount,
        typewriterMode: state.typewriterMode,
        focusMode: state.focusMode,
      }),
    },
  ),
);
