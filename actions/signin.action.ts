"use server";

import bcrypt from "bcryptjs";
import { z } from "zod";
import { generateAccessToken, setAuthCookies } from "@/lib/auth";
import { usersRepository } from "@/repositories/users.repository";
import {
  type SigninCredentials,
  signinCredentialsSchema,
} from "@/schemas/auth.schema";

export async function signinAction(signCredentials: SigninCredentials) {
  try {
    const parsedCredentials =
      signinCredentialsSchema.safeParse(signCredentials);

    if (!parsedCredentials.success) {
      return {
        success: false,
        message: z.flattenError(parsedCredentials.error),
      };
    }

    const user = await usersRepository.findUserByEmail(
      parsedCredentials.data.email,
    );

    if (!user) {
      return {
        success: false,
        message: "Invalid credentials",
      };
    }

    const isValidPassword = await bcrypt.compare(
      parsedCredentials.data.password,
      user.password,
    );

    if (!isValidPassword) {
      return {
        success: false,
        message: "Invalid credentials",
      };
    }

    const accessToken = await generateAccessToken({
      sub: user.id,
      email: user.email,
    });

    await setAuthCookies(accessToken);

    const { password, ...sanitizedUser } = user;

    return {
      success: true,
      message: "Login successful",
      user: sanitizedUser,
    };
  } catch {
    return {
      success: false,
      message: "Login failed",
    };
  }
}
