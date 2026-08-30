"use client";

import { useEffect, useState } from "react";
import { UpdateEmailForm } from "./components/update-email-form";
import { UpdateNameForm } from "./components/update-name-form";
import { UpdatePasswordForm } from "./components/update-password-form";

export default function SettingsPage() {
  const [currentName, setCurrentName] = useState("");

  useEffect(() => {
    const fetchUser = async () => {
      const response = await fetch("/api/user");
      if (response.ok) {
        const data = await response.json();
        setCurrentName(data.name || "");
      }
    };
    fetchUser();
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="flex flex-col gap-8 w-80">
        <UpdateNameForm currentName={currentName} />

        <div className="border-t border-border my-4" />

        <UpdatePasswordForm />

        <div className="border-t border-border my-4" />

        <UpdateEmailForm />
      </div>
    </div>
  );
}
