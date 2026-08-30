"use client";

import Image from "next/image";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { Article } from "@/schemas/articles.schema";
import { formatGermanDateTime } from "@/util/format-date";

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
          <TableHead>Title</TableHead>
          <TableHead className="w-[150px]">Published At</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {articles.map((article) => (
          <TableRow key={article.id} className="h-16">
            <TableCell className="max-w-[300px] truncate">
              {article.title || "Untitled"}
            </TableCell>
            <TableCell className="max-w-[150px] truncate">
              {article.publishedAt
                ? formatGermanDateTime(article.publishedAt)
                : "-"}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
