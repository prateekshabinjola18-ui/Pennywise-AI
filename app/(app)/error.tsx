"use client";

import { Button } from "@/components/ui/button";

export default function AppError({ reset }: { reset: () => void }) {
  return (
    <div role="alert">
      <h1 className="text-2xl font-semibold">Something went wrong</h1>
      <p className="mt-2 mb-6 text-muted-foreground">
        We couldn&apos;t load this page. Check your internet connection, then
        try again.
      </p>
      <Button onClick={reset}>Try again</Button>
    </div>
  );
}
