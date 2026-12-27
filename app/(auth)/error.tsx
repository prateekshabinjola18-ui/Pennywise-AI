"use client";

import { Button } from "@/components/ui/button";

export default function AuthError({ reset }: { reset: () => void }) {
  return (
    <div role="alert">
      <h1 className="text-2xl font-semibold tracking-tight">
        Something went wrong
      </h1>
      <p className="mt-2 text-sm text-moss">
        Check your internet connection, then try again.
      </p>
      <Button onClick={reset} className="mt-6 h-11 w-full text-base">
        Try again
      </Button>
    </div>
  );
}
