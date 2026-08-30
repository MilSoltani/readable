"use client";

import { Pen, Trash } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { Feed } from "@/schemas/feeds.schema";
import { getInitials } from "@/util/get-initials";

interface FeedsTableProps {
  feeds: Feed[];
  loading: boolean;
  onDelete: (feed: Feed) => void;
  onUpdate: (feed: Feed) => void;
  currentUserId: string;
}

export function FeedsTable({
  feeds,
  loading,
  onDelete,
  onUpdate,
  currentUserId,
}: FeedsTableProps) {
  if (loading) {
    return <p>Loading...</p>;
  }

  return (
    <Table>
      <TableHeader className="bg-muted">
        <TableRow>
          <TableHead></TableHead>
          <TableHead>Title</TableHead>
          <TableHead>Description</TableHead>
          <TableHead className="text-right w-40 pe-3">Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {feeds.map((feed) => {
          const isOwner = feed.createdBy === currentUserId;

          return (
            <TableRow key={feed.id}>
              <TableCell className="w-16">
                <Avatar className="h-8 w-8">
                  {feed.imageUrl && (
                    <AvatarImage
                      src={feed.imageUrl}
                      alt={feed.title ?? "feed image"}
                    />
                  )}
                  <AvatarFallback className="text-sm">
                    {feed.title ? getInitials(feed.title) : "F"}
                  </AvatarFallback>
                </Avatar>
              </TableCell>

              <TableCell className="max-w-[300px] truncate">
                {feed.title || "Untitled"}
              </TableCell>
              <TableCell className="max-w-[400px] truncate">
                {feed.description || "-"}
              </TableCell>
              <TableCell className="text-right">
                <div className="flex gap-2 justify-end">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onUpdate(feed)}
                    disabled={!isOwner}
                    className={!isOwner ? "cursor-not-allowed" : ""}
                  >
                    <Pen className="size-3" />
                    Edit
                  </Button>

                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => onDelete(feed)}
                    disabled={!isOwner}
                    className={!isOwner ? "cursor-not-allowed" : ""}
                  >
                    <Trash className="size-3" />
                    Delete
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          );
        })}
      </TableBody>
    </Table>
  );
}
