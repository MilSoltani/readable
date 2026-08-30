"use client";

import { Trash } from "lucide-react";
import { deleteFeedAction } from "@/actions/feed/feeds.action";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { Feed } from "@/schemas/feeds.schema";

interface DeleteFeedDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  feed: Feed | null;
  onSuccess: () => Promise<void>;
  currentUserId: string;
}

export function DeleteFeedDialog({
  open,
  onOpenChange,
  feed,
  onSuccess,
  currentUserId,
}: DeleteFeedDialogProps) {
  const handleClose = () => {
    onOpenChange(false);
  };

  const handleDelete = async () => {
    if (!feed) return;
    const result = await deleteFeedAction(feed.id);
    if (result.success) {
      handleClose();
      await onSuccess();
    }
  };

  const isNotOwner = feed?.createdBy !== currentUserId;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Delete Feed</DialogTitle>
          {feed && (
            <DialogDescription>
              Are you sure you want to delete{" "}
              <strong>{feed.title || feed.url}</strong>?
            </DialogDescription>
          )}
        </DialogHeader>
        <DialogFooter>
          <Button type="button" variant="outline" onClick={handleClose}>
            Cancel
          </Button>
          <Button
            type="button"
            variant="destructive"
            onClick={handleDelete}
            disabled={isNotOwner}
            className={isNotOwner ? "cursor-not-allowed" : ""}
          >
            <Trash /> Delete
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
