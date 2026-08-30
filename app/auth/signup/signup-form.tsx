"use client";

import { UserPlus } from "lucide-react";
import { useActionState } from "react";
import { signupAction } from "@/actions/auth/signup.action";
import { Button } from "@/components/ui/button";
import { Field, FieldContent, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function SignupForm() {
  const [state, formAction, isPending] = useActionState(signupAction, null);

  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <form action={formAction} className="flex flex-col gap-4 w-80">
        <h1 className="text-2xl font-bold text-center">Sign Up</h1>

        {state?.message && !state.success && (
          <p className="text-red-500 text-center text-sm">{state.message}</p>
        )}

        <Field>
          <FieldLabel>
            <Label>Name</Label>
          </FieldLabel>
          <FieldContent>
            <Input type="text" name="name" placeholder="Name" required />
          </FieldContent>
        </Field>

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
              minLength={8}
            />
          </FieldContent>
        </Field>

        <Button type="submit" disabled={isPending}>
          <UserPlus className="size-3" />{" "}
          {isPending ? "Signing up..." : "Sign Up"}
        </Button>
      </form>
    </div>
  );
}
