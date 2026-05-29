import { pgTable, serial, text, integer, timestamp, bigint } from 'drizzle-orm/pg-core'

export const softwares = pgTable('softwares', {
  id: serial().primaryKey(),
  name: text().notNull(),
  description: text().notNull().default(''),
  version: text().notNull().default('1.0.0'),
  category: text().notNull().default('Utility'),
  fileName: text('file_name').notNull(),
  fileKey: text('file_key').notNull(),
  fileSize: bigint('file_size', { mode: 'number' }).notNull().default(0),
  downloadCount: integer('download_count').notNull().default(0),
  createdAt: timestamp('created_at').defaultNow(),
})

export type Software = typeof softwares.$inferSelect
export type NewSoftware = typeof softwares.$inferInsert
