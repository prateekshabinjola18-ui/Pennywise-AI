import { ArrowLeftRight } from "lucide-react";
import type { Metadata } from "next";

import { EmptyState } from "@/components/empty-state";
import { requireMember } from "@/lib/auth/user";

export const metadata: Metadata = { title: "Transactions" };

export default async function TransactionsPage() {
  await requireMember();

  return (
    <>
      <h1 className="text-2xl font-semibold">Transactions</h1>
      <EmptyState
        icon={ArrowLeftRight}
        title="No transactions yet"
        description="Your income and expenses will be listed here. Adding them isn't available yet."
      />
    </>
  );
}
