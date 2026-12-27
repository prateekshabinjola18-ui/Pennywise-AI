import type { Metadata } from "next";

import { ForgotPasswordForm } from "@/components/auth/forgot-password-form";

export const metadata: Metadata = { title: "Forgot password" };

export default async function ForgotPasswordPage({
  searchParams,
}: PageProps<"/forgot-password">) {
  const { error } = await searchParams;

  return (
    <>
      <h1 className="text-2xl font-semibold tracking-tight">
        Reset your password
      </h1>
      {error === "link" && (
        <p role="alert" className="mt-4 rounded-xl bg-copper-pale/50 p-4 text-sm">
          That reset link has expired or was already used. Ask for a new one
          below.
        </p>
      )}
      <ForgotPasswordForm />
    </>
  );
}
