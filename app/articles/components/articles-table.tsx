"use client";

import { CalendarDays } from "lucide-react";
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
          <TableHead className="w-[48px]"></TableHead>
          <TableHead>Latest Articles</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {articles.map((article) => (
          <TableRow key={article.id} className="h-16">
            <TableCell className="text-center align-top py-4">
              <Link href={article.url}>
                {article.feed?.imageUrl ? (
                  <Image
                    src={article.feed.imageUrl}
                    alt={article.feed.title ?? "Feed"}
                    width={36}
                    height={36}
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

            <TableCell className="py-4">
              <div className="truncate mb-2 font-bold">
                {article.title || "Untitled"}
              </div>

              <div className="min-w-0 whitespace-normal wrap-break-words text-muted-foreground mb-4">
                {article.description}
              </div>

              <div className="text-xs text-muted-foreground flex justify-start gap-2">
                <CalendarDays className="h-4 w-4" />
                {article.publishedAt
                  ? formatGermanDateTime(article.publishedAt)
                  : "-"}
              </div>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
