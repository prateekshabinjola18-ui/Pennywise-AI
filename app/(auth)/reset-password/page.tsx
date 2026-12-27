import type { Metadata } from "next";

import { ResetPasswordForm } from "@/components/auth/reset-password-form";
import { requireRecovery } from "@/lib/auth/recovery";

export const metadata: Metadata = { title: "Choose a new password" };

export default async function ResetPasswordPage() {
  await requireRecovery();

  return <ResetPasswordForm />;
}
