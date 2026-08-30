"use server";

import { redirect } from "next/navigation";

import { generateAccessToken, setAuthCookies } from "@/lib/auth";
import { usersRepository } from "@/repositories/users.repository";
import type { AuthActionState } from "@/schemas/auth.schema";
import { createUserSchema } from "@/schemas/users.schema";

export async function signupAction(
  _prevState: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
  const name = formData.get("name") as string;
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  const parsedData = createUserSchema.safeParse({
    name,
    email,
    password,
  });

  if (!parsedData.success) {
    return {
      success: false,
      message: "Invalid registration data",
    };
  }

  const user = await usersRepository.createUser(parsedData.data);

  const accessToken = await generateAccessToken({
    sub: user.id,
    email: user.email,
    name: user.name,
    isAdmin: user.isAdmin,
  });

  await setAuthCookies(accessToken);

  redirect("/");
}
