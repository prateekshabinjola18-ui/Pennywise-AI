import type { NextRequest } from "next/server";

import { updateSession } from "@/lib/supabase/proxy";

export async function proxy(request: NextRequest) {
  return updateSession(request);
}

export const config = {
  // Every page except the landing page, static files and the health check.
  matcher: ["/((?!_next/|images/|api/health|favicon.ico).+)"],
};
