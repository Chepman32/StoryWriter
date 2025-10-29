/**
 * Editor Store Tests
 */

import {useEditorStore} from '../editorStore';

describe('editorStore', () => {
  beforeEach(() => {
    useEditorStore.getState().reset();
  });

  it('should initialize with default values', () => {
    const state = useEditorStore.getState();
    expect(state.currentProjectId).toBeNull();
    expect(state.currentSceneId).toBeNull();
    expect(state.content).toBe('');
    expect(state.wordCount).toBe(0);
    expect(state.isDirty).toBe(false);
  });

  it('should set current project', () => {
    const {setCurrentProject} = useEditorStore.getState();
    setCurrentProject('project-123');
    expect(useEditorStore.getState().currentProjectId).toBe('project-123');
  });

  it('should update content and mark as dirty', () => {
    const {updateContent} = useEditorStore.getState();
    updateContent('Hello world');

    const state = useEditorStore.getState();
    expect(state.content).toBe('Hello world');
    expect(state.wordCount).toBe(2);
    expect(state.isDirty).toBe(true);
  });

  it('should save to history', () => {
    const {updateContent, saveToHistory} = useEditorStore.getState();

    updateContent('First version');
    saveToHistory();
    updateContent('Second version');
    saveToHistory();

    const state = useEditorStore.getState();
    expect(state.history.length).toBe(2);
    expect(state.canUndo).toBe(true);
  });

  it('should undo content changes', () => {
    const {updateContent, saveToHistory, undo} = useEditorStore.getState();

    updateContent('First');
    saveToHistory();
    updateContent('Second');
    saveToHistory();

    undo();

    const state = useEditorStore.getState();
    expect(state.content).toBe('First');
    expect(state.canRedo).toBe(true);
  });

  it('should redo content changes', () => {
    const {updateContent, saveToHistory, undo, redo} = useEditorStore.getState();

    updateContent('First');
    saveToHistory();
    updateContent('Second');
    saveToHistory();

    undo();
    redo();

    const state = useEditorStore.getState();
    expect(state.content).toBe('Second');
  });

  it('should mark as saved', () => {
    const {updateContent, markAsSaved} = useEditorStore.getState();

    updateContent('Some content');
    expect(useEditorStore.getState().isDirty).toBe(true);

    markAsSaved();
    const state = useEditorStore.getState();
    expect(state.isDirty).toBe(false);
    expect(state.lastSavedAt).not.toBeNull();
  });

  it('should reset to initial state', () => {
    const {updateContent, reset} = useEditorStore.getState();

    updateContent('Some content');
    reset();

    const state = useEditorStore.getState();
    expect(state.content).toBe('');
    expect(state.isDirty).toBe(false);
    expect(state.currentProjectId).toBeNull();
  });
});
