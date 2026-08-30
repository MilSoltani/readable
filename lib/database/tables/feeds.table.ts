import { snakeCase, text, timestamp, uuid } from "drizzle-orm/pg-core";
import { usersTable } from "./users.table";

export const feedsTable = snakeCase.table("feeds", {
  id: uuid().defaultRandom().primaryKey(),

  url: text().notNull().unique(),
  title: text(),
  description: text(),
  siteUrl: text(),
  imageUrl: text(),

  createdBy: uuid().references(() => usersTable.id),
  createdAt: timestamp({ withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp({ withTimezone: true })
    .defaultNow()
    .$onUpdate(() => new Date())
    .notNull(),
});
