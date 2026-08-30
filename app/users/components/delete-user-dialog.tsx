"use client";

import { Trash } from "lucide-react";
import { deleteUserAction } from "@/actions/admin/users.action";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { User } from "@/schemas/users.schema";

interface DeleteUserDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  user: User | null;
  onSuccess: () => Promise<void>;
  currentUserId: string;
}

export function DeleteUserDialog({
  open,
  onOpenChange,
  user,
  onSuccess,
  currentUserId,
}: DeleteUserDialogProps) {
  const handleClose = () => {
    onOpenChange(false);
  };

  const handleDelete = async () => {
    if (!user) return;
    const result = await deleteUserAction(user.id);
    if (result.success) {
      handleClose();
      await onSuccess();
    }
  };

  const isCurrentUser = user?.id === currentUserId;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Delete User</DialogTitle>
          {user && (
            <DialogDescription>
              Are you sure you want to delete <strong>{user.name}</strong>?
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
            disabled={isCurrentUser}
            className={isCurrentUser ? "cursor-not-allowed" : ""}
          >
            <Trash className="size-3" />
            Delete
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
