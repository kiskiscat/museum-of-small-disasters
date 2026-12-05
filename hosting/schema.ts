import { sqliteTable, text } from 'drizzle-orm/sqlite-core';
export const room = sqliteTable('Room', {
  id: text('id').notNull().primaryKey(),
  key: text('key').notNull().unique(),
  title: text('title').notNull(),
  collection: text('collection').notNull(),
});
