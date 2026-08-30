"use client";

import { useActionState } from "react";
import { updateEmailAction } from "@/actions/auth/update-email.action";
import { Button } from "@/components/ui/button";
import { Field, FieldContent, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function UpdateEmailForm() {
  const [state, formAction, isPending] = useActionState(
    updateEmailAction,
    null,
  );

  return (
    <form action={formAction} className="flex flex-col gap-4">
      <h1 className="text-2xl font-bold text-center">Update Email</h1>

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

      <Button type="submit" disabled={isPending}>
        {isPending ? "Sending..." : "Update Email"}
      </Button>
    </form>
  );
}
