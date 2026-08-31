"use client";

import { ArrowDown, Bookmark, CalendarDays, Eye, EyeOff } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { upsertInteractionAction } from "@/actions/feed/interactions.action";
import { Rating } from "@/components/rating";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader } from "@/components/ui/sheet";
import { TableCell, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";
import type { Article } from "@/schemas/articles.schema";
import { formatGermanDateTime } from "@/util/format-date";
import { getInitials } from "@/util/get-initials";

export default function ArticleRow({ article }: { article: Article }) {
  const [sheetOpen, setSheetOpen] = useState(false);
  const [isRead, setIsRead] = useState(article.interaction?.isRead ?? false);
  const [isSaved, setIsSaved] = useState(article.interaction?.isSaved ?? false);
  const [rating, setRating] = useState(article.interaction?.rating);

  useEffect(() => {
    document.body.style.overflow = sheetOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [sheetOpen]);

  async function upsertInteraction({
    isRead,
    isSaved,
    rating,
  }: {
    isRead?: boolean;
    isSaved?: boolean;
    rating?: number | null;
  }) {
    setSheetOpen(true);
    await upsertInteractionAction(article.id, { isRead, isSaved, rating });
  }

  return (
    <TableRow key={article.id} className={cn(isRead ? "bg-muted" : "")}>
      <TableCell className="p-0 align-top">
        <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
          <button
            type="button"
            className="flex items-start w-full text-left p-4 gap-4 hover:bg-muted/50 transition-colors cursor-pointer"
            onClick={() => {
              upsertInteraction({ isRead: true });
              setIsRead(true);
            }}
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

            <div className="min-w-0 flex-1">
              <div
                className={cn(
                  "mb-2 truncate",
                  isRead ? "font-medium text-muted-foreground" : "font-bold",
                )}
              >
                {article.title || "Untitled"}
              </div>

              <div className="mb-4 min-w-0 wrap-break-words text-sm text-muted-foreground">
                {article.description}
              </div>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-muted-foreground">
                <div className="flex items-center gap-1.5">
                  <CalendarDays className="size-3.5" />
                  <span>
                    {article.publishedAt
                      ? formatGermanDateTime(article.publishedAt)
                      : "-"}
                  </span>
                </div>

                {isSaved && (
                  <div className="flex items-center gap-1.5 text-blue-400">
                    <Bookmark className="size-3.5 fill-current" />
                    <span>Saved</span>
                  </div>
                )}

                <div className="ms-auto">
                  {rating && rating > 0 && (
                    <Rating
                      value={rating}
                      onChange={(rating: number | null) => {
                        upsertInteraction({ rating });
                        setRating(rating);
                      }}
                      disabled={true}
                    />
                  )}
                </div>
              </div>
            </div>
          </button>

          <SheetContent
            showCloseButton={false}
            side="bottom"
            className="h-[98vh] flex flex-col"
          >
            <SheetHeader className="shrink-0">
              <div className="flex flex-row justify-between gap-2">
                <div className="flex flex-row justify-start gap-4 items-center">
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation();

                      const nextIsSaved = !isSaved;
                      upsertInteraction({ isSaved: nextIsSaved });
                      setIsSaved(nextIsSaved);
                    }}
                  >
                    <Bookmark
                      className={
                        isSaved ? "fill-current text-blue-400" : "text-blue-400"
                      }
                    />
                    {isSaved ? "Saved" : "Save"}
                  </Button>

                  <Button
                    variant={isRead ? "secondary" : "ghost"}
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation();

                      const nextIsRead = !isRead;
                      upsertInteraction({ isRead: nextIsRead });
                      setIsRead(nextIsRead);
                    }}
                  >
                    {isRead ? <EyeOff /> : <Eye />}
                    {isRead ? "Mark unread" : "Mark read"}
                  </Button>

                  <Rating
                    className="ms-2"
                    value={rating}
                    onChange={(rating: number | null) => {
                      upsertInteraction({ rating });
                      setRating(rating);
                    }}
                  />
                </div>

                <div className="flex flex-row justify-end gap-2">
                  <Button
                    variant="secondary"
                    size="default"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSheetOpen(false);
                    }}
                  >
                    <ArrowDown className="h-4 w-4" />
                    Back to Articles
                  </Button>
                </div>
              </div>
            </SheetHeader>

            <div className="min-h-0 flex-1 overflow-y-auto">
              <div className="mx-auto w-full max-w-prose pb-8">
                <div className="mb-8 text-2xl font-bold">
                  <a href={article.url} target="_blank">
                    <h2>{article.title}</h2>
                  </a>
                </div>

                <Tabs defaultValue="extractedContentTab">
                  <TabsList className="my-2">
                    <TabsTrigger value="extractedContentTab">
                      Extracted Content
                    </TabsTrigger>
                    <TabsTrigger value="feedContentTab">
                      Feed Content
                    </TabsTrigger>
                  </TabsList>

                  <TabsContent value="extractedContentTab">
                    {article.extractedContent && (
                      <article
                        className="text-lg"
                        // biome-ignore lint/security/noDangerouslySetInnerHtml : already cleaned
                        dangerouslySetInnerHTML={{
                          __html: article.extractedContent,
                        }}
                      />
                    )}
                  </TabsContent>

                  <TabsContent value="feedContentTab">
                    {article.content && (
                      <article
                        className="text-lg"
                        // biome-ignore lint/security/noDangerouslySetInnerHtml : already cleaned
                        dangerouslySetInnerHTML={{
                          __html: article.content,
                        }}
                      />
                    )}
                  </TabsContent>
                </Tabs>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </TableCell>
    </TableRow>
  );
}
