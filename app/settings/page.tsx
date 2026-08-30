"use client";

import { useEffect, useState } from "react";
import { getUserAction } from "@/actions/auth/get-user.action";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { UpdateEmailForm } from "./components/update-email-form";
import { UpdateNameForm } from "./components/update-name-form";
import { UpdatePasswordForm } from "./components/update-password-form";

export default function SettingsPage() {
  const [currentName, setCurrentName] = useState("");

  useEffect(() => {
    const fetchUser = async () => {
      const user = await getUserAction();
      if (user?.name) {
        setCurrentName(user.name);
      }
    };
    fetchUser();
  }, []);

  return (
    <div className="min-h-screen bg-background p-4">
      <Card className="w-full">
        <CardHeader>
          <CardTitle className="text-2xl">Settings</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <UpdateNameForm currentName={currentName} />

          <Separator />

          <UpdatePasswordForm />

          <Separator />

          <UpdateEmailForm />
        </CardContent>
      </Card>
    </div>
  );
}
