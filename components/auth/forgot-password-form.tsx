"use client";

import Link from "next/link";

import { sendPasswordReset } from "@/app/(auth)/actions";
import { Field, FormMessage, SubmitButton } from "@/components/auth/form-parts";
import { useAuthForm } from "@/components/auth/use-auth-form";

export function ForgotPasswordForm() {
  const { state, formAction, pending, fieldsRef } =
    useAuthForm(sendPasswordReset);

  return (
    <>
      <p className="mt-2 text-sm text-moss">
        Enter your email and we&apos;ll send you a link to choose a new
        password.
      </p>
      <form action={formAction} noValidate className="mt-6">
        <div ref={fieldsRef} className="grid gap-4">
          <FormMessage tone="success">
            {state.status === "sent" && state.message}
          </FormMessage>
          <Field
            label="Email"
            name="email"
            type="email"
            autoComplete="email"
            defaultValue={state.email}
            errors={state.errors?.email}
          />
          <SubmitButton pending={pending}>Send reset link</SubmitButton>
        </div>
      </form>
      <p className="mt-6 text-center text-sm">
        <Link href="/login" className="font-medium text-primary underline">
          Back to log in
        </Link>
      </p>
    </>
  );
}
