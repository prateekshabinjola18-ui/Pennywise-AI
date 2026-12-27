"use client";

import { MailCheck } from "lucide-react";
import Link from "next/link";

import { signUp } from "@/app/(auth)/actions";
import {
  Field,
  FormMessage,
  resetOnHide,
  SubmitButton,
} from "@/components/auth/form-parts";
import { ResendForm } from "@/components/auth/resend-form";
import { useAuthForm } from "@/components/auth/use-auth-form";

export function SignupForm() {
  const { state, formAction, pending, fieldsRef } = useAuthForm(signUp);

  if (state.status === "sent") return <CheckYourEmail email={state.email!} />;

  return (
    <>
      <h1 className="text-2xl font-semibold tracking-tight">
        Create your account
      </h1>
      <p className="mt-2 text-sm text-moss">
        We&apos;ll send you a link to confirm your email.
      </p>

      <form action={formAction} ref={resetOnHide} noValidate className="mt-6">
        <div ref={fieldsRef} className="grid gap-4">
          <FormMessage>{state.message}</FormMessage>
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
            autoComplete="new-password"
            hint="At least 8 characters"
            errors={state.errors?.password}
          />
          <Field
            label="Confirm password"
            name="confirmPassword"
            type="password"
            autoComplete="new-password"
            errors={state.errors?.confirmPassword}
          />
          <SubmitButton pending={pending}>Sign up</SubmitButton>
        </div>
      </form>

      <p className="mt-6 text-center text-sm text-moss">
        Already have an account?{" "}
        <Link href="/login" className="font-medium text-primary underline">
          Log in
        </Link>
      </p>
    </>
  );
}

function CheckYourEmail({ email }: { email: string }) {
  return (
    <>
      <MailCheck aria-hidden="true" className="size-10 text-fern" />
      {/* Focus moves here so screen readers announce the new screen. */}
      <h1
        ref={(heading) => heading?.focus()}
        tabIndex={-1}
        className="mt-4 text-2xl font-semibold tracking-tight outline-none"
      >
        Check your email
      </h1>
      <p className="mt-2 text-sm text-moss">
        If <strong className="break-all text-ink">{email}</strong> can be used
        for a new account, a confirmation link is on its way. It expires in 1
        hour. Check your spam folder too.
      </p>
      <div className="mt-6">
        <ResendForm email={email} justSent />
      </div>
      <p className="mt-6 text-center text-sm text-moss">
        Already have an account?{" "}
        <Link href="/login" className="font-medium text-primary underline">
          Log in
        </Link>
      </p>
      <p className="mt-2 text-center text-sm text-moss">
        Wrong address? {/* A full reload clears this screen. */}
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="font-medium text-primary underline"
        >
          Start again
        </button>
      </p>
    </>
  );
}
