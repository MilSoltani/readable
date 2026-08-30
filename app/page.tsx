import type { Metadata } from "next";
import ArticlesPageClient from "./articles/articles-page-client";

export const metadata: Metadata = {
  title: "Dashboard",
};

export default function Dashboard() {
  return <ArticlesPageClient />;
}
