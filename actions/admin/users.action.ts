"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth";
import { usersRepository } from "@/repositories/users.repository";
import type { User } from "@/schemas/users.schema";

export type UserActionResponse = {
  success: boolean;
  message?: string;
  user?: User;
  users?: User[];
};

export async function getAllUsersAction(): Promise<UserActionResponse> {
  await requireAdmin();
  try {
    const users = await usersRepository.findAllUsers();
    return {
      success: true,
      users,
    };
  } catch (_error) {
    return {
      success: false,
      message: "Failed to fetch users",
    };
  }
}

export async function toggleAdminAction(
  id: string,
  isAdmin: boolean,
): Promise<UserActionResponse> {
  const admin = await requireAdmin();
  if (admin.sub === id) {
    return {
      success: false,
      message: "Cannot modify your own admin status",
    };
  }
  try {
    const user = await usersRepository.updateUser(id, { isAdmin });
    revalidatePath("/admin/users");

    if (!user) {
      return {
        success: false,
        message: "User not found",
      };
    }

    return {
      success: true,
      user,
      message: "User admin status updated successfully",
    };
  } catch (_error) {
    return {
      success: false,
      message:
        _error instanceof Error
          ? _error.message
          : "Failed to update admin status",
    };
  }
}

export async function deleteUserAction(
  id: string,
): Promise<UserActionResponse> {
  const admin = await requireAdmin();
  if (admin.sub === id) {
    return {
      success: false,
      message: "Cannot delete your own account",
    };
  }
  try {
    const user = await usersRepository.deleteUser(id);
    revalidatePath("/admin/users");

    if (!user) {
      return {
        success: false,
        message: "User not found",
      };
    }

    return {
      success: true,
      user,
      message: "User deleted successfully",
    };
  } catch (_error) {
    return {
      success: false,
      message:
        _error instanceof Error ? _error.message : "Failed to delete user",
    };
  }
}
