import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

import { HOME, isPrivate } from "@/lib/auth/redirects";
import type { Database } from "@/lib/database.types";
import { getEnv } from "@/lib/env";

/** Refreshes the login cookies, then redirects if the page isn't for this visitor. */
export async function updateSession(request: NextRequest) {
  const env = getEnv();
  let response = NextResponse.next({ request });

  const supabase = createServerClient<Database>(
    env.NEXT_PUBLIC_SUPABASE_URL,
    env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet, headers) {
          // Update the request too, so the page sees the new session.
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value),
          );
          response = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) =>
            response.cookies.set(name, value, options),
          );
          // These headers stop shared caches from storing someone's session.
          Object.entries(headers).forEach(([name, value]) =>
            response.headers.set(name, value),
          );
        },
      },
    },
  );

  // Checks the token's signature. Don't use getSession() here: it trusts the
  // cookie without checking it.
  const { data } = await supabase.auth.getClaims();
  const { pathname, searchParams } = request.nextUrl;

  if (isPrivate(pathname)) {
    // Never let a browser or shared cache keep someone's private page.
    response.headers.set("Cache-Control", "private, no-store");
  }

  // Form submissions aren't redirected: each Server Action checks the user.
  if (request.method !== "GET" && request.method !== "HEAD") return response;

  if (!data?.claims && isPrivate(pathname)) {
    return redirectTo(`/login?next=${encodeURIComponent(pathname)}`, request, response);
  }

  // With ?error=… the login page has something to tell them, so let it show.
  if (
    data?.claims &&
    (pathname === "/login" || pathname === "/signup") &&
    !searchParams.has("error")
  ) {
    return redirectTo(HOME, request, response);
  }

  return response;
}

/** Redirects while keeping any refreshed cookies and cache headers. */
function redirectTo(path: string, request: NextRequest, from: NextResponse) {
  const redirect = NextResponse.redirect(new URL(path, request.url));
  from.cookies.getAll().forEach((cookie) => redirect.cookies.set(cookie));
  redirect.headers.set("Cache-Control", "private, no-store");
  return redirect;
}
