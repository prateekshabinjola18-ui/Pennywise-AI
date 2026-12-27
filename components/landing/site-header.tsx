"use client";

import { Menu } from "lucide-react";
import { useState } from "react";

import { ButtonLink } from "@/components/landing/button-link";
import { Logo } from "@/components/landing/logo";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const links = [
  { href: "#preview", label: "Preview" },
  { href: "#features", label: "Features" },
  { href: "#small-spends", label: "Small spends" },
  { href: "#how-it-works", label: "How it works" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-ink">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <Logo />

        <nav aria-label="Main" className="hidden gap-1 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-md px-3 py-2 text-sm text-sage transition-colors outline-none hover:text-white focus-visible:ring-3 focus-visible:ring-copper-light/60"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden gap-2 md:flex">
          <ButtonLink href="/login" look="outline" className="h-9 px-4 text-sm">
            Log in
          </ButtonLink>
          <ButtonLink href="/signup" className="h-9 px-4 text-sm">
            Get started
          </ButtonLink>
        </div>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger
            render={
              <Button
                variant="ghost"
                className="size-11 text-white hover:bg-white/10 hover:text-white aria-expanded:bg-white/10 aria-expanded:text-white md:hidden"
              />
            }
          >
            <Menu aria-hidden="true" className="size-5" />
            <span className="sr-only">Open menu</span>
          </SheetTrigger>
          <SheetContent className="border-white/10 bg-ink p-5 text-white [&_[data-slot=sheet-close]]:text-white [&_[data-slot=sheet-close]]:hover:bg-white/10">
            <SheetTitle className="text-white">Menu</SheetTitle>
            <nav aria-label="Mobile" className="flex flex-col">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="border-b border-white/10 py-4 text-lg"
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <ButtonLink href="/signup">Get started</ButtonLink>
            <ButtonLink href="/login" look="outline">
              Log in
            </ButtonLink>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
