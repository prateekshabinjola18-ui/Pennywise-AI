import "server-only";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import { getUser } from "@/lib/auth/user";

const COOKIE = "password-recovery";

/** Remembers for 15 minutes that this user opened a password reset link. */
export async function startRecovery(userId: string) {
  (await cookies()).set(COOKIE, userId, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/reset-password",
    maxAge: 15 * 60,
  });
}

/**
 * Being logged in isn't enough to set a new password without the old one:
 * the user must have just opened a reset link from their email.
 */
export async function requireRecovery() {
  const user = await getUser();
  const recovering = (await cookies()).get(COOKIE)?.value;
  if (!user || recovering !== user.id) redirect("/forgot-password?error=link");
  return user;
}
