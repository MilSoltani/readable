"use server";

import bcrypt from "bcryptjs";
import { redirect } from "next/navigation";

import { getCurrentUser } from "@/lib/auth";
import { usersRepository } from "@/repositories/users.repository";
import { updatePasswordSchema } from "@/schemas/auth.schema";

export async function updatePasswordAction(
  _prevState: { success: boolean; message: string } | null,
  formData: FormData,
): Promise<{ success: boolean; message: string }> {
  const user = await getCurrentUser();
  if (!user || typeof user.sub !== "string") redirect("/auth/signin");

  const currentPassword = formData.get("currentPassword") as string;
  const newPassword = formData.get("newPassword") as string;

  const parsedData = updatePasswordSchema.safeParse({
    currentPassword,
    newPassword,
  });

  if (!parsedData.success) {
    return {
      success: false,
      message: "Invalid data",
    };
  }

  const dbUser = await usersRepository.findUserById(user.sub);
  if (!dbUser) {
    return {
      success: false,
      message: "User not found",
    };
  }

  const isValidPassword = await bcrypt.compare(
    parsedData.data.currentPassword,
    dbUser.password,
  );

  if (!isValidPassword) {
    return {
      success: false,
      message: "Current password is incorrect",
    };
  }

  await usersRepository.updatePassword(dbUser.id, parsedData.data.newPassword);

  return {
    success: true,
    message: "Password updated successfully",
  };
}
