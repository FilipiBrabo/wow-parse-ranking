import { relations } from 'drizzle-orm';
import { integer, real, sqliteTable, text } from 'drizzle-orm/sqlite-core';

export const expansion = sqliteTable('Expansion', {
  id: integer('id').primaryKey(),
  name: text('name'),
  order: integer('order').default(0),
  slug: text('slug'),
});

export const raid = sqliteTable('Raid', {
  id: integer('id').primaryKey(),
  name: text('name').notNull(),
  slug: text('slug'),
  expansionId: integer('expansionId'),
  isActive: integer('is_active', { mode: 'boolean' }).notNull(),
});

export const partition = sqliteTable('partition', {
  id: integer('id').primaryKey(),
  name: text('name').notNull(),
  wclId: integer('wcl_id').notNull(),
  isCurrent: integer('is_current', { mode: 'boolean' }).notNull(),
  raidId: integer('raid_id'),
});

export const encounter = sqliteTable('Encounter', {
  id: integer('id').primaryKey(),
  name: text('name').notNull(),
  wclId: integer('wclId').notNull(),
  size: integer('size').notNull(),
  difficulty: integer('difficulty').notNull(),
  isActive: integer('isActive', { mode: 'boolean' }).notNull(),
  raidId: integer('raidId').notNull(),
});

export const guild = sqliteTable('Guild', {
  id: integer('id').primaryKey(),
  name: text('name').notNull(),
  wclId: integer('wclId').notNull(),
  serverRegion: text('serverRegion').notNull(),
  serverSlug: text('serverSlug').notNull(),
  lastCharacterUpdate: text('lastCharacterUpdate'),
  isBrazilian: integer('isBrazilian', { mode: 'boolean' }).notNull(),
});

export const character = sqliteTable('Character', {
  id: integer('id').primaryKey(),
  name: text('name').notNull(),
  wclId: integer('wclId'),
  guildId: integer('guildId'),
  class: text('class').notNull(),
  serverRegion: text('serverRegion').notNull(),
  serverSlug: text('serverSlug').notNull(),
  lastRankUpdate: text('lastRankUpdate'),
  isActive: integer('isActive', { mode: 'boolean' }).notNull(),
  isBrazilian: integer('isBrazilian', { mode: 'boolean' }).notNull(),
});

export const ranking = sqliteTable('Ranking', {
  id: integer('id').primaryKey(),
  characterId: integer('characterId').notNull(),
  encounterId: integer('encounterId').notNull(),
  spec: text('spec').notNull(),
  partition: integer('partition').notNull(),
  todayPercent: real('todayPercent').notNull(),
  lockedIn: integer('lockedIn', { mode: 'boolean' }).notNull(),
  reportCode: text('reportCode').notNull(),
  duration: integer('duration').notNull(),
  amount: real('amount').notNull(),
  fightId: integer('fightId'),
});

export const expansionRelations = relations(expansion, ({ many }) => ({
  raid: many(raid),
}));

export const raidRelations = relations(raid, ({ one }) => ({
  expansion: one(expansion, {
    fields: [raid.expansionId],
    references: [expansion.id],
  }),
}));
