"use client";

import { useActionState, useEffect, useRef } from "react";

import type { FormState } from "@/lib/auth/schemas";

type Action = (previous: FormState, formData: FormData) => Promise<FormState>;

/** Runs a form's Server Action and moves focus to the first field with an error. */
export function useAuthForm(action: Action) {
  const [state, formAction, pending] = useActionState(action, { status: "idle" });
  const fieldsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (state.errors) {
      fieldsRef.current
        ?.querySelector<HTMLElement>("[aria-invalid=true]")
        ?.focus();
    }
  }, [state]);

  return { state, formAction, pending, fieldsRef };
}
