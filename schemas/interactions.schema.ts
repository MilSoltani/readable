import { z } from "zod";

export const interactionSchema = z.object({
  userId: z.uuid(),
  articleId: z.uuid(),
  isRead: z.boolean(),
  isSaved: z.boolean(),
  rating: z.number().int().min(1).max(5).nullable(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export const createInteractionSchema = interactionSchema.pick({
  userId: true,
  articleId: true,
  isRead: true,
  isSaved: true,
  rating: true,
});

export type Interaction = z.infer<typeof interactionSchema>;
export type CreateInteractionPayload = z.infer<typeof createInteractionSchema>;
