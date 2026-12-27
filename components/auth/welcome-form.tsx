"use client";

import { useState } from "react";

import { finishWelcome } from "@/app/(auth)/profile-actions";
import { CurrencyPicker } from "@/components/auth/currency-picker";
import { Field, FormMessage, SubmitButton } from "@/components/auth/form-parts";
import { useAuthForm } from "@/components/auth/use-auth-form";
import { Button } from "@/components/ui/button";
import type { CurrencyOption } from "@/lib/auth/currencies";

type WelcomeFormProps = {
  name: string;
  currencies: CurrencyOption[];
  suggested?: CurrencyOption;
};

export function WelcomeForm({ name, currencies, suggested }: WelcomeFormProps) {
  const { state, formAction, pending, fieldsRef } = useAuthForm(finishWelcome);
  const [currency, setCurrency] = useState<CurrencyOption | null>(null);

  return (
    <form action={formAction} noValidate className="mt-6">
      <div ref={fieldsRef} className="grid gap-4">
        <FormMessage>{state.message}</FormMessage>
        <Field
          label="Full name"
          name="fullName"
          autoComplete="name"
          defaultValue={state.fullName ?? name}
          errors={state.errors?.fullName}
        />
        <CurrencyPicker
          currencies={currencies}
          value={currency}
          onChange={setCurrency}
          errors={state.errors?.currency}
        />
        {/* Only a suggestion: it isn't chosen until the user presses it. */}
        {suggested && !currency && (
          <Button
            variant="outline"
            onClick={() => setCurrency(suggested)}
            className="h-auto min-h-11 whitespace-normal"
          >
            Use {suggested.label}?
          </Button>
        )}
        <SubmitButton pending={pending}>Continue</SubmitButton>
      </div>
    </form>
  );
}
