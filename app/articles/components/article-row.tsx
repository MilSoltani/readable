"use client";

import { ArrowDown, CalendarDays } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader } from "@/components/ui/sheet";
import { TableCell, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { Article } from "@/schemas/articles.schema";
import { formatGermanDateTime } from "@/util/format-date";
import { getInitials } from "@/util/get-initials";

export default function ArticleRow({ article }: { article: Article }) {
  const [sheetOpen, setSheetOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = sheetOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [sheetOpen]);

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
            className="h-[98vh] flex flex-col"
          >
            <SheetHeader className="shrink-0">
              <div className="text-end">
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
