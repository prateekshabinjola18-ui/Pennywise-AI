import Link from "next/link";

import { Logo } from "@/components/landing/logo";

const groups = [
  {
    title: "On this page",
    links: [
      { href: "#preview", label: "Preview" },
      { href: "#features", label: "Features" },
      { href: "#small-spends", label: "Small spends" },
      { href: "#how-it-works", label: "How it works" },
    ],
  },
  {
    title: "In the app",
    links: [
      { href: "/dashboard", label: "Dashboard" },
      { href: "/transactions", label: "Transactions" },
      { href: "/budgets", label: "Budgets" },
      { href: "/assistant", label: "Assistant" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-12 px-5 py-16 sm:px-8 md:flex-row">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-sage">
            An expense tracker in early development. The figures on this page
            are examples.
          </p>
        </div>
        <div className="flex gap-16 sm:gap-24">
          {groups.map((group) => (
            <nav key={group.title} aria-label={group.title}>
              <h2 className="text-sm font-medium">{group.title}</h2>
              <ul className="mt-3">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="inline-block py-1.5 text-sm text-sage transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>
    </footer>
  );
}
