"use server";

import { redirect } from "next/navigation";

import { usersRepository } from "@/repositories/users.repository";
import { confirmEmailSchema } from "@/schemas/auth.schema";

export async function confirmEmailAction(
  _prevState: { success: boolean; message: string } | null,
  formData: FormData,
): Promise<{ success: boolean; message: string }> {
  const token = formData.get("token") as string;

  const parsedData = confirmEmailSchema.safeParse({ token });

  if (!parsedData.success) {
    return {
      success: false,
      message: "Invalid token",
    };
  }

  const user = await usersRepository.findUserByEmailConfirmToken(
    parsedData.data.token,
  );

  if (
    !user ||
    !user.emailConfirmTokenExpires ||
    user.emailConfirmTokenExpires < new Date()
  ) {
    return {
      success: false,
      message: "Invalid or expired token",
    };
  }

  await usersRepository.confirmEmailChange(user.id);

  redirect("/settings");
}
