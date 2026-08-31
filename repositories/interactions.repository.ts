import { and, eq } from "drizzle-orm";
import { database } from "@/lib/database";
import { interactionsTable } from "@/lib/database/tables/interactions.table";
import type {
  CreateInteractionPayload,
  Interaction,
} from "@/schemas/interactions.schema";

export const interactionsRepository = {
  findInteractionByArticleId: async (
    userId: string,
    articleId: string,
  ): Promise<Interaction | null> => {
    const [interaction] = await database
      .select()
      .from(interactionsTable)
      .where(
        and(
          eq(interactionsTable.userId, userId),
          eq(interactionsTable.articleId, articleId),
        ),
      )
      .limit(1);

    return interaction ?? null;
  },

  createInteraction: async (
    userId: string,
    data: CreateInteractionPayload,
  ): Promise<Interaction> => {
    const [interaction] = await database
      .insert(interactionsTable)
      .values({
        userId,
        articleId: data.articleId,
        isRead: data.isRead,
        isSaved: data.isSaved,
        rating: data.rating,
      })
      .onConflictDoUpdate({
        target: [interactionsTable.userId, interactionsTable.articleId],
        set: {
          isRead: data.isRead,
          isSaved: data.isSaved,
          rating: data.rating,
          updatedAt: new Date(),
        },
      })
      .returning();

    return interaction;
  },

  deleteInteraction: async (
    userId: string,
    articleId: string,
  ): Promise<Interaction | null> => {
    const [interaction] = await database
      .delete(interactionsTable)
      .where(
        and(
          eq(interactionsTable.userId, userId),
          eq(interactionsTable.articleId, articleId),
        ),
      )
      .returning();

    return interaction ?? null;
  },
};
