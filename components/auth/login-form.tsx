"use client";

import Link from "next/link";

import { logIn } from "@/app/(auth)/actions";
import {
  Field,
  FormMessage,
  resetOnHide,
  SubmitButton,
} from "@/components/auth/form-parts";
import { ResendForm } from "@/components/auth/resend-form";
import { useAuthForm } from "@/components/auth/use-auth-form";

export function LoginForm({ next }: { next: string }) {
  const { state, formAction, pending, fieldsRef } = useAuthForm(logIn);

  return (
    <>
      <h1 className="text-2xl font-semibold tracking-tight">Log in</h1>
      <p className="mt-2 text-sm text-moss">Welcome back to PennyWise AI.</p>

      <form action={formAction} ref={resetOnHide} noValidate className="mt-6">
        <div ref={fieldsRef} className="grid gap-4">
          <FormMessage>{state.message}</FormMessage>
          <input type="hidden" name="next" value={next} />
          <Field
            label="Email"
            name="email"
            type="email"
            autoComplete="email"
            defaultValue={state.email}
            errors={state.errors?.email}
          />
          <Field
            label="Password"
            name="password"
            type="password"
            autoComplete="current-password"
            errors={state.errors?.password}
          />
          <SubmitButton pending={pending}>Log in</SubmitButton>
        </div>
      </form>

      <p className="mt-4 text-center text-sm">
        <Link
          href="/forgot-password"
          className="font-medium text-primary underline"
        >
          Forgot your password?
        </Link>
      </p>

      {state.status === "unconfirmed" && (
        <div className="mt-4">
          <ResendForm email={state.email} />
        </div>
      )}

      <p className="mt-6 text-center text-sm text-moss">
        New here?{" "}
        <Link href="/signup" className="font-medium text-primary underline">
          Create an account
        </Link>
      </p>
    </>
  );
}
