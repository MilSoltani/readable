"use client";

import { Trash } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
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
import { getInitials } from "@/util/get-initials";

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
      <TableHeader className="bg-muted">
        <TableRow>
          <TableHead></TableHead>
          <TableHead>Name</TableHead>
          <TableHead>Email</TableHead>
          <TableHead className="text-right w-10">Admin</TableHead>
          <TableHead className="text-right w-25">Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {users.map((user) => (
          <TableRow key={user.id}>
            <TableCell className="w-16">
              <Avatar className="h-8 w-8">
                <AvatarFallback className="text-sm">
                  {user.name ? getInitials(user.name) : "U"}{" "}
                </AvatarFallback>
              </Avatar>
            </TableCell>

            <TableCell>{user.name}</TableCell>
            <TableCell>{user.email}</TableCell>
            <TableCell className="text-right">
              <Switch
                checked={user.isAdmin}
                onCheckedChange={(checked) => onToggleAdmin(user, checked)}
                disabled={user.id === currentUserId}
              />
            </TableCell>
            <TableCell className="text-right">
              <Button
                variant="destructive"
                size="sm"
                onClick={() => onDelete(user)}
                disabled={user.id === currentUserId}
                className={
                  user.id === currentUserId ? "cursor-not-allowed" : ""
                }
              >
                <Trash className="size-3" />
                Delete
              </Button>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
