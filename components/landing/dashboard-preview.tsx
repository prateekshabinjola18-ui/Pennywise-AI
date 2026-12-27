import { formatRupees } from "@/lib/format";

// Made-up figures for the picture only, and labelled "Sample data" on the page.
// Totals are calculated from these lists so the numbers always agree.
const budget = 30000;
const categories = [
  { name: "Groceries", amount: 6200 },
  { name: "Eating out", amount: 4300 },
  { name: "Bills", amount: 3800 },
  { name: "Transport", amount: 2900 },
  { name: "Entertainment", amount: 1200 },
];
const recent = [
  { name: "Vegetable market", category: "Groceries", amount: 340 },
  { name: "Metro card top-up", category: "Transport", amount: 500 },
  { name: "Dinner with friends", category: "Eating out", amount: 860 },
  { name: "Electricity bill", category: "Bills", amount: 1450 },
];

const spent = categories.reduce((sum, item) => sum + item.amount, 0);
const largest = Math.max(...categories.map((item) => item.amount));

export function DashboardPreview() {
  return (
    <section
      id="preview"
      aria-labelledby="preview-heading"
      className="relative scroll-mt-24 px-5 sm:px-8"
    >
      <div className="mx-auto -mt-24 max-w-6xl overflow-hidden rounded-2xl bg-white shadow-[0_40px_80px_-32px_rgb(8_38_30/0.45)] ring-1 ring-ink/10 sm:-mt-32">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/10 px-5 py-4 sm:px-8">
          <h2 id="preview-heading" className="font-semibold tracking-tight">
            Your month at a glance
          </h2>
          <p className="rounded-full bg-copper-pale px-3 py-1 text-xs font-medium text-ink">
            Sample data
          </p>
        </div>

        <div className="grid lg:grid-cols-[1fr_1.25fr_1.1fr] lg:divide-x lg:divide-ink/10">
          <div className="p-5 sm:p-8">
            <h3 className="text-sm text-moss">Left to spend</h3>
            <p className="mt-2 text-5xl font-semibold tracking-[-0.04em]">
              {formatRupees(budget - spent)}
            </p>
            <div
              aria-hidden="true"
              className="mt-7 h-2.5 overflow-hidden rounded-full bg-mist"
            >
              <div
                className="h-full rounded-full bg-fern"
                style={{ width: `${(spent / budget) * 100}%` }}
              />
            </div>
            <p className="mt-3 text-sm text-moss">
              {formatRupees(spent)} spent of {formatRupees(budget)}
            </p>
          </div>

          <div className="border-t border-ink/10 p-5 sm:p-8 lg:border-t-0">
            <h3 className="text-sm text-moss">Where it went</h3>
            <ul className="mt-4 space-y-3.5">
              {categories.map((item) => (
                <li key={item.name} className="text-sm">
                  <div className="flex justify-between gap-4">
                    <span>{item.name}</span>
                    <span className="font-medium tabular-nums">
                      {formatRupees(item.amount)}
                    </span>
                  </div>
                  <div
                    aria-hidden="true"
                    className="mt-1.5 h-2 rounded-r bg-fern"
                    style={{ width: `${(item.amount / largest) * 100}%` }}
                  />
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-ink/10 p-5 sm:p-8 lg:border-t-0">
            <h3 className="text-sm text-moss">Recent transactions</h3>
            <ul className="mt-2 divide-y divide-ink/10">
              {recent.map((item) => (
                <li
                  key={item.name}
                  className="flex items-center justify-between gap-4 py-3 text-sm"
                >
                  <span>
                    <span className="block font-medium">{item.name}</span>
                    <span className="text-moss">{item.category}</span>
                  </span>
                  <span className="tabular-nums">
                    {formatRupees(item.amount)}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
