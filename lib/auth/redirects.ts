export const HOME = "/dashboard";

const privatePaths = [
  "/dashboard",
  "/transactions",
  "/budgets",
  "/assistant",
  "/settings",
  "/welcome",
];

/** True for private pages and anything beneath them. */
export function isPrivate(pathname: string) {
  return privatePaths.some(
    (path) => pathname === path || pathname.startsWith(`${path}/`),
  );
}

/**
 * Where to go after login. Only our own private pages are allowed, so a link
 * like /login?next=https://evil.example can't send anyone to another site.
 */
export function safeNext(next: unknown): string {
  return typeof next === "string" && privatePaths.includes(next) ? next : HOME;
}
