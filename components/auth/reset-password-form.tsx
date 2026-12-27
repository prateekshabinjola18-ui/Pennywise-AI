"use client";

import Link from "next/link";

import { setNewPassword } from "@/app/(auth)/actions";
import {
  Field,
  FormMessage,
  resetOnHide,
  SubmitButton,
} from "@/components/auth/form-parts";
import { useAuthForm } from "@/components/auth/use-auth-form";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function ResetPasswordForm() {
  const { state, formAction, pending, fieldsRef } = useAuthForm(setNewPassword);

  if (state.status === "saved") {
    return (
      <>
        <h1
          ref={(heading) => heading?.focus()}
          tabIndex={-1}
          className="text-2xl font-semibold tracking-tight outline-none"
        >
          Password changed
        </h1>
        <p className="mt-2 text-sm text-moss">{state.message}</p>
        <Link
          href="/dashboard"
          className={cn(buttonVariants(), "mt-6 h-11 w-full text-base")}
        >
          Continue
        </Link>
      </>
    );
  }

  return (
    <>
      <h1 className="text-2xl font-semibold tracking-tight">
        Choose a new password
      </h1>
      <form action={formAction} ref={resetOnHide} noValidate className="mt-6">
        <div ref={fieldsRef} className="grid gap-4">
          <FormMessage>{state.message}</FormMessage>
          <Field
            label="New password"
            name="password"
            type="password"
            autoComplete="new-password"
            hint="At least 8 characters"
            errors={state.errors?.password}
          />
          <Field
            label="Confirm new password"
            name="confirmPassword"
            type="password"
            autoComplete="new-password"
            errors={state.errors?.confirmPassword}
          />
          <SubmitButton pending={pending}>Save password</SubmitButton>
        </div>
      </form>
    </>
  );
}
