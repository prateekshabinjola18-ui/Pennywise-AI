import { LayoutDashboard } from "lucide-react";
import type { Metadata } from "next";

import { EmptyState } from "@/components/empty-state";

export const metadata: Metadata = { title: "Dashboard" };

export default function DashboardPage() {
  return (
    <>
      <h1 className="text-2xl font-semibold">Dashboard</h1>
      <EmptyState
        icon={LayoutDashboard}
        title="Nothing to show yet"
        description="Your spending summary will appear here once you can add transactions. That part isn't built yet."
      />
    </>
  );
}
