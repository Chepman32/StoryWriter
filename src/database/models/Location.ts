/**
 * WatermelonDB Location Model
 */

import {Model, Relation} from '@nozbe/watermelondb';
import {field, date, readonly, relation, writer} from '@nozbe/watermelondb/decorators';
import {Project} from './Project';

export class Location extends Model {
  static table = 'locations';
  static associations = {
    projects: {type: 'belongs_to' as const, key: 'project_id'},
  };

  @field('project_id') projectId!: string;
  @field('name') name!: string;
  @field('description') description!: string;
  @field('image') image?: string;
  @field('notes') notes!: string;
  @readonly @date('created_at') createdAt!: Date;
  @readonly @date('updated_at') updatedAt!: Date;

  @relation('projects', 'project_id') project!: Relation<Project>;

  @writer async updateDetails(updates: {
    name?: string;
    description?: string;
    image?: string;
    notes?: string;
  }) {
    await this.update(location => {
      if (updates.name !== undefined) location.name = updates.name;
      if (updates.description !== undefined) location.description = updates.description;
      if (updates.image !== undefined) location.image = updates.image;
      if (updates.notes !== undefined) location.notes = updates.notes;
    });
  }
}
