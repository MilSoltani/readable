"use client";

import { useCallback, useEffect, useState } from "react";
import { getAllArticlesAction } from "@/actions/feed/articles.action";
import type { Article } from "@/schemas/articles.schema";
import { ArticlesTable } from "./components/articles-table";

export default function ArticlesPageClient() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);

  const loadArticles = useCallback(async () => {
    setLoading(true);
    const result = await getAllArticlesAction();
    if (result.success && result.articles) {
      setArticles(result.articles);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    loadArticles();
  }, [loadArticles]);

  return <ArticlesTable articles={articles} loading={loading} />;
}
