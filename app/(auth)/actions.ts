"use server";

import { redirect } from "next/navigation";
import { z } from "zod";

import { requireRecovery } from "@/lib/auth/recovery";
import { safeNext } from "@/lib/auth/redirects";
import {
  emailSchema,
  loginSchema,
  newPasswordSchema,
  signupSchema,
  type FormState,
} from "@/lib/auth/schemas";
import { getSiteUrl } from "@/lib/site-url";
import { createClient } from "@/lib/supabase/server";

const TRY_AGAIN = "Something went wrong. Please try again in a moment.";
const TOO_MANY = "Too many attempts. Wait a few minutes and try again.";

/** Turns form data into plain text fields, and keeps the email for the reply. */
function read(formData: FormData) {
  const fields = Object.fromEntries(formData);
  return { fields, email: typeof fields.email === "string" ? fields.email : "" };
}

/** Logs only the error code: never an email address or password. */
function log(action: string, code: string | undefined) {
  console.error(`${action} failed: ${code ?? "unknown"}`);
}

export async function signUp(
  _previous: FormState,
  formData: FormData,
): Promise<FormState> {
  const { fields, email } = read(formData);
  const form = signupSchema.safeParse(fields);
  if (!form.success) {
    return { status: "error", email, errors: z.flattenError(form.error).fieldErrors };
  }

  const supabase = await createClient();
  const { data, error } = await supabase.auth.signUp({
    email: form.data.email,
    password: form.data.password,
    options: { emailRedirectTo: `${getSiteUrl()}/auth/confirm` },
  });

  if (data.session) {
    // Supabase only logs people in here if "Confirm email" is switched off.
    log("signup", "confirm_email_is_off");
    await supabase.auth.signOut({ scope: "local" });
    return { status: "error", email, message: TRY_AGAIN };
  }

  switch (error?.code) {
    case undefined:
      if (error) break;
      return { status: "sent", email: form.data.email };
    // Same answer as a new address, so nobody can test who has an account.
    case "user_already_exists":
    case "email_exists":
    case "over_email_send_rate_limit":
      log("signup", error?.code);
      return { status: "sent", email: form.data.email };
    case "weak_password":
      return {
        status: "error",
        email,
        errors: { password: ["Choose a stronger password"] },
      };
    case "over_request_rate_limit":
      return { status: "error", email, message: TOO_MANY };
  }

  log("signup", error?.code);
  return { status: "error", email, message: TRY_AGAIN };
}

export async function resendConfirmation(
  _previous: FormState,
  formData: FormData,
): Promise<FormState> {
  const { fields, email } = read(formData);
  const form = emailSchema.safeParse(fields);
  if (!form.success) {
    return { status: "error", email, errors: z.flattenError(form.error).fieldErrors };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.resend({
    type: "signup",
    email: form.data.email,
    options: { emailRedirectTo: `${getSiteUrl()}/auth/confirm` },
  });
  if (error) log("resend", error.code);

  // Always the same reply, whether or not the address has an account.
  return {
    status: "sent",
    email: form.data.email,
    sentAt: Date.now(),
    message:
      "If this address still needs confirming, a new link is on its way. You can ask once a minute.",
  };
}

export async function logIn(
  _previous: FormState,
  formData: FormData,
): Promise<FormState> {
  const { fields, email } = read(formData);
  const form = loginSchema.safeParse(fields);
  if (!form.success) {
    return { status: "error", email, errors: z.flattenError(form.error).fieldErrors };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword(form.data);

  switch (error?.code) {
    case undefined:
      if (error) break;
      redirect(safeNext(fields.next));
    case "invalid_credentials":
      return { status: "error", email, message: "Wrong email or password." };
    // Supabase only says this after the correct password was given.
    case "email_not_confirmed":
      return {
        status: "unconfirmed",
        email: form.data.email,
        message: "Confirm your email before logging in.",
      };
    case "over_request_rate_limit":
      return { status: "error", email, message: TOO_MANY };
  }

  log("login", error?.code);
  return { status: "error", email, message: TRY_AGAIN };
}

export async function sendPasswordReset(
  _previous: FormState,
  formData: FormData,
): Promise<FormState> {
  const { fields, email } = read(formData);
  const form = emailSchema.safeParse(fields);
  if (!form.success) {
    return { status: "error", email, errors: z.flattenError(form.error).fieldErrors };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.resetPasswordForEmail(form.data.email, {
    redirectTo: `${getSiteUrl()}/auth/confirm`,
  });
  if (error) log("password reset", error.code);

  // Always the same reply, whether or not the address has an account.
  return {
    status: "sent",
    email: form.data.email,
    message:
      "If this address has an account, a reset link is on its way. It expires in 1 hour. Check your spam folder too.",
  };
}

export async function setNewPassword(
  _previous: FormState,
  formData: FormData,
): Promise<FormState> {
  await requireRecovery();
  const form = newPasswordSchema.safeParse(Object.fromEntries(formData));
  if (!form.success) {
    return { status: "error", errors: z.flattenError(form.error).fieldErrors };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.updateUser({
    password: form.data.password,
  });

  if (error) {
    switch (error.code) {
      case "same_password":
        return {
          status: "error",
          errors: { password: ["Choose a password that's different from your old one"] },
        };
      case "weak_password":
        return { status: "error", errors: { password: ["Choose a stronger password"] } };
      case "reauthentication_needed":
      case "session_not_found":
      case "session_expired":
        redirect("/forgot-password?error=link");
    }
    log("new password", error.code);
    return { status: "error", message: TRY_AGAIN };
  }

  // Anyone else who was logged in to this account has to log in again.
  const { error: signOutError } = await supabase.auth.signOut({ scope: "others" });
  if (signOutError) log("log out other devices", signOutError.code);

  return {
    status: "saved",
    message: signOutError
      ? "Use your new password next time you log in."
      : "Use your new password next time you log in. Your other devices have been logged out.",
  };
}

/** Ends the session on this device. The button then reloads the page. */
export async function logOut() {
  const supabase = await createClient();
  const { error } = await supabase.auth.signOut({ scope: "local" });
  if (error) {
    log("log out", error.code);
    throw new Error("Log out failed");
  }
}
