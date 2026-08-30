"use client";

import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { Article } from "@/schemas/articles.schema";
import ArticleRow from "./article-row";

interface ArticlesTableProps {
  articles: Article[];
  loading: boolean;
}

export function ArticlesTable({ articles, loading }: ArticlesTableProps) {
  if (loading) {
    return <p>Loading...</p>;
  }

  return (
    <Table>
      <TableHeader className="bg-muted">
        <TableRow>
          <TableHead className="w-[48px]"></TableHead>
          <TableHead>Latest Articles</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {articles.map((article) => (
          <ArticleRow key={article.id} article={article} />
        ))}
      </TableBody>
    </Table>
  );
}
