import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";

const plans = [
  {
    title: "Transactions",
    description: "Record what you earn and spend, in one list.",
  },
  {
    title: "Budgets",
    description: "Set a monthly limit and see how much is left.",
  },
  {
    title: "Assistant",
    description: "Ask questions about your spending in plain language.",
  },
];

export default function LandingPage() {
  return (
    <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col px-6">
      <header className="flex h-16 items-center">
        <span className="font-semibold">PennyWise AI</span>
      </header>

      <main className="flex flex-1 flex-col justify-center gap-16 py-16">
        <section>
          <h1 className="max-w-2xl text-4xl font-semibold tracking-tight text-balance sm:text-6xl">
            Know where your money goes
          </h1>
          <p className="mt-6 max-w-xl text-lg text-pretty text-muted-foreground">
            PennyWise AI is an expense tracker in early development. You can look
            around now, but you can&apos;t save any data yet.
          </p>
          <Link
            href="/dashboard"
            className={buttonVariants({
              size: "lg",
              className: "mt-8 h-11 px-5 text-base",
            })}
          >
            Look around
            <ArrowRight aria-hidden="true" />
          </Link>
        </section>

        <section aria-labelledby="plans-heading">
          <h2 id="plans-heading" className="text-lg font-medium">
            What we&apos;re building
          </h2>
          <ul className="mt-4 grid gap-6 border-t pt-6 sm:grid-cols-3">
            {plans.map((plan) => (
              <li key={plan.title}>
                <h3 className="font-medium">{plan.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {plan.description}
                </p>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
}
