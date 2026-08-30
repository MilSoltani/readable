"use client";

import { Save } from "lucide-react";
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
    <form action={formAction} className="flex items-end gap-4">
      <div className="flex-1">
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
      </div>

      <Button type="submit" disabled={isPending}>
        <Save /> {isPending ? "Updating..." : "Update"}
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
