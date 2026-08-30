"use server";

import { revalidatePath } from "next/cache";
import { usersRepository } from "@/repositories/users.repository";
import {
  createUserSchema,
  type User,
  updateUserSchema,
} from "@/schemas/users.schema";

export type UserActionResponse = {
  success: boolean;
  message?: string;
  user?: User;
  users?: User[];
};

export async function getAllUsersAction(): Promise<UserActionResponse> {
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

export async function createUserAction(
  _prevState: UserActionResponse | null,
  formData: FormData,
): Promise<UserActionResponse> {
  try {
    const parsedData = createUserSchema.safeParse({
      email: formData.get("email"),
      name: formData.get("name"),
      password: formData.get("password"),
    });

    if (!parsedData.success) {
      return {
        success: false,
        message: "Invalid user data",
      };
    }

    const user = await usersRepository.createUser(parsedData.data);
    revalidatePath("/admin/users");

    return {
      success: true,
      user,
      message: "User created successfully",
    };
  } catch (_error) {
    return {
      success: false,
      message:
        _error instanceof Error ? _error.message : "Failed to create user",
    };
  }
}

export async function updateUserAction(
  id: string,
  _prevState: UserActionResponse | null,
  formData: FormData,
): Promise<UserActionResponse> {
  try {
    const parsedData = updateUserSchema.safeParse({
      email: formData.get("email"),
      name: formData.get("name"),
      isAdmin: formData.get("isAdmin"),
    });

    if (!parsedData.success) {
      return {
        success: false,
        message: "Invalid user data",
      };
    }

    const user = await usersRepository.updateUser(id, parsedData.data);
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
      message: "User updated successfully",
    };
  } catch (_error) {
    return {
      success: false,
      message:
        _error instanceof Error ? _error.message : "Failed to update user",
    };
  }
}

export async function toggleAdminAction(
  id: string,
  isAdmin: boolean,
): Promise<UserActionResponse> {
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
