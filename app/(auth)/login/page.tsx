import type { Metadata } from "next";

import { LoginForm } from "@/components/auth/login-form";
import { ResendForm } from "@/components/auth/resend-form";
import { safeNext } from "@/lib/auth/redirects";

export const metadata: Metadata = { title: "Log in" };

export default async function LoginPage({ searchParams }: PageProps<"/login">) {
  const { next, error } = await searchParams;

  return (
    <>
      {error === "link" && (
        <section className="mb-8 rounded-xl bg-copper-pale/50 p-4">
          <h2 className="font-semibold">That link didn&apos;t work</h2>
          <p className="mt-1 mb-4 text-sm">
            It has expired or was already used. If you&apos;ve confirmed your
            email, log in below. If not, get a new link.
          </p>
          <ResendForm />
        </section>
      )}
      {error === "session" && (
        <p role="alert" className="mb-6 rounded-xl bg-copper-pale/50 p-4 text-sm">
          Your session has ended. Please log in again.
        </p>
      )}
      <LoginForm next={safeNext(next)} />
    </>
  );
}
