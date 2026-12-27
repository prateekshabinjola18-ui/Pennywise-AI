import { cn } from "@/lib/utils";
import { formatRupees } from "@/lib/format";

function FeatureCard({
  title,
  description,
  className,
  children,
}: {
  title: string;
  description: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <li
      className={cn(
        "group flex flex-col justify-between gap-10 overflow-hidden rounded-2xl p-6 sm:p-8",
        className,
      )}
    >
      <div>
        <h3 className="text-2xl font-semibold tracking-tight">{title}</h3>
        <p className="mt-2 max-w-sm leading-relaxed text-pretty opacity-80">
          {description}
        </p>
      </div>
      {children}
    </li>
  );
}

const entries = [
  { name: "Chai and samosa", amount: 45 },
  { name: "Auto to work", amount: 80 },
  { name: "Phone recharge", amount: 299 },
];

export function Features() {
  return (
    <section
      id="features"
      aria-labelledby="features-heading"
      className="mx-auto max-w-6xl scroll-mt-16 px-5 py-24 sm:px-8 sm:py-32"
    >
      <h2
        id="features-heading"
        className="max-w-2xl text-4xl font-semibold tracking-[-0.03em] text-balance sm:text-5xl"
      >
        Less bookkeeping. More knowing.
      </h2>
      <p className="mt-5 max-w-xl text-lg text-pretty text-moss">
        Three tools we&apos;re building, each with one clear job. The examples
        below use sample data.
      </p>

      <ul className="mt-12 grid gap-4 lg:grid-cols-5">
        <FeatureCard
          title="Transactions"
          description="Every payment in one tidy list, from the monthly rent to the evening chai."
          className="bg-mist lg:col-span-3"
        >
          <div className="-mb-6 rounded-t-xl bg-white px-5 pt-2 pb-6 shadow-[0_-8px_32px_-12px_rgb(8_38_30/0.18)] transition-transform duration-300 motion-safe:group-hover:-translate-y-1.5 sm:-mb-8 sm:ml-16">
            {entries.map((entry) => (
              <div
                key={entry.name}
                className="flex justify-between gap-4 border-b border-ink/10 py-3.5 text-sm last:border-0"
              >
                <span>{entry.name}</span>
                <span className="font-medium tabular-nums">
                  {formatRupees(entry.amount)}
                </span>
              </div>
            ))}
          </div>
        </FeatureCard>

        <FeatureCard
          title="Budgets"
          description="Pick a limit for the month and always know how much room is left."
          className="bg-copper-pale lg:col-span-2"
        >
          <div>
            <div className="flex items-end justify-between gap-4">
              <p className="text-sm">
                Eating out
                <span className="mt-1 block text-3xl font-semibold tracking-tight">
                  {formatRupees(1700)} left
                </span>
              </p>
              <p className="text-sm">of {formatRupees(6000)}</p>
            </div>
            <div
              aria-hidden="true"
              className="mt-4 h-3 overflow-hidden rounded-full bg-white"
            >
              <div
                className="h-full origin-left rounded-full bg-primary"
                style={{ width: `${(4300 / 6000) * 100}%` }}
              />
            </div>
          </div>
        </FeatureCard>

        <FeatureCard
          title="Assistant"
          description="Ask about your own spending the way you'd ask a friend who's good with money."
          className="bg-pine text-white lg:col-span-5 lg:flex-row lg:items-center"
        >
          <div className="w-full space-y-3 text-sm lg:max-w-lg">
            <p className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-sm bg-copper-light px-4 py-3 text-ink">
              Where did most of my money go this month?
            </p>
            <p className="w-fit max-w-[85%] rounded-2xl rounded-bl-sm bg-white/10 px-4 py-3 leading-relaxed">
              Groceries, at {formatRupees(6200)}. Eating out came next, at{" "}
              {formatRupees(4300)}.
            </p>
          </div>
        </FeatureCard>
      </ul>
    </section>
  );
}
