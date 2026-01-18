import { text, pgTable, pgEnum, timestamp } from "drizzle-orm/pg-core";
import { createId } from '@paralleldrive/cuid2'

export const userRoleEnum = pgEnum('user_role', ['manager', 'customer'])

export const usersTable = pgTable("users", {
  id: text().$defaultFn(() => createId()).primaryKey(),
  name: text().notNull(),
  email: text().notNull().unique(),
  phone: text(),
  role: userRoleEnum().default('customer').notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});
