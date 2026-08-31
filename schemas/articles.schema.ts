import { z } from "zod";
import { feedSchema } from "./feeds.schema";
import { interactionSchema } from "./interactions.schema";

export const articleSchema = z.object({
  id: z.uuid(),
  feedId: z.uuid(),
  guid: z.string(),
  url: z.url(),
  title: z.string(),
  description: z.string().nullable().optional(),
  content: z.string().nullable().optional(),
  extractedContent: z.string().nullable().optional(),
  author: z.string().nullable().optional(),
  publishedAt: z.date().nullable().optional(),
  createdAt: z.date(),
  feed: feedSchema
    .pick({ id: true, title: true, siteUrl: true, imageUrl: true })
    .nullable()
    .optional(),
  interaction: interactionSchema
    .pick({
      isRead: true,
      isSaved: true,
      rating: true,
    })
    .nullable()
    .optional(),
});

export const createArticleSchema = articleSchema.pick({
  feedId: true,
  guid: true,
  url: true,
  title: true,
  description: true,
  content: true,
  extractedContent: true,
  author: true,
  publishedAt: true,
});

export const updateArticleSchema = createArticleSchema
  .omit({
    feedId: true,
    guid: true,
  })
  .partial()
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field must be provided",
  });

export type Article = z.infer<typeof articleSchema>;
export type CreateArticlePayload = z.infer<typeof createArticleSchema>;
export type UpdateArticlePayload = z.infer<typeof updateArticleSchema>;
