/**
 * Editor Screen - Main writing interface
 */

import React, {useState, useEffect, useCallback} from 'react';
import {
  View,
  TextInput,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  Text,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import {useRoute, useNavigation, RouteProp} from '@react-navigation/native';
import {useTheme} from '../theme';
import {database, Project, Scene} from '../database';
import {useEditorStore} from '../store';
import {countWords} from '../utils';
import {Q} from '@nozbe/watermelondb';
import type {RootStackParamList} from '../navigation/types';

type EditorScreenRouteProp = RouteProp<RootStackParamList, 'Editor'>;

const EditorScreen: React.FC = () => {
  const theme = useTheme();
  const route = useRoute<EditorScreenRouteProp>();
  const navigation = useNavigation();

  const {projectId, sceneId} = route.params;

  const [project, setProject] = useState<Project | null>(null);
  const [currentScene, setCurrentScene] = useState<Scene | null>(null);
  const [scenes, setScenes] = useState<Scene[]>([]);
  const [content, setContent] = useState('');

  const {
    setCurrentProject,
    setCurrentScene,
    updateContent,
    isDirty,
    markAsSaved,
  } = useEditorStore();

  // Load project and scenes
  useEffect(() => {
    const loadData = async () => {
      try {
        const proj = await database.get<Project>('projects').find(projectId);
        setProject(proj);
        setCurrentProject(projectId);

        const projectScenes = await database
          .get<Scene>('scenes')
          .query(Q.where('project_id', projectId), Q.sortBy('order', Q.asc))
          .fetch();

        setScenes(projectScenes);

        // Load specific scene or create first scene
        if (sceneId) {
          const scene = await database.get<Scene>('scenes').find(sceneId);
          setCurrentScene(scene);
          setContent(scene.content);
          setCurrentScene(sceneId);
        } else if (projectScenes.length > 0) {
          setCurrentScene(projectScenes[0]);
          setContent(projectScenes[0].content);
          setCurrentScene(projectScenes[0].id);
        } else {
          // Create first scene
          await database.write(async () => {
            const newScene = await database.get<Scene>('scenes').create(scene => {
              scene.projectId = projectId;
              scene.title = 'Scene 1';
              scene.content = '';
              scene.order = 0;
              scene.status = 'draft';
              scene.wordCount = 0;
            });
            setCurrentScene(newScene);
            setContent('');
            setCurrentScene(newScene.id);
            setScenes([newScene]);
          });
        }
      } catch (error) {
        console.error('Failed to load project:', error);
      }
    };

    loadData();
  }, [projectId, sceneId]);

  // Auto-save
  useEffect(() => {
    if (!isDirty || !currentScene) return;

    const timer = setTimeout(async () => {
      try {
        await currentScene.updateContent(content);
        markAsSaved();
      } catch (error) {
        console.error('Failed to save:', error);
      }
    }, 2000);

    return () => clearTimeout(timer);
  }, [content, isDirty, currentScene]);

  const handleContentChange = useCallback((text: string) => {
    setContent(text);
    updateContent(text);
  }, [updateContent]);

  const handleBack = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const handleAddScene = useCallback(async () => {
    if (!project) return;

    try {
      await database.write(async () => {
        const newScene = await database.get<Scene>('scenes').create(scene => {
          scene.projectId = projectId;
          scene.title = `Scene ${scenes.length + 1}`;
          scene.content = '';
          scene.order = scenes.length;
          scene.status = 'draft';
          scene.wordCount = 0;
        });
        setScenes([...scenes, newScene]);
        setCurrentScene(newScene);
        setContent('');
        setCurrentScene(newScene.id);
      });
    } catch (error) {
      console.error('Failed to create scene:', error);
    }
  }, [project, scenes, projectId]);

  const selectScene = useCallback((scene: Scene) => {
    setCurrentScene(scene);
    setContent(scene.content);
    setCurrentScene(scene.id);
  }, [setCurrentScene]);

  const wordCount = countWords(content);

  return (
    <SafeAreaView style={[styles.container, {backgroundColor: theme.colors.background}]}>
      {/* Header */}
      <View style={[styles.header, {borderBottomColor: theme.colors.border}]}>
        <TouchableOpacity
          onPress={handleBack}
          style={styles.backButton}
          accessibilityLabel="Go back"
          accessibilityRole="button">
          <Text style={[styles.backButtonText, {color: theme.colors.primary}]}>←</Text>
        </TouchableOpacity>

        <Text style={[styles.headerTitle, {color: theme.colors.text, ...theme.typography.headline}]} numberOfLines={1}>
          {project?.title || 'Loading...'}
        </Text>

        <View style={styles.headerRight}>
          <Text style={[styles.wordCount, {color: theme.colors.textSecondary, ...theme.typography.footnote}]}>
            {wordCount} words
          </Text>
        </View>
      </View>

      {/* Scene selector */}
      <ScrollView
        horizontal
        style={[styles.sceneSelector, {borderBottomColor: theme.colors.border}]}
        showsHorizontalScrollIndicator={false}>
        {scenes.map(scene => (
          <TouchableOpacity
            key={scene.id}
            style={[
              styles.sceneTab,
              {
                backgroundColor: currentScene?.id === scene.id
                  ? theme.colors.primary + '20'
                  : 'transparent',
                borderColor: currentScene?.id === scene.id
                  ? theme.colors.primary
                  : theme.colors.border,
              },
            ]}
            onPress={() => selectScene(scene)}>
            <Text
              style={[
                styles.sceneTabText,
                {
                  color: currentScene?.id === scene.id
                    ? theme.colors.primary
                    : theme.colors.textSecondary,
                  ...theme.typography.subheadline,
                },
              ]}>
              {scene.title}
            </Text>
          </TouchableOpacity>
        ))}
        <TouchableOpacity
          style={[styles.addSceneButton, {borderColor: theme.colors.border}]}
          onPress={handleAddScene}>
          <Text style={[styles.addSceneText, {color: theme.colors.primary}]}>+</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Editor */}
      <KeyboardAvoidingView
        style={styles.editorContainer}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={100}>
        <TextInput
          style={[
            styles.editor,
            {
              color: theme.colors.text,
              ...theme.typography.body,
            },
          ]}
          value={content}
          onChangeText={handleContentChange}
          multiline
          placeholder="Start writing..."
          placeholderTextColor={theme.colors.placeholder}
          autoCorrect
          autoCapitalize="sentences"
          scrollEnabled
          textAlignVertical="top"
        />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  backButton: {
    width: 44,
    height: 44,
    justifyContent: 'center',
    marginRight: 8,
  },
  backButtonText: {
    fontSize: 28,
  },
  headerTitle: {
    flex: 1,
    fontWeight: '600',
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  wordCount: {},
  sceneSelector: {
    borderBottomWidth: 1,
    paddingHorizontal: 16,
    paddingVertical: 12,
    maxHeight: 60,
  },
  sceneTab: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
    marginRight: 8,
  },
  sceneTabText: {
    fontWeight: '500',
  },
  addSceneButton: {
    width: 44,
    height: 36,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
    borderWidth: 1,
    borderStyle: 'dashed',
  },
  addSceneText: {
    fontSize: 24,
    fontWeight: '300',
    marginTop: -2,
  },
  editorContainer: {
    flex: 1,
  },
  editor: {
    flex: 1,
    padding: 20,
    fontSize: 17,
    lineHeight: 26,
  },
});

export default EditorScreen;
