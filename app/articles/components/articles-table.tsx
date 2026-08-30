"use client";

import Image from "next/image";
import Link from "next/link";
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
import { getInitials } from "@/util/get-initials";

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
          <TableHead className="w-[40px]"></TableHead>
          <TableHead>Title</TableHead>
          <TableHead className="w-[150px]">Published At</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {articles.map((article) => (
          <TableRow key={article.id} className="h-16">
            <TableCell>
              <Link href={article.url}>
                {article.feed?.imageUrl ? (
                  <Image
                    src={article.feed.imageUrl}
                    alt={article.feed.title ?? "Feed"}
                    width={28}
                    height={28}
                  />
                ) : (
                  <Avatar className="size-7 rounded-md">
                    <AvatarFallback className="rounded-md">
                      {article.feed?.title
                        ? getInitials(article.feed.title)
                        : "FF"}
                    </AvatarFallback>
                  </Avatar>
                )}
              </Link>
            </TableCell>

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
