"use client";

import { LogOut } from "lucide-react";
import { useState, useTransition } from "react";

import { logOut } from "@/app/(auth)/actions";
import { Button } from "@/components/ui/button";

export function LogOutButton({ className }: { className?: string }) {
  const [pending, startTransition] = useTransition();
  const [failed, setFailed] = useState(false);

  function handleClick() {
    startTransition(async () => {
      try {
        setFailed(false);
        await logOut();
        // A full page load, so nothing private stays in the browser's memory.
        window.location.replace("/login");
      } catch {
        setFailed(true);
      }
    });
  }

  return (
    <>
      <Button
        variant="ghost"
        onClick={handleClick}
        disabled={pending}
        className={className}
      >
        <LogOut aria-hidden="true" />
        {pending ? "Logging out…" : "Log out"}
      </Button>
      {failed && (
        <p role="alert" className="text-sm text-destructive">
          Couldn&apos;t log out. Please try again.
        </p>
      )}
    </>
  );
}
