"use client";

import { CheckCheck } from "lucide-react";
import { use, useActionState } from "react";
import { confirmEmailAction } from "@/actions/auth/confirm-email.action";
import { Button } from "@/components/ui/button";

export default function ConfirmEmailForm({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token } = use(params);

  const [state, formAction, isPending] = useActionState(
    confirmEmailAction,
    null,
  );

  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <form action={formAction} className="flex flex-col gap-4 w-80">
        <h1 className="text-2xl font-bold text-center">Confirm Email Change</h1>

        {state?.message && !state.success && (
          <p className="text-red-500 text-center text-sm">{state.message}</p>
        )}

        <Input type="hidden" name="token" value={token} />

        <Button type="submit" disabled={isPending}>
          <CheckCheck className="size-3" />
          {isPending ? "Confirming..." : "Confirm Email Change"}
        </Button>
      </form>
    </div>
  );
}

function Input({
  type,
  name,
  value,
}: {
  type: string;
  name: string;
  value: string;
}) {
  return (
    <input type={type} name={name} value={value} readOnly className="hidden" />
  );
}
