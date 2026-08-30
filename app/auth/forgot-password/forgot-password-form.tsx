"use client";

import { Send } from "lucide-react";
import { useActionState } from "react";
import { forgotPasswordAction } from "@/actions/auth/forgot-password.action";
import { Button } from "@/components/ui/button";
import { Field, FieldContent, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function ForgotPasswordForm() {
  const [state, formAction, isPending] = useActionState(
    forgotPasswordAction,
    null,
  );

  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <form action={formAction} className="flex flex-col gap-4 w-80">
        <h1 className="text-2xl font-bold text-center">Forgot Password</h1>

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
            <Label>Email</Label>
          </FieldLabel>
          <FieldContent>
            <Input type="email" name="email" placeholder="Email" required />
          </FieldContent>
        </Field>

        <Button type="submit" disabled={isPending}>
          <Send className="size-3" />
          {isPending ? "Sending..." : "Send Reset Link"}
        </Button>
      </form>
    </div>
  );
}
