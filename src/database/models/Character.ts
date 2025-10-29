/**
 * WatermelonDB Character Model
 */

import {Model, Relation} from '@nozbe/watermelondb';
import {field, date, readonly, relation, writer} from '@nozbe/watermelondb/decorators';
import {Project} from './Project';

export class Character extends Model {
  static table = 'characters';
  static associations = {
    projects: {type: 'belongs_to' as const, key: 'project_id'},
  };

  @field('project_id') projectId!: string;
  @field('name') name!: string;
  @field('description') description!: string;
  @field('avatar') avatar?: string;
  @field('notes') notes!: string;
  @readonly @date('created_at') createdAt!: Date;
  @readonly @date('updated_at') updatedAt!: Date;

  @relation('projects', 'project_id') project!: Relation<Project>;

  @writer async updateDetails(updates: {
    name?: string;
    description?: string;
    avatar?: string;
    notes?: string;
  }) {
    await this.update(character => {
      if (updates.name !== undefined) character.name = updates.name;
      if (updates.description !== undefined) character.description = updates.description;
      if (updates.avatar !== undefined) character.avatar = updates.avatar;
      if (updates.notes !== undefined) character.notes = updates.notes;
    });
  }
}
