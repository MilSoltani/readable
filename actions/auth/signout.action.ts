"use server";

import { clearAuthCookies } from "@/lib/auth";

export async function logoutAction() {
  try {
    await clearAuthCookies();

    return {
      success: true,
      message: "Logged out successfully",
    };
  } catch (error) {
    return {
      success: false,
      message: error instanceof Error ? error.message : "Logout failed",
    };
  }
}
