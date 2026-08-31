import {
  boolean,
  integer,
  snakeCase,
  timestamp,
  unique,
  uuid,
} from "drizzle-orm/pg-core";
import { articlesTable } from "./articles.table";
import { usersTable } from "./users.table";

export const interactionsTable = snakeCase.table(
  "interactions",
  {
    userId: uuid()
      .notNull()
      .references(() => usersTable.id, { onDelete: "cascade" }),

    articleId: uuid()
      .notNull()
      .references(() => articlesTable.id, { onDelete: "cascade" }),

    isRead: boolean().default(false).notNull(),
    isSaved: boolean().default(false).notNull(),

    rating: integer(),

    createdAt: timestamp({ withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp({ withTimezone: true })
      .defaultNow()
      .$onUpdate(() => new Date())
      .notNull(),
  },
  (table) => [unique().on(table.userId, table.articleId)],
);
