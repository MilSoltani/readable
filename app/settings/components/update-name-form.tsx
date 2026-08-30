"use client";

import { useActionState, useEffect, useState } from "react";
import { updateNameAction } from "@/actions/auth/update-name.action";
import { Button } from "@/components/ui/button";
import { Field, FieldContent, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface UpdateNameFormProps {
  currentName: string;
}

export function UpdateNameForm({ currentName }: UpdateNameFormProps) {
  const [name, setName] = useState(currentName);

  useEffect(() => {
    setName(currentName);
  }, [currentName]);

  const [state, formAction, isPending] = useActionState(updateNameAction, null);

  return (
    <form action={formAction} className="flex flex-col gap-4">
      <h1 className="text-2xl font-bold text-center">Update Name</h1>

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

      <Button type="submit" disabled={isPending}>
        {isPending ? "Updating..." : "Update Name"}
      </Button>
    </form>
  );
}
