import { connection } from "next/server";

import { getEnv, type Env } from "@/lib/env";

const TIMEOUT_MS = 5000;

type SupabaseStatus = "reachable" | "unreachable" | "not_configured";

// Only fixed words are ever returned: no keys, URLs or raw error messages.
function reply(supabase: SupabaseStatus) {
  const healthy = supabase === "reachable";

  return Response.json(
    { status: healthy ? "ok" : "error", supabase },
    {
      status: healthy ? 200 : 503,
      headers: { "Cache-Control": "no-store" },
    },
  );
}

export async function GET() {
  // Run on every request instead of saving one answer at build time.
  await connection();

  let env: Env;
  try {
    env = getEnv();
  } catch {
    return reply("not_configured");
  }

  try {
    const response = await fetch(
      new URL("/auth/v1/health", env.NEXT_PUBLIC_SUPABASE_URL),
      {
        headers: { apikey: env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY },
        cache: "no-store",
        redirect: "error",
        signal: AbortSignal.timeout(TIMEOUT_MS),
      },
    );
    return reply(response.ok ? "reachable" : "unreachable");
  } catch {
    return reply("unreachable");
  }
}
