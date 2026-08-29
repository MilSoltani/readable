"use server";

import { z } from "zod";
import { generateAccessToken, setAuthCookies } from "@/lib/auth";
import { usersRepository } from "@/repositories/users.repository";
import {
  type CreateUserPayload,
  createUserSchema,
} from "@/schemas/users.schema";

export async function signupAction(data: CreateUserPayload) {
  try {
    const parsedData = createUserSchema.safeParse(data);

    if (!parsedData.success) {
      return {
        success: false,
        message: z.flattenError(parsedData.error),
      };
    }

    const user = await usersRepository.createUser(parsedData.data);

    const accessToken = await generateAccessToken({
      sub: user.id,
      email: user.email,
    });

    await setAuthCookies(accessToken);

    const { password: _, ...sanitizedUser } = user;

    return {
      success: true,
      message: "User registered successfully",
      user: sanitizedUser,
    };
  } catch (error) {
    return {
      success: false,
      message: error instanceof Error ? error.message : "Registration failed",
    };
  }
}
