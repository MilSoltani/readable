"use client";

import { useCallback, useEffect, useState } from "react";

import {
  getAllUsersAction,
  toggleAdminAction,
} from "@/actions/admin/users.action";
import { Button } from "@/components/ui/button";
import type { User } from "@/schemas/users.schema";
import { CreateUserDialog } from "./components/create-user-dialog";
import { DeleteUserDialog } from "./components/delete-user-dialog";
import { EditUserDialog } from "./components/edit-user-dialog";
import { UsersTable } from "./components/users-table";

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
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

  const handleOpenCreateDialog = () => {
    setSelectedUser(null);
    setIsCreateDialogOpen(true);
  };

  const handleOpenEditDialog = (user: User) => {
    setSelectedUser(user);
    setIsEditDialogOpen(true);
  };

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
    <div className="container mx-auto py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Users</h1>
        <Button onClick={handleOpenCreateDialog}>Add User</Button>
      </div>

      <UsersTable
        users={users}
        loading={loading}
        onEdit={handleOpenEditDialog}
        onDelete={handleOpenDeleteDialog}
        onToggleAdmin={handleToggleAdmin}
      />

      <CreateUserDialog
        open={isCreateDialogOpen}
        onOpenChange={setIsCreateDialogOpen}
        onSuccess={loadUsers}
      />

      <EditUserDialog
        open={isEditDialogOpen}
        onOpenChange={setIsEditDialogOpen}
        user={selectedUser}
        onSuccess={loadUsers}
      />

      <DeleteUserDialog
        open={isDeleteDialogOpen}
        onOpenChange={setIsDeleteDialogOpen}
        user={selectedUser}
        onSuccess={loadUsers}
      />
    </div>
  );
}
