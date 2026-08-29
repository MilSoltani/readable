"use server";

import { redirect } from "next/navigation";

import { usersRepository } from "@/repositories/users.repository";
import { resetPasswordSchema } from "@/schemas/auth.schema";

export async function resetPasswordAction(
  _prevState: { success: boolean; message: string } | null,
  formData: FormData,
): Promise<{ success: boolean; message: string }> {
  const token = formData.get("token") as string;
  const password = formData.get("password") as string;

  const parsedData = resetPasswordSchema.safeParse({
    token,
    password,
  });

  if (!parsedData.success) {
    return {
      success: false,
      message: "Invalid data",
    };
  }

  const user = await usersRepository.findUserByResetToken(
    parsedData.data.token,
  );

  if (!user || !user.resetTokenExpires || user.resetTokenExpires < new Date()) {
    return {
      success: false,
      message: "Invalid or expired token",
    };
  }

  await usersRepository.updatePassword(user.id, parsedData.data.password);
  await usersRepository.clearResetToken(user.email);

  redirect("/auth/signin");
}
