import type { Metadata } from "next";
import { getCurrentUser } from "@/lib/auth";
import UsersPageClient from "./users-page-client";

export const metadata: Metadata = {
  title: "Users",
};

export default async function UsersPage() {
  const user = await getCurrentUser();
  const currentUserId = user?.sub || "";

  return <UsersPageClient currentUserId={currentUserId} />;
}
