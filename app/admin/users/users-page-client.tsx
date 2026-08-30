"use client";

import { useCallback, useEffect, useState } from "react";
import {
  getAllUsersAction,
  toggleAdminAction,
} from "@/actions/admin/users.action";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { User } from "@/schemas/users.schema";
import { DeleteUserDialog } from "./components/delete-user-dialog";
import { UsersTable } from "./components/users-table";

interface UsersPageClientProps {
  currentUserId: string;
}

export default function UsersPageClient({
  currentUserId,
}: UsersPageClientProps) {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);

  const loadUsers = useCallback(async () => {
    setLoading(true);
    const result = await getAllUsersAction();
    if (result.success && result.users) {
      setUsers(result.users);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    loadUsers();
  }, [loadUsers]);

  const handleOpenDeleteDialog = (user: User) => {
    setSelectedUser(user);
    setIsDeleteDialogOpen(true);
  };

  const handleToggleAdmin = async (user: User, isAdmin: boolean) => {
    const result = await toggleAdminAction(user.id, isAdmin);
    if (result.success) {
      await loadUsers();
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Users list</CardTitle>
      </CardHeader>
      <CardContent>
        <UsersTable
          users={users}
          loading={loading}
          onToggleAdmin={handleToggleAdmin}
          onDelete={handleOpenDeleteDialog}
          currentUserId={currentUserId}
        />

        <DeleteUserDialog
          open={isDeleteDialogOpen}
          onOpenChange={setIsDeleteDialogOpen}
          user={selectedUser}
          onSuccess={loadUsers}
          currentUserId={currentUserId}
        />
      </CardContent>
    </Card>
  );
}
