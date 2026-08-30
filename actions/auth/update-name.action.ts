"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { requireAuth } from "@/lib/auth";
import { usersRepository } from "@/repositories/users.repository";

const updateNameSchema = z.object({
  name: z.string().min(1).max(255),
});

export async function updateNameAction(
  _prevState: { success: boolean; message: string } | null,
  formData: FormData,
): Promise<{ success: boolean; message: string }> {
  const user = await requireAuth();

  const name = formData.get("name") as string;

  const parsedData = updateNameSchema.safeParse({
    name,
  });

  if (!parsedData.success) {
    return {
      success: false,
      message: "Name must be between 1 and 255 characters",
    };
  }

  const dbUser = await usersRepository.findUserById(user.sub);
  if (!dbUser) {
    return {
      success: false,
      message: "User not found",
    };
  }

  await usersRepository.updateUser(dbUser.id, { name: parsedData.data.name });

  return {
    success: true,
    message: "Name updated successfully",
  };
}
