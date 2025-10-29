/**
 * WatermelonDB Scene Model
 */

import {Model, Relation} from '@nozbe/watermelondb';
import {field, date, readonly, relation, writer} from '@nozbe/watermelondb/decorators';
import {SceneStatus} from '../../types';
import {Project} from './Project';

export class Scene extends Model {
  static table = 'scenes';
  static associations = {
    projects: {type: 'belongs_to' as const, key: 'project_id'},
  };

  @field('project_id') projectId!: string;
  @field('title') title!: string;
  @field('content') content!: string;
  @field('order') order!: number;
  @field('status') status!: SceneStatus;
  @field('color') color?: string;
  @field('notes') notes?: string;
  @field('word_count') wordCount!: number;
  @readonly @date('created_at') createdAt!: Date;
  @readonly @date('updated_at') updatedAt!: Date;

  @relation('projects', 'project_id') project!: Relation<Project>;

  @writer async updateContent(newContent: string) {
    const words = this.countWords(newContent);

    await this.update(scene => {
      scene.content = newContent;
      scene.wordCount = words;
    });

    // Update parent project's word count
    const parentProject = await this.project.fetch();
    await parentProject.updateWordCount();

    return words;
  }

  @writer async updateStatus(newStatus: SceneStatus) {
    await this.update(scene => {
      scene.status = newStatus;
    });
  }

  @writer async reorder(newOrder: number) {
    await this.update(scene => {
      scene.order = newOrder;
    });
  }

  private countWords(text: string): number {
    if (!text || text.trim().length === 0) {
      return 0;
    }

    // Remove extra whitespace and count words
    const words = text
      .trim()
      .replace(/\s+/g, ' ')
      .split(' ')
      .filter(word => word.length > 0);

    return words.length;
  }

  // Get formatted creation date
  getFormattedDate(): string {
    return this.createdAt.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  }

  // Get reading time estimate (250 words per minute average)
  getReadingTime(): number {
    return Math.ceil(this.wordCount / 250);
  }
}
