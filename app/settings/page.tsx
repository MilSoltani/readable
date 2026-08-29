"use client";

import { useActionState } from "react";

import { updatePasswordAction } from "@/actions/update-password.action";
import { Button } from "@/components/ui/button";
import { Field, FieldContent, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function SettingsPage() {
  const [state, formAction, isPending] = useActionState(
    updatePasswordAction,
    null,
  );

  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <form action={formAction} className="flex flex-col gap-4 w-80">
        <h1 className="text-2xl font-bold text-center">Update Password</h1>

        {state?.message && (
          <p
            className={`text-center text-sm ${
              state.success ? "text-green-500" : "text-red-500"
            }`}
          >
            {state.message}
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

        <Button type="submit" disabled={isPending}>
          {isPending ? "Updating..." : "Update Password"}
        </Button>
      </form>
    </div>
  );
}
