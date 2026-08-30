"use client";

import { useEffect, useState } from "react";
import { getUserAction } from "@/actions/auth/get-user.action";
import { Separator } from "@/components/ui/separator";
import { UpdateEmailForm } from "./components/update-email-form";
import { UpdateNameForm } from "./components/update-name-form";
import { UpdatePasswordForm } from "./components/update-password-form";

export default function ProfileContent() {
  const [user, setUser] = useState({
    name: "",
    email: "",
    isAdmin: false,
  });

  useEffect(() => {
    const fetchUser = async () => {
      const userData = await getUserAction();

      if (userData) {
        setUser({
          name: userData.name || "",
          email: userData.email || "",
          isAdmin: userData.isAdmin || false,
        });
      }
    };

    fetchUser();
  }, []);

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="space-y-6">
        <div className="space-y-2">
          <p className="text-sm font-medium">Name</p>
          <p className="text-sm text-muted-foreground mb-4">{user.name}</p>
          <UpdateNameForm currentName={user.name} />
        </div>

        <Separator />

        <div className="space-y-2">
          <p className="text-sm font-medium">Current Email</p>
          <p className="text-sm text-muted-foreground mb-4">{user.email}</p>
          <UpdateEmailForm />
        </div>

        <Separator />

        <div className="space-y-2">
          <p className="text-sm font-medium">Password</p>
          <UpdatePasswordForm />
        </div>

        <Separator />

        <div className="space-y-2">
          <p className="text-sm font-medium">Role</p>
          <p className="text-sm text-muted-foreground">
            {user.isAdmin ? "Admin" : "User"}
          </p>
        </div>
      </div>
    </div>
  );
}
