"use client";

import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { User } from "@/schemas/users.schema";

interface UsersTableProps {
  users: User[];
  loading: boolean;
  onToggleAdmin: (user: User, isAdmin: boolean) => void;
  onDelete: (user: User) => void;
}

interface UsersTableProps {
  users: User[];
  loading: boolean;
  onToggleAdmin: (user: User, isAdmin: boolean) => void;
  onDelete: (user: User) => void;
  currentUserId: string;
}

export function UsersTable({
  users,
  loading,
  onToggleAdmin,
  onDelete,
  currentUserId,
}: UsersTableProps) {
  if (loading) {
    return <p>Loading...</p>;
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>ID</TableHead>
          <TableHead>Email</TableHead>
          <TableHead>Name</TableHead>
          <TableHead>Admin</TableHead>
          <TableHead>Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {users.map((user) => (
          <TableRow key={user.id}>
            <TableCell className="max-w-[200px] truncate">{user.id}</TableCell>
            <TableCell>{user.email}</TableCell>
            <TableCell>{user.name}</TableCell>
            <TableCell>
              <Switch
                checked={user.isAdmin}
                onCheckedChange={(checked) => onToggleAdmin(user, checked)}
                disabled={user.id === currentUserId}
              />
            </TableCell>
            <TableCell>
              <Button
                variant="destructive"
                size="sm"
                onClick={() => onDelete(user)}
                disabled={user.id === currentUserId}
                className={
                  user.id === currentUserId ? "cursor-not-allowed" : ""
                }
              >
                Delete
              </Button>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
