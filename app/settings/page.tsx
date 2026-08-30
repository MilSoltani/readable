"use client";

import { useActionState, useEffect, useState } from "react";
import { updateEmailAction } from "@/actions/auth/update-email.action";
import { updateNameAction } from "@/actions/auth/update-name.action";
import { updatePasswordAction } from "@/actions/auth/update-password.action";
import { Button } from "@/components/ui/button";
import { Field, FieldContent, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function SettingsPage() {
  const [name, setName] = useState("");

  useEffect(() => {
    const fetchUser = async () => {
      const response = await fetch("/api/user");
      if (response.ok) {
        const data = await response.json();
        setName(data.name || "");
      }
    };
    fetchUser();
  }, []);

  const [nameState, nameFormAction, isNamePending] = useActionState(
    updateNameAction,
    null,
  );

  const [passwordState, passwordFormAction, isPasswordPending] = useActionState(
    updatePasswordAction,
    null,
  );

  const [emailState, emailFormAction, isEmailPending] = useActionState(
    updateEmailAction,
    null,
  );

  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="flex flex-col gap-8 w-80">
        <form action={nameFormAction} className="flex flex-col gap-4">
          <h1 className="text-2xl font-bold text-center">Update Name</h1>

          {nameState?.message && (
            <p
              className={`text-center text-sm ${
                nameState.success ? "text-green-500" : "text-red-500"
              }`}
            >
              {nameState.message}
            </p>
          )}

          <Field>
            <FieldLabel>
              <Label>Name</Label>
            </FieldLabel>
            <FieldContent>
              <Input
                type="text"
                name="name"
                placeholder="Name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </FieldContent>
          </Field>

          <input type="hidden" name="name" value={name} />

          <Button type="submit" disabled={isNamePending}>
            {isNamePending ? "Updating..." : "Update Name"}
          </Button>
        </form>

        <div className="border-t border-border my-4" />

        <form action={passwordFormAction} className="flex flex-col gap-4">
          <h1 className="text-2xl font-bold text-center">Update Password</h1>

          {passwordState?.message && (
            <p
              className={`text-center text-sm ${
                passwordState.success ? "text-green-500" : "text-red-500"
              }`}
            >
              {passwordState.message}
            </p>
          )}

          <Field>
            <FieldLabel>
              <Label>Current Password</Label>
            </FieldLabel>
            <FieldContent>
              <Input
                type="password"
                name="currentPassword"
                placeholder="Current Password"
                required
              />
            </FieldContent>
          </Field>

          <Field>
            <FieldLabel>
              <Label>New Password</Label>
            </FieldLabel>
            <FieldContent>
              <Input
                type="password"
                name="newPassword"
                placeholder="New Password"
                required
                minLength={8}
              />
            </FieldContent>
          </Field>

          <Button type="submit" disabled={isPasswordPending}>
            {isPasswordPending ? "Updating..." : "Update Password"}
          </Button>
        </form>

        <div className="border-t border-border my-4" />

        <form action={emailFormAction} className="flex flex-col gap-4">
          <h1 className="text-2xl font-bold text-center">Update Email</h1>

          {emailState?.message && (
            <p
              className={`text-center text-sm ${
                emailState.success ? "text-green-500" : "text-red-500"
              }`}
            >
              {emailState.message}
            </p>
          )}

          <Field>
            <FieldLabel>
              <Label>Current Password</Label>
            </FieldLabel>
            <FieldContent>
              <Input
                type="password"
                name="currentPassword"
                placeholder="Current Password"
                required
              />
            </FieldContent>
          </Field>

          <Field>
            <FieldLabel>
              <Label>New Email</Label>
            </FieldLabel>
            <FieldContent>
              <Input
                type="email"
                name="newEmail"
                placeholder="New Email"
                required
              />
            </FieldContent>
          </Field>

          <Button type="submit" disabled={isEmailPending}>
            {isEmailPending ? "Sending..." : "Update Email"}
          </Button>
        </form>
      </div>
    </div>
  );
}
