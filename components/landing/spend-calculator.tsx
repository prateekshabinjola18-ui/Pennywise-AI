"use client";

import { useState } from "react";

import { formatRupees } from "@/lib/format";
import { cn } from "@/lib/utils";

const examples = [
  { label: "Chai", amount: 20 },
  { label: "Auto ride", amount: 80 },
  { label: "Food delivery", amount: 300 },
];

export function SpendCalculator() {
  const [daily, setDaily] = useState(80);

  return (
    <section
      id="small-spends"
      aria-labelledby="small-spends-heading"
      className="scroll-mt-16 bg-mist"
    >
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-24 sm:px-8 sm:py-32 lg:grid-cols-2 lg:gap-20">
        <div>
          <h2
            id="small-spends-heading"
            className="text-4xl font-semibold tracking-[-0.03em] text-balance sm:text-5xl"
          >
            Small spends are easy to miss
          </h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-pretty text-moss">
            Nobody forgets paying the rent. It&apos;s the little daily things
            that slip by. Move the slider to see what one of yours costs in a
            year.
          </p>
        </div>

        <div>
          <div className="flex items-baseline justify-between gap-4">
            <label htmlFor="daily-spend" className="font-medium">
              Spent every day
            </label>
            <span className="text-2xl font-semibold tabular-nums">
              {formatRupees(daily)}
            </span>
          </div>
          <input
            id="daily-spend"
            type="range"
            min={10}
            max={500}
            step={10}
            value={daily}
            aria-valuetext={`${formatRupees(daily)} a day`}
            onChange={(event) => setDaily(Number(event.target.value))}
            className="mt-4 h-11 w-full cursor-pointer accent-primary"
          />
          <div className="mt-2 flex flex-wrap gap-2">
            {examples.map((example) => (
              <button
                key={example.label}
                type="button"
                aria-pressed={daily === example.amount}
                onClick={() => setDaily(example.amount)}
                className={cn(
                  "min-h-11 rounded-full border border-ink/20 px-4 text-sm transition-colors outline-none hover:border-ink/50 focus-visible:ring-3 focus-visible:ring-ring/50",
                  daily === example.amount && "border-ink bg-ink text-white",
                )}
              >
                {example.label}, {formatRupees(example.amount)}
              </button>
            ))}
          </div>

          <dl
            aria-live="polite"
            className="mt-10 border-t border-ink/15 pt-8"
          >
            <dt className="text-moss">In a year, that&apos;s</dt>
            <dd className="mt-1 text-6xl font-semibold tracking-[-0.05em] tabular-nums sm:text-7xl">
              {formatRupees(daily * 365)}
            </dd>
            <dt className="float-left mt-5 mr-1.5 text-moss">In 30 days: </dt>
            <dd className="mt-5 inline-block font-medium tabular-nums">
              {formatRupees(daily * 30)}
            </dd>
          </dl>
        </div>
      </div>
    </section>
  );
}
