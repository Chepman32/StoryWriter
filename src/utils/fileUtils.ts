/**
 * File System Utility Functions
 */

import RNFS from 'react-native-fs';
import {Platform} from 'react-native';

export const getDocumentsPath = (): string => {
  return RNFS.DocumentDirectoryPath;
};

export const getBackupPath = (): string => {
  const docsPath = getDocumentsPath();
  return `${docsPath}/backups`;
};

export const getExportsPath = (): string => {
  const docsPath = getDocumentsPath();
  return `${docsPath}/exports`;
};

export const ensureDirectoryExists = async (path: string): Promise<void> => {
  const exists = await RNFS.exists(path);
  if (!exists) {
    await RNFS.mkdir(path, {
      NSURLIsExcludedFromBackupKey: false, // Allow iCloud backup
    });
  }
};

export const writeFile = async (path: string, content: string): Promise<void> => {
  await RNFS.writeFile(path, content, 'utf8');
};

export const readFile = async (path: string): Promise<string> => {
  return await RNFS.readFile(path, 'utf8');
};

export const fileExists = async (path: string): Promise<boolean> => {
  return await RNFS.exists(path);
};

export const deleteFile = async (path: string): Promise<void> => {
  const exists = await fileExists(path);
  if (exists) {
    await RNFS.unlink(path);
  }
};

export const listFiles = async (path: string): Promise<RNFS.ReadDirItem[]> => {
  const exists = await fileExists(path);
  if (!exists) {
    return [];
  }
  return await RNFS.readDir(path);
};

export const getFileSize = async (path: string): Promise<number> => {
  const stat = await RNFS.stat(path);
  return stat.size;
};

export const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return '0 B';

  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));

  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`;
};

export const sanitizeFileName = (name: string): string => {
  // Remove invalid characters for file names
  return name
    .replace(/[/\\?%*:|"<>]/g, '-')
    .replace(/\s+/g, '_')
    .trim();
};

export const generateUniqueFileName = (baseName: string, extension: string): string => {
  const timestamp = Date.now();
  const sanitized = sanitizeFileName(baseName);
  return `${sanitized}_${timestamp}.${extension}`;
};

export const copyFile = async (source: string, destination: string): Promise<void> => {
  await RNFS.copyFile(source, destination);
};

export const moveFile = async (source: string, destination: string): Promise<void> => {
  await RNFS.moveFile(source, destination);
};

export const createBackup = async (databasePath: string): Promise<string> => {
  const backupDir = getBackupPath();
  await ensureDirectoryExists(backupDir);

  const timestamp = Date.now();
  const backupFileName = `backup_${timestamp}.db`;
  const backupPath = `${backupDir}/${backupFileName}`;

  await copyFile(databasePath, backupPath);

  return backupPath;
};

export const listBackups = async (): Promise<Array<{path: string; timestamp: number; size: number}>> => {
  const backupDir = getBackupPath();
  await ensureDirectoryExists(backupDir);

  const files = await listFiles(backupDir);

  return files
    .filter(file => file.name.endsWith('.db'))
    .map(file => ({
      path: file.path,
      timestamp: parseInt(file.name.replace('backup_', '').replace('.db', ''), 10),
      size: file.size,
    }))
    .sort((a, b) => b.timestamp - a.timestamp); // Most recent first
};

export const deleteOldBackups = async (maxBackups: number): Promise<void> => {
  const backups = await listBackups();

  if (backups.length > maxBackups) {
    const toDelete = backups.slice(maxBackups);
    await Promise.all(toDelete.map(backup => deleteFile(backup.path)));
  }
};

export const restoreBackup = async (backupPath: string, databasePath: string): Promise<void> => {
  const exists = await fileExists(backupPath);
  if (!exists) {
    throw new Error('Backup file not found');
  }

  // Create a backup of current database before restoring
  await createBackup(databasePath);

  // Restore from backup
  await copyFile(backupPath, databasePath);
};
