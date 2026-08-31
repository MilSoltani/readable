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
  articleId: true,
  isRead: true,
  isSaved: true,
  rating: true,
});

export const updateInteractionSchema = createInteractionSchema
  .omit({
    articleId: true,
  })
  .partial()
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field must be provided",
  });

export type Interaction = z.infer<typeof interactionSchema>;
export type CreateInteractionPayload = z.infer<typeof createInteractionSchema>;
export type UpdateInteractionPayload = z.infer<typeof updateInteractionSchema>;
