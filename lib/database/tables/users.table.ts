import {
  boolean,
  snakeCase,
  timestamp,
  uuid,
  varchar,
} from "drizzle-orm/pg-core";

export const usersTable = snakeCase.table("users", {
  id: uuid().defaultRandom().primaryKey(),
  email: varchar({ length: 255 }).unique().notNull(),
  name: varchar({ length: 255 }).notNull(),
  password: varchar({ length: 255 }).notNull(),
  isAdmin: boolean().default(false).notNull(),
  newEmail: varchar({ length: 255 }),
  resetToken: varchar({ length: 255 }),
  resetTokenExpires: timestamp({ withTimezone: true }),
  emailConfirmToken: varchar({ length: 255 }),
  emailConfirmTokenExpires: timestamp({ withTimezone: true }),
  createdAt: timestamp({ withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp({ withTimezone: true })
    .defaultNow()
    .$onUpdate(() => new Date())
    .notNull(),
});
