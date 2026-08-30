import type { Metadata } from "next";
import { getCurrentUser } from "@/lib/auth";
import FeedsPageClient from "./feeds-page-client";

export const metadata: Metadata = {
  title: "Feeds",
};

export default async function FeedsPage() {
  const user = await getCurrentUser();
  const currentUserId = user?.sub || "";

  return <FeedsPageClient currentUserId={currentUserId} />;
}
