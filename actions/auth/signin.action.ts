"use server";

import bcrypt from "bcryptjs";

import { generateAccessToken, setAuthCookies } from "@/lib/auth";
import { usersRepository } from "@/repositories/users.repository";
import {
  type AuthResponse,
  signinCredentialsSchema,
} from "@/schemas/auth.schema";

export async function signinAction(
  _prevState: AuthResponse | null,
  formData: FormData,
): Promise<AuthResponse> {
  const parsedCredentials = signinCredentialsSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!parsedCredentials.success) {
    return {
      success: false,
      message: "Invalid email or password format",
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
    name: user.name,
    isAdmin: user.isAdmin,
  });

  await setAuthCookies(accessToken);

  return {
    success: true,
    message: "Logged in successfully",
  };
}
