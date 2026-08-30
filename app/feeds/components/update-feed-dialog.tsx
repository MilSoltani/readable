"use client";

import { Save } from "lucide-react";
import { useEffect, useState } from "react";
import { updateFeedAction } from "@/actions/feed/feeds.action";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { Feed } from "@/schemas/feeds.schema";

interface UpdateFeedDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  feed: Feed | null;
  onSuccess: () => Promise<void>;
  currentUserId: string;
}

export function UpdateFeedDialog({
  open,
  onOpenChange,
  feed,
  onSuccess,
  currentUserId,
}: UpdateFeedDialogProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [siteUrl, setSiteUrl] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (feed) {
      setTitle(feed.title || "");
      setDescription(feed.description || "");
      setSiteUrl(feed.siteUrl || "");
    }
  }, [feed]);

  const handleClose = () => {
    setTitle("");
    setDescription("");
    setSiteUrl("");
    setError("");
    onOpenChange(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!feed) return;

    setIsLoading(true);
    setError("");

    const result = await updateFeedAction(feed.id, {
      title: title || null,
      description: description || null,
      siteUrl: siteUrl || null,
    });

    if (result.success) {
      handleClose();
      await onSuccess();
    } else {
      setError(result.message || "Failed to update feed");
    }
    setIsLoading(false);
  };

  const isNotOwner = feed?.createdBy !== currentUserId;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Edit Feed</DialogTitle>
          {feed && (
            <DialogDescription>
              Edit details for <strong>{feed.title || feed.url}</strong>
            </DialogDescription>
          )}
        </DialogHeader>

        <form onSubmit={handleSubmit}>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="title">Title</Label>
              <Input
                id="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Feed title"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Input
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Feed description"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="siteUrl">Site URL</Label>
              <Input
                id="siteUrl"
                type="url"
                value={siteUrl}
                onChange={(e) => setSiteUrl(e.target.value)}
                placeholder="https://example.com"
              />
            </div>
            {error && <p className="text-red-500 text-sm">{error}</p>}
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={handleClose}>
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isLoading || isNotOwner}
              className={isNotOwner ? "cursor-not-allowed" : ""}
            >
              <Save className="size-3" /> {isLoading ? "Updating..." : "Update"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
