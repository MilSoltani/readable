"use client";

import { Plus } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { getAllFeedsAction } from "@/actions/feed/feeds.action";
import { Button } from "@/components/ui/button";
import type { Feed } from "@/schemas/feeds.schema";
import { CreateFeedDialog } from "./components/create-feed-dialog";
import { DeleteFeedDialog } from "./components/delete-feed-dialog";
import { FeedsTable } from "./components/feeds-table";
import { UpdateFeedDialog } from "./components/update-feed-dialog";

interface FeedsPageClientProps {
  currentUserId: string;
}

export default function FeedsPageClient({
  currentUserId,
}: FeedsPageClientProps) {
  const [feeds, setFeeds] = useState<Feed[]>([]);
  const [loading, setLoading] = useState(true);

  const [selectedFeed, setSelectedFeed] = useState<Feed | null>(null);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [isUpdateDialogOpen, setIsUpdateDialogOpen] = useState(false);

  const loadFeeds = useCallback(async () => {
    setLoading(true);
    const result = await getAllFeedsAction();
    if (result.success && result.feeds) {
      setFeeds(result.feeds);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    loadFeeds();
  }, [loadFeeds]);

  const handleOpenDeleteDialog = (feed: Feed) => {
    setSelectedFeed(feed);
    setIsDeleteDialogOpen(true);
  };

  const handleOpenUpdateDialog = (feed: Feed) => {
    setSelectedFeed(feed);
    setIsUpdateDialogOpen(true);
  };

  const handleOpenCreateDialog = () => {
    setIsCreateDialogOpen(true);
  };

  return (
    <>
      <div className="flex justify-end">
        <Button onClick={handleOpenCreateDialog}>
          <Plus />
          Add Feed
        </Button>
      </div>

      <FeedsTable
        feeds={feeds}
        loading={loading}
        onDelete={handleOpenDeleteDialog}
        onUpdate={handleOpenUpdateDialog}
        currentUserId={currentUserId}
      />

      <CreateFeedDialog
        open={isCreateDialogOpen}
        onOpenChange={setIsCreateDialogOpen}
        onSuccess={loadFeeds}
      />

      <UpdateFeedDialog
        open={isUpdateDialogOpen}
        onOpenChange={setIsUpdateDialogOpen}
        feed={selectedFeed}
        onSuccess={loadFeeds}
        currentUserId={currentUserId}
      />

      <DeleteFeedDialog
        open={isDeleteDialogOpen}
        onOpenChange={setIsDeleteDialogOpen}
        feed={selectedFeed}
        onSuccess={loadFeeds}
        currentUserId={currentUserId}
      />
    </>
  );
}
