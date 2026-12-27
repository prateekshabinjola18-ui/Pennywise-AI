import type { Metadata } from "next";

import { CurrencyForm, NameForm } from "@/components/auth/settings-forms";
import { getCurrencies } from "@/lib/auth/currencies";
import { requireMember } from "@/lib/auth/user";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = { title: "Settings" };

/** The currency locks as soon as one transaction or budget exists. */
async function hasEntries() {
  const supabase = await createClient();
  const results = await Promise.all([
    supabase.from("transactions").select("id").limit(1),
    supabase.from("budgets").select("id").limit(1),
  ]);

  return results.some(({ data, error }) => {
    if (error) throw new Error(`Couldn't check for entries: ${error.code}`);
    return data.length > 0;
  });
}

export default async function SettingsPage() {
  const user = await requireMember();
  const [currencies, locked] = await Promise.all([
    getCurrencies(),
    hasEntries(),
  ]);
  const current =
    currencies.find((currency) => currency.value === user.currency) ?? null;

  return (
    <>
      <div>
        <h1 className="text-2xl font-semibold">Settings</h1>
        <p className="mt-1 text-sm break-all text-muted-foreground">
          Logged in as {user.email}
        </p>
      </div>
      <div className="grid max-w-md gap-6">
        <section aria-label="Name" className="rounded-xl border p-5">
          <NameForm name={user.fullName ?? ""} />
        </section>
        <section aria-label="Currency" className="rounded-xl border p-5">
          {locked ? (
            <>
              <h2 className="text-sm font-medium">Currency</h2>
              <p className="mt-1">{current?.label}</p>
              <p className="mt-2 text-sm text-muted-foreground">
                This is locked because you already have saved entries.
              </p>
            </>
          ) : (
            <CurrencyForm current={current} currencies={currencies} />
          )}
        </section>
      </div>
    </>
  );
}
