import { and, eq } from "drizzle-orm";
import { database } from "@/lib/database";
import { interactionsTable } from "@/lib/database/tables/interactions.table";
import type {
  Interaction,
  UpdateInteractionPayload,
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

  upsertInteraction: async (
    userId: string,
    articleId: string,
    data: UpdateInteractionPayload,
  ): Promise<Interaction> => {
    const [interaction] = await database
      .insert(interactionsTable)
      .values({
        userId,
        articleId,
        isRead: data.isRead ?? false,
        isSaved: data.isSaved ?? false,
        rating: data.rating ?? null,
      })
      .onConflictDoUpdate({
        target: [interactionsTable.userId, interactionsTable.articleId],
        set: {
          ...(data.isRead !== undefined && {
            isRead: data.isRead,
          }),
          ...(data.isSaved !== undefined && {
            isSaved: data.isSaved,
          }),
          ...(data.rating !== undefined && {
            rating: data.rating,
          }),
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
