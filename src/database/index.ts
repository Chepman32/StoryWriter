/**
 * WatermelonDB Database Configuration
 */

import {Database} from '@nozbe/watermelondb';
import SQLiteAdapter from '@nozbe/watermelondb/adapters/sqlite';
import {Platform} from 'react-native';

import {schema} from './schema';
import {migrations} from './migrations';
import {Project, Scene, Character, Location} from './models';

// SQLite adapter configuration
const adapter = new SQLiteAdapter({
  schema,
  migrations,
  dbName: 'StoryWriter',
  jsi: Platform.OS === 'ios', // Use JSI on iOS for better performance
  onSetUpError: error => {
    console.error('Database setup error:', error);
  },
});

// Initialize database
export const database = new Database({
  adapter,
  modelClasses: [Project, Scene, Character, Location],
});

// Database utilities
export const getDatabasePath = () => {
  if (Platform.OS === 'ios') {
    return `${adapter.dbName}.db`;
  }
  return adapter.dbName;
};

export const resetDatabase = async () => {
  try {
    await adapter.unsafeResetDatabase();
    console.log('Database reset successfully');
  } catch (error) {
    console.error('Failed to reset database:', error);
    throw error;
  }
};

// Export models and database
export {Project, Scene, Character, Location};
export * from './schema';
export * from './migrations';
