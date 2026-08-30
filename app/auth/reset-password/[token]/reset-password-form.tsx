"use client";

import { Save } from "lucide-react";
import { use, useActionState } from "react";
import { resetPasswordAction } from "@/actions/auth/reset-password.action";
import { Button } from "@/components/ui/button";
import { Field, FieldContent, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function ResetPasswordForm({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token } = use(params);

  const [state, formAction, isPending] = useActionState(
    resetPasswordAction,
    null,
  );

  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <form action={formAction} className="flex flex-col gap-4 w-80">
        <h1 className="text-2xl font-bold text-center">Reset Password</h1>

        {state?.message && !state.success && (
          <p className="text-red-500 text-center text-sm">{state.message}</p>
        )}

        <Input type="hidden" name="token" value={token} />

        <Field>
          <FieldLabel>
            <Label>New Password</Label>
          </FieldLabel>
          <FieldContent>
            <Input
              type="password"
              name="password"
              placeholder="New Password"
              required
              minLength={8}
            />
          </FieldContent>
        </Field>

        <Button type="submit" disabled={isPending}>
          <Save className="size-3" />{" "}
          {isPending ? "Resetting..." : "Reset Password"}
        </Button>
      </form>
    </div>
  );
}
