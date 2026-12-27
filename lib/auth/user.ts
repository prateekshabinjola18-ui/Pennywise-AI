import "server-only";

import { redirect } from "next/navigation";
import { connection } from "next/server";
import { cache } from "react";

import { HOME } from "@/lib/auth/redirects";
import { createClient } from "@/lib/supabase/server";

/**
 * The verified visitor and their profile, or null. `cache` shares the answer
 * within one request only, never between users.
 */
export const getUser = cache(async () => {
  // Wait for a real visit: never prepare someone's page ahead of time.
  await connection();

  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  if (!data?.claims) return null;

  const { data: profile, error } = await supabase
    .from("profiles")
    .select("full_name, preferred_currency")
    .eq("id", data.claims.sub)
    .maybeSingle();

  if (error) throw new Error(`Couldn't load the profile: ${error.code}`);
  // The account was deleted, but its session hasn't expired yet.
  if (!profile) return null;

  return {
    id: data.claims.sub,
    email: data.claims.email ?? "",
    fullName: profile.full_name,
    currency: profile.preferred_currency,
  };
});

/** For Server Actions, and pages that work before a currency is chosen. */
export async function requireUser() {
  return (await getUser()) ?? redirect("/login?error=session");
}

/** For every page inside the app. */
export async function requireMember() {
  const user = await requireUser();
  return user.currency ? user : redirect("/welcome");
}

/** For /welcome, which is skipped once a currency is chosen. */
export async function requireNewUser() {
  const user = await requireUser();
  return user.currency ? redirect(HOME) : user;
}
