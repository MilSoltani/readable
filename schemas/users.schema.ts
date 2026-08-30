import { z } from "zod";

export const userSchema = z.object({
  id: z.uuid(),
  email: z.email().max(255),
  name: z.string().min(1).max(255),
  password: z.string().min(8),
  isAdmin: z.boolean().default(false),
  newEmail: z.string().email().max(255).nullable().optional(),
  resetToken: z.string().nullable().optional(),
  resetTokenExpires: z.date().nullable().optional(),
  emailConfirmToken: z.string().nullable().optional(),
  emailConfirmTokenExpires: z.date().nullable().optional(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export const createUserSchema = userSchema.pick({
  email: true,
  name: true,
  password: true,
  isAdmin: true,
});

export const updateUserSchema = createUserSchema
  .partial()
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field must be provided",
  });

export type User = z.infer<typeof userSchema>;
export type CreateUserPayload = z.infer<typeof createUserSchema>;
export type UpdateUserPayload = z.infer<typeof updateUserSchema>;
