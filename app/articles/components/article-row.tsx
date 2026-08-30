"use client";

import { ArrowLeft, CalendarDays } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader } from "@/components/ui/sheet";
import { TableCell, TableRow } from "@/components/ui/table";
import type { Article } from "@/schemas/articles.schema";
import { formatGermanDateTime } from "@/util/format-date";
import { getInitials } from "@/util/get-initials";

export default function ArticleRow({ article }: { article: Article }) {
  const [sheetOpen, setSheetOpen] = useState(false);

  return (
    <TableRow key={article.id}>
      <TableCell className="p-0 align-top">
        <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
          <button
            type="button"
            className="flex items-start w-full text-left p-4 gap-4 hover:bg-muted/50 transition-colors cursor-pointer"
            onClick={() => setSheetOpen(true)}
          >
            <div className="shrink-0 w-9">
              {article.feed?.imageUrl ? (
                <Image
                  src={article.feed.imageUrl}
                  alt={article.feed.title ?? "Feed"}
                  width={36}
                  height={36}
                />
              ) : (
                <Avatar className="size-9 rounded-md">
                  <AvatarFallback className="rounded-md">
                    {article.feed?.title
                      ? getInitials(article.feed.title)
                      : "FF"}
                  </AvatarFallback>
                </Avatar>
              )}
            </div>

            <div className="flex-1 min-w-0">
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
            </div>
          </button>

          <SheetContent
            showCloseButton={false}
            side="bottom"
            className="h-[95vh]"
          >
            <SheetHeader>
              <div className="mb-4">
                <Button
                  variant="secondary"
                  size="lg"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSheetOpen(false);
                  }}
                >
                  <ArrowLeft className="mr-2 h-4 w-4" /> Go Back to list
                </Button>
              </div>
            </SheetHeader>

            <div className="mx-auto w-full max-w-prose">
              <div className="mb-8 text-2xl font-bold">
                <a href={article.url} target="_blank">
                  <h2>{article.title}</h2>
                </a>
              </div>

              {article.content && (
                <article
                  className="text-lg"
                  // biome-ignore lint/security/noDangerouslySetInnerHtml : already cleaned
                  dangerouslySetInnerHTML={{
                    __html: article.content,
                  }}
                />
              )}
            </div>
          </SheetContent>
        </Sheet>
      </TableCell>
    </TableRow>
  );
}
