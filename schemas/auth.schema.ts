import { z } from "zod";
import { userSchema } from "./users.schema";

export const signinCredentialsSchema = z.object({
  email: z.email(),
  password: z.string(),
});

export const forgotPasswordSchema = z.object({
  email: z.email(),
});

export const resetPasswordSchema = z.object({
  token: z.string(),
  password: z.string().min(8),
});

export const updatePasswordSchema = z.object({
  currentPassword: z.string(),
  newPassword: z.string().min(8),
});

export const updateEmailSchema = z.object({
  currentPassword: z.string(),
  newEmail: z.email().max(255),
});

export const confirmEmailSchema = z.object({
  token: z.string(),
});

export const authResponseSchema = z.object({
  success: z.boolean(),
  message: z.string(),
  user: userSchema.omit({ password: true }).optional(),
});

export type SigninCredentials = z.infer<typeof signinCredentialsSchema>;
export type ForgotPasswordPayload = z.infer<typeof forgotPasswordSchema>;
export type ResetPasswordPayload = z.infer<typeof resetPasswordSchema>;
export type AuthResponse = z.infer<typeof authResponseSchema>;

export type AuthActionState = AuthResponse | null;
