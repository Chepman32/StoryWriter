/**
 * WatermelonDB Migrations
 */

import {schemaMigrations, createTable, addColumns} from '@nozbe/watermelondb/Schema/migrations';

export const migrations = schemaMigrations({
  migrations: [
    // Migration 1: Initial schema (v1)
    {
      toVersion: 1,
      steps: [],
    },
    // Migration 2: Add Characters and Locations tables (v1 → v2)
    {
      toVersion: 2,
      steps: [
        createTable({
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
        createTable({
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
    },
    // Migration 3: Add scene color and status (v2 → v3)
    {
      toVersion: 3,
      steps: [
        addColumns({
          table: 'scenes',
          columns: [
            {name: 'color', type: 'string', isOptional: true},
            {name: 'status', type: 'string'},
          ],
        }),
      ],
    },
  ],
});
