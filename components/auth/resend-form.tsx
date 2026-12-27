"use client";

import { useEffect, useState } from "react";

import { resendConfirmation } from "@/app/(auth)/actions";
import { Field, FormMessage, SubmitButton } from "@/components/auth/form-parts";
import { useAuthForm } from "@/components/auth/use-auth-form";

/** Sends another confirmation email. Asks for the address if we don't have it. */
export function ResendForm({
  email,
  justSent = false,
}: {
  email?: string;
  justSent?: boolean;
}) {
  const { state, formAction, pending, fieldsRef } =
    useAuthForm(resendConfirmation);

  return (
    <form action={formAction} noValidate>
      <div ref={fieldsRef} className="grid gap-3">
        {email ? (
          <input type="hidden" name="email" value={email} />
        ) : (
          <Field
            label="Email"
            name="email"
            type="email"
            autoComplete="email"
            defaultValue={state.email}
            errors={state.errors?.email}
          />
        )}
        <FormMessage tone="success">
          {state.status === "sent" && state.message}
        </FormMessage>
        {/* A new key restarts the countdown after every email. */}
        <ResendButton
          key={state.sentAt}
          pending={pending}
          wait={justSent || state.sentAt !== undefined}
        />
      </div>
    </form>
  );
}

/** Supabase allows one email a minute, so count down before the next one. */
function ResendButton({ pending, wait }: { pending: boolean; wait: boolean }) {
  const [seconds, setSeconds] = useState(wait ? 60 : 0);

  useEffect(() => {
    if (seconds === 0) return;
    const timer = setTimeout(() => setSeconds(seconds - 1), 1000);
    return () => clearTimeout(timer);
  }, [seconds]);

  return (
    <SubmitButton
      variant="outline"
      pending={pending}
      disabled={pending || seconds > 0}
    >
      {seconds > 0 ? `Send again in ${seconds}s` : "Send a new link"}
    </SubmitButton>
  );
}
