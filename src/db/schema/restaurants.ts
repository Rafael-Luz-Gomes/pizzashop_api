import { text, pgTable, pgEnum, timestamp } from "drizzle-orm/pg-core";
import { createId } from '@paralleldrive/cuid2'

export const restaurant = pgTable("restaurants", {
  id: text().$defaultFn(() => createId()).primaryKey(),
  name: text().notNull(),
  description: text(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});