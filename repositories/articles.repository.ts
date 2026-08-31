import { and, eq, getColumns } from "drizzle-orm";
import { database } from "@/lib/database";
import { articlesTable } from "@/lib/database/tables/articles.table";
import { feedsTable } from "@/lib/database/tables/feeds.table";
import { interactionsTable } from "@/lib/database/tables/interactions.table";
import { usersTable } from "@/lib/database/tables/users.table";
import type {
  Article,
  CreateArticlePayload,
  UpdateArticlePayload,
} from "@/schemas/articles.schema";

const articlesColumns = getColumns(articlesTable);

export const articlesRepository = {
  findAllArticles: async ({
    userId,
  }: {
    userId: string;
  }): Promise<Article[]> => {
    return database
      .select({
        ...articlesColumns,

        feed: {
          id: feedsTable.id,
          title: feedsTable.title,
          siteUrl: feedsTable.siteUrl,
          imageUrl: feedsTable.imageUrl,
        },

        interaction: {
          isRead: interactionsTable.isRead,
          isSaved: interactionsTable.isSaved,
          rating: interactionsTable.rating,
        },
      })
      .from(articlesTable)
      .leftJoin(feedsTable, eq(articlesTable.feedId, feedsTable.id))
      .leftJoin(
        interactionsTable,
        and(
          eq(articlesTable.id, interactionsTable.articleId),
          eq(interactionsTable.userId, userId),
        ),
      );
  },

  findArticleById: async (id: string): Promise<Article | null> => {
    const [article] = await database
      .select()
      .from(articlesTable)
      .where(eq(articlesTable.id, id))
      .limit(1);

    return article;
  },

  findArticleByGuid: async (
    feedId: string,
    guid: string,
  ): Promise<Article | null> => {
    const [article] = await database
      .select()
      .from(articlesTable)
      .where(
        and(eq(articlesTable.feedId, feedId), eq(articlesTable.guid, guid)),
      )
      .limit(1);

    return article;
  },

  createArticle: async (data: CreateArticlePayload): Promise<Article> => {
    const existingArticle = await articlesRepository.findArticleByGuid(
      data.feedId,
      data.guid,
    );

    if (existingArticle) {
      throw new Error("Article already exists");
    }

    const [article] = await database
      .insert(articlesTable)
      .values({
        feedId: data.feedId,
        guid: data.guid,
        url: data.url,
        title: data.title,
        description: data.description,
        content: data.content,
        author: data.author,
        publishedAt: data.publishedAt,
      })
      .returning();

    return article;
  },

  updateArticle: async (
    id: string,
    data: UpdateArticlePayload,
  ): Promise<Article | null> => {
    const [article] = await database
      .update(articlesTable)
      .set(data)
      .where(eq(articlesTable.id, id))
      .returning();

    return article;
  },

  deleteArticle: async (id: string): Promise<Article | null> => {
    const [article] = await database
      .delete(articlesTable)
      .where(eq(articlesTable.id, id))
      .returning();

    return article;
  },
};
