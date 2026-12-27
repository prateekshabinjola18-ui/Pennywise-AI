"use client";

import { useState } from "react";

import { saveCurrency, saveName } from "@/app/(auth)/profile-actions";
import { CurrencyPicker } from "@/components/auth/currency-picker";
import { Field, FormMessage, SubmitButton } from "@/components/auth/form-parts";
import { useAuthForm } from "@/components/auth/use-auth-form";
import type { CurrencyOption } from "@/lib/auth/currencies";

export function NameForm({ name }: { name: string }) {
  const { state, formAction, pending, fieldsRef } = useAuthForm(saveName);

  return (
    <form action={formAction} noValidate>
      <div ref={fieldsRef} className="grid gap-4">
        <Field
          label="Full name"
          name="fullName"
          autoComplete="name"
          defaultValue={state.fullName ?? name}
          errors={state.errors?.fullName}
        />
        <FormMessage tone={state.status === "saved" ? "success" : "error"}>
          {state.message}
        </FormMessage>
        <SubmitButton pending={pending}>Save name</SubmitButton>
      </div>
    </form>
  );
}

export function CurrencyForm({
  current,
  currencies,
}: {
  current: CurrencyOption | null;
  currencies: CurrencyOption[];
}) {
  const { state, formAction, pending, fieldsRef } = useAuthForm(saveCurrency);
  const [currency, setCurrency] = useState(current);

  return (
    <form action={formAction} noValidate>
      <div ref={fieldsRef} className="grid gap-4">
        <CurrencyPicker
          currencies={currencies}
          value={currency}
          onChange={setCurrency}
          errors={state.errors?.currency}
        />
        <FormMessage tone={state.status === "saved" ? "success" : "error"}>
          {state.message}
        </FormMessage>
        <SubmitButton pending={pending}>Save currency</SubmitButton>
      </div>
    </form>
  );
}
