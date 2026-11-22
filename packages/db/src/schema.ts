import { integer, sqliteTable, text } from 'drizzle-orm/sqlite-core';

/** A dig site. One row per year 2000–2026. */
export const years = sqliteTable('years', {
  year: integer('year').primaryKey(),
  seal: text('seal').notNull(),
  title: text('title').notNull(),
  note: text('note').notNull(),
});

/** A catalogued artifact from a year. */
export const finds = sqliteTable('finds', {
  id: text('id').primaryKey(),
  year: integer('year')
    .notNull()
    .references(() => years.year),
  domain: text('domain').notNull(),
  title: text('title').notNull(),
  when: text('when').notNull(),
  where: text('where').notNull(),
  body: text('body').notNull(),
  why: text('why').notNull(),
  after: text('after').notNull(),
  source: text('source').notNull(),
});
