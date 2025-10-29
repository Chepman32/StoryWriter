/**
 * WatermelonDB Schema Definition
 */

import {appSchema, tableSchema} from '@nozbe/watermelondb';

export const schema = appSchema({
  version: 3,
  tables: [
    tableSchema({
      name: 'projects',
      columns: [
        {name: 'title', type: 'string', isIndexed: true},
        {name: 'type', type: 'string'},
        {name: 'word_count', type: 'number'},
        {name: 'target_word_count', type: 'number', isOptional: true},
        {name: 'settings', type: 'string'}, // JSON stringified
        {name: 'cover_image', type: 'string', isOptional: true},
        {name: 'created_at', type: 'number', isIndexed: true},
        {name: 'updated_at', type: 'number', isIndexed: true},
      ],
    }),
    tableSchema({
      name: 'scenes',
      columns: [
        {name: 'project_id', type: 'string', isIndexed: true},
        {name: 'title', type: 'string'},
        {name: 'content', type: 'string'},
        {name: 'order', type: 'number', isIndexed: true},
        {name: 'status', type: 'string'},
        {name: 'color', type: 'string', isOptional: true},
        {name: 'notes', type: 'string', isOptional: true},
        {name: 'word_count', type: 'number'},
        {name: 'created_at', type: 'number'},
        {name: 'updated_at', type: 'number'},
      ],
    }),
    tableSchema({
      name: 'characters',
      columns: [
        {name: 'project_id', type: 'string', isIndexed: true},
        {name: 'name', type: 'string', isIndexed: true},
        {name: 'description', type: 'string'},
        {name: 'avatar', type: 'string', isOptional: true},
        {name: 'notes', type: 'string'},
        {name: 'created_at', type: 'number'},
        {name: 'updated_at', type: 'number'},
      ],
    }),
    tableSchema({
      name: 'locations',
      columns: [
        {name: 'project_id', type: 'string', isIndexed: true},
        {name: 'name', type: 'string', isIndexed: true},
        {name: 'description', type: 'string'},
        {name: 'image', type: 'string', isOptional: true},
        {name: 'notes', type: 'string'},
        {name: 'created_at', type: 'number'},
        {name: 'updated_at', type: 'number'},
      ],
    }),
  ],
});
