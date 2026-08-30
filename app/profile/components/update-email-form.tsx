"use client";

import { Save } from "lucide-react";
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
    <form action={formAction} className="flex items-end gap-4">
      <div className="flex-1 grid grid-cols-2 gap-4">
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
      </div>

      <Button type="submit" disabled={isPending}>
        <Save /> {isPending ? "Sending..." : "Update"}
      </Button>

      {state?.message && (
        <p
          className={`text-sm ${
            state.success ? "text-green-500" : "text-red-500"
          }`}
        >
          {state.message}
        </p>
      )}
    </form>
  );
}
