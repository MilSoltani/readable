"use server";

import { getCurrentUser } from "@/lib/auth";
import { usersRepository } from "@/repositories/users.repository";

export async function getUserAction(): Promise<{
  id: string;
  email: string;
  name: string | null;
  isAdmin: boolean;
} | null> {
  const user = await getCurrentUser();
  if (!user) return null;

  const fullUser = await usersRepository.findUserById(user.sub);
  if (!fullUser) return null;

  return {
    id: fullUser.id,
    email: fullUser.email,
    name: fullUser.name,
    isAdmin: fullUser.isAdmin,
  };
}
