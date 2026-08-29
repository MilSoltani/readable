import { z } from "zod";
import { userSchema } from "./users.schema";

export const signinCredentialsSchema = z.object({
  email: z.email(),
  password: z.string(),
});

export const authResponseSchema = z.object({
  success: z.boolean(),
  message: z.string(),
  user: userSchema.omit({ password: true }).optional(),
});

export type SigninCredentials = z.infer<typeof signinCredentialsSchema>;
export type AuthResponse = z.infer<typeof authResponseSchema>;

export type AuthActionState = AuthResponse | null;
