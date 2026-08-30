import { z } from "zod";

export const feedSchema = z.object({
  id: z.uuid(),
  url: z.url(),
  title: z.string().nullable().optional(),
  description: z.string().nullable().optional(),
  siteUrl: z.url().nullable().optional(),
  imageUrl: z.url().nullable().optional(),
  createdBy: z.uuid().nullable().optional(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export const createFeedSchema = feedSchema.pick({
  url: true,
  title: true,
  description: true,
  siteUrl: true,
  imageUrl: true,
  createdBy: true,
});

export const updateFeedSchema = createFeedSchema
  .partial()
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field must be provided",
  });

export type Feed = z.infer<typeof feedSchema>;
export type CreateFeedPayload = z.infer<typeof createFeedSchema>;
export type UpdateFeedPayload = z.infer<typeof updateFeedSchema>;
