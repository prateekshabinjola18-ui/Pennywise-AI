import { PiggyBank } from "lucide-react";
import type { Metadata } from "next";

import { EmptyState } from "@/components/empty-state";
import { requireMember } from "@/lib/auth/user";

export const metadata: Metadata = { title: "Budgets" };

export default async function BudgetsPage() {
  await requireMember();

  return (
    <>
      <h1 className="text-2xl font-semibold">Budgets</h1>
      <EmptyState
        icon={PiggyBank}
        title="No budgets yet"
        description="Your monthly spending limits will appear here. Creating a budget isn't available yet."
      />
    </>
  );
}
