/**
 * Library Screen - Main project list
 */

import React, {useState, useCallback} from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {useTheme} from '../theme';
import {database, Project} from '../database';
import {useDatabase} from '@nozbe/watermelondb/react';
import {Q} from '@nozbe/watermelondb';
import {formatRelativeTime} from '../utils';
import Animated, {FadeInDown, FadeOutUp} from 'react-native-reanimated';

const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);

const LibraryScreen: React.FC = () => {
  const theme = useTheme();
  const navigation = useNavigation();
  const db = useDatabase();

  const [projects, setProjects] = useState<Project[]>([]);

  // Fetch projects from database
  React.useEffect(() => {
    const subscription = database.get<Project>('projects')
      .query(Q.sortBy('updated_at', Q.desc))
      .observe()
      .subscribe(setProjects);

    return () => subscription.unsubscribe();
  }, []);

  const handleCreateProject = useCallback(async () => {
    try {
      await database.write(async () => {
        const newProject = await database.get<Project>('projects').create(project => {
          project.title = 'New Project';
          project.type = 'novel';
          project.wordCount = 0;
          project.settings = {
            fontSize: 17,
            fontFamily: 'System',
            lineSpacing: 1.5,
            paragraphSpacing: 12,
            pageSize: 'letter',
            margins: {top: 72, right: 72, bottom: 72, left: 72},
            autoSave: true,
            autoSaveInterval: 30,
          };
        });

        navigation.navigate('Editor', {projectId: newProject.id});
      });
    } catch (error) {
      console.error('Failed to create project:', error);
    }
  }, [navigation]);

  const handleProjectPress = useCallback((projectId: string) => {
    navigation.navigate('Editor', {projectId});
  }, [navigation]);

  const renderProject = useCallback(({item, index}: {item: Project; index: number}) => (
    <AnimatedTouchable
      entering={FadeInDown.delay(index * 50)}
      exiting={FadeOutUp}
      style={[styles.projectCard, {
        backgroundColor: theme.colors.surface,
        borderColor: theme.colors.border,
        ...theme.shadows.sm,
      }]}
      onPress={() => handleProjectPress(item.id)}
      activeOpacity={0.7}>
      <View style={styles.projectContent}>
        <Text style={[styles.projectTitle, {
          color: theme.colors.text,
          ...theme.typography.title3,
        }]} numberOfLines={1}>
          {item.title}
        </Text>
        <Text style={[styles.projectMeta, {
          color: theme.colors.textSecondary,
          ...theme.typography.subheadline,
        }]}>
          {item.wordCount.toLocaleString()} words · {formatRelativeTime(item.updatedAt.getTime())}
        </Text>
        <View style={[styles.typeBadge, {
          backgroundColor: theme.colors.primaryLight + '20',
          borderColor: theme.colors.primary,
        }]}>
          <Text style={[styles.typeBadgeText, {
            color: theme.colors.primary,
            ...theme.typography.caption1,
          }]}>
            {item.type.toUpperCase()}
          </Text>
        </View>
      </View>
    </AnimatedTouchable>
  ), [theme, handleProjectPress]);

  const renderEmpty = () => (
    <View style={styles.emptyState}>
      <Text style={[styles.emptyTitle, {
        color: theme.colors.text,
        ...theme.typography.title2,
      }]}>
        No Projects Yet
      </Text>
      <Text style={[styles.emptySubtitle, {
        color: theme.colors.textSecondary,
        ...theme.typography.body,
      }]}>
        Tap the + button to create your first project
      </Text>
    </View>
  );

  return (
    <SafeAreaView style={[styles.container, {backgroundColor: theme.colors.background}]}>
      <StatusBar
        barStyle={theme.isDark ? 'light-content' : 'dark-content'}
        backgroundColor={theme.colors.background}
      />

      <View style={[styles.header, {borderBottomColor: theme.colors.border}]}>
        <Text style={[styles.headerTitle, {
          color: theme.colors.text,
          ...theme.typography.largeTitle,
        }]}>
          Library
        </Text>
        <TouchableOpacity
          style={[styles.addButton, {backgroundColor: theme.colors.primary}]}
          onPress={handleCreateProject}
          accessibilityLabel="Create new project"
          accessibilityRole="button">
          <Text style={[styles.addButtonText, {color: '#FFFFFF'}]}>+</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={projects}
        renderItem={renderProject}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.list}
        ListEmptyComponent={renderEmpty}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
  },
  headerTitle: {
    fontWeight: '700',
  },
  addButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addButtonText: {
    fontSize: 32,
    fontWeight: '300',
    marginTop: -4,
  },
  list: {
    padding: 16,
  },
  projectCard: {
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 12,
    padding: 16,
  },
  projectContent: {
    gap: 8,
  },
  projectTitle: {
    fontWeight: '600',
  },
  projectMeta: {},
  typeBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    borderWidth: 1,
    marginTop: 4,
  },
  typeBadgeText: {
    fontWeight: '600',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 100,
    gap: 12,
  },
  emptyTitle: {
    fontWeight: '700',
    textAlign: 'center',
  },
  emptySubtitle: {
    textAlign: 'center',
    paddingHorizontal: 40,
  },
});

export default LibraryScreen;
