/**
 * WatermelonDB Project Model
 */

import {Model, Query} from '@nozbe/watermelondb';
import {
  field,
  date,
  readonly,
  children,
  json,
  writer,
} from '@nozbe/watermelondb/decorators';
import {ProjectSettings, ProjectType} from '../../types';
import {Scene} from './Scene';
import {Character} from './Character';
import {Location} from './Location';

export class Project extends Model {
  static table = 'projects';
  static associations = {
    scenes: {type: 'has_many' as const, foreignKey: 'project_id'},
    characters: {type: 'has_many' as const, foreignKey: 'project_id'},
    locations: {type: 'has_many' as const, foreignKey: 'project_id'},
  };

  @field('title') title!: string;
  @field('type') type!: ProjectType;
  @field('word_count') wordCount!: number;
  @field('target_word_count') targetWordCount?: number;
  @json('settings', json => json) settings!: ProjectSettings;
  @field('cover_image') coverImage?: string;
  @readonly @date('created_at') createdAt!: Date;
  @readonly @date('updated_at') updatedAt!: Date;

  @children('scenes') scenes!: Query<Scene>;
  @children('characters') characters!: Query<Character>;
  @children('locations') locations!: Query<Location>;

  @writer async updateWordCount() {
    const allScenes = await this.scenes.fetch();
    const totalWords = allScenes.reduce((sum, scene) => sum + scene.wordCount, 0);

    await this.update(project => {
      project.wordCount = totalWords;
    });

    return totalWords;
  }

  @writer async updateSettings(newSettings: Partial<ProjectSettings>) {
    await this.update(project => {
      project.settings = {
        ...project.settings,
        ...newSettings,
      };
    });
  }

  @writer async softDelete() {
    // Mark for deletion rather than immediate deletion
    // Can be used for "Recently Deleted" feature
    await this.markAsDeleted();
  }
}
