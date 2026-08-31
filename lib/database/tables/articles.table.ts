import { snakeCase, text, timestamp, unique, uuid } from "drizzle-orm/pg-core";
import { feedsTable } from "./feeds.table";

export const articlesTable = snakeCase.table(
  "articles",
  {
    id: uuid().defaultRandom().primaryKey(),

    feedId: uuid()
      .notNull()
      .references(() => feedsTable.id, { onDelete: "cascade" }),

    guid: text().notNull(),
    url: text().notNull(),
    title: text().notNull(),
    description: text(),
    content: text(),
    extractedContent: text(),
    author: text(),

    publishedAt: timestamp({ withTimezone: true }),
    createdAt: timestamp({ withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [unique().on(table.feedId, table.guid)],
);
