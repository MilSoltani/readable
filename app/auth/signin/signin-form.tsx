"use client";

import { LogIn } from "lucide-react";
import { useActionState } from "react";
import { signinAction } from "@/actions/auth/signin.action";
import { Button } from "@/components/ui/button";
import { Field, FieldContent, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function SigninForm() {
  const [state, formAction, isPending] = useActionState(signinAction, null);

  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <form action={formAction} className="flex flex-col gap-4 w-80">
        <h1 className="text-2xl font-bold text-center">Sign In</h1>

        {state?.message && !state.success && (
          <p className="text-red-500 text-center text-sm">{state.message}</p>
        )}

        <Field>
          <FieldLabel>
            <Label>Email</Label>
          </FieldLabel>
          <FieldContent>
            <Input type="email" name="email" placeholder="Email" required />
          </FieldContent>
        </Field>

        <Field>
          <FieldLabel>
            <Label>Password</Label>
          </FieldLabel>
          <FieldContent>
            <Input
              type="password"
              name="password"
              placeholder="Password"
              required
            />
          </FieldContent>
        </Field>

        <Button type="submit" disabled={isPending}>
          <LogIn className="size-3" /> {isPending ? "Logging in..." : "Login"}
        </Button>

        <p className="text-center text-sm">
          <a
            href="/auth/forgot-password"
            className="text-primary hover:underline"
          >
            Forgot password?
          </a>
        </p>
      </form>
    </div>
  );
}
