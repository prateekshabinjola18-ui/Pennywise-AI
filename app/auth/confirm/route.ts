import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";

import { startRecovery } from "@/lib/auth/recovery";
import { HOME } from "@/lib/auth/redirects";
import { createClient } from "@/lib/supabase/server";

const linkSchema = z.union([
  // Our own email templates. These links work in any browser.
  z.object({
    token_hash: z.string().min(1).max(200),
    type: z.enum(["email", "recovery"]),
  }),
  // Supabase's built-in templates. These only log you in when the link is
  // opened in the browser that asked for it.
  z.object({ code: z.string().min(1).max(200) }),
]);

/** Checks the link's one-time token and saves the session in cookies. */
async function openLink(link: z.infer<typeof linkSchema>) {
  const supabase = await createClient();

  if ("code" in link) {
    const { data, error } = await supabase.auth.exchangeCodeForSession(link.code);
    const redirectType = "redirectType" in data ? data.redirectType : null;
    return {
      userId: error ? undefined : data.user?.id,
      isRecovery: redirectType === "recovery",
    };
  }

  const { data, error } = await supabase.auth.verifyOtp(link);
  return {
    userId: error ? undefined : data.user?.id,
    isRecovery: link.type === "recovery",
  };
}

/** Opened from our emails, for confirming an address or resetting a password. */
export async function GET(request: NextRequest) {
  const link = linkSchema.safeParse(
    Object.fromEntries(request.nextUrl.searchParams),
  );
  const { userId, isRecovery } = link.success
    ? await openLink(link.data)
    : { userId: undefined, isRecovery: false };

  let destination = isRecovery ? "/reset-password" : HOME;
  if (!userId) {
    destination = isRecovery
      ? "/forgot-password?error=link"
      : "/login?error=link";
  } else if (isRecovery) {
    await startRecovery(userId);
  }

  return NextResponse.redirect(new URL(destination, request.url), {
    headers: { "Cache-Control": "private, no-store" },
  });
}
