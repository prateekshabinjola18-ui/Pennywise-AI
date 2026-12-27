import "server-only";

/**
 * This app's own address, used in email links. It comes from the server's
 * settings, not the request, so a visitor can't change it.
 */
export function getSiteUrl() {
  const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  return host ? `https://${host}` : `http://localhost:${process.env.PORT ?? 3000}`;
}
