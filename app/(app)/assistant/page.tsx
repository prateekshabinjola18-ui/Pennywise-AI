import { MessageCircle } from "lucide-react";
import type { Metadata } from "next";

import { EmptyState } from "@/components/empty-state";
import { requireMember } from "@/lib/auth/user";

export const metadata: Metadata = { title: "Assistant" };

export default async function AssistantPage() {
  await requireMember();

  return (
    <>
      <h1 className="text-2xl font-semibold">Assistant</h1>
      <EmptyState
        icon={MessageCircle}
        title="The assistant isn't available yet"
        description="Later, you'll be able to ask questions about your own spending here."
      />
    </>
  );
}
