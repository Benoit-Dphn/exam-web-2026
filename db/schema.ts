import { pgTable, serial, varchar, text, timestamp } from "drizzle-orm/pg-core";

export const listings = pgTable("listings", {
  id: serial("id").primaryKey(),

  title: varchar("title", { length: 255 }).notNull(),

  author: varchar("author", { length: 255 }).notNull(),

  summary: text("summary").notNull(),

  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export type Listing = typeof listings.$inferSelect;
