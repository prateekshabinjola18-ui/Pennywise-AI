import type { Metadata } from "next";
import { headers } from "next/headers";

import { LogOutButton } from "@/components/auth/log-out-button";
import { WelcomeForm } from "@/components/auth/welcome-form";
import { getCurrencies } from "@/lib/auth/currencies";
import { requireNewUser } from "@/lib/auth/user";
import { suggestCurrency } from "@/lib/region-currency";

export const metadata: Metadata = { title: "Welcome" };

export default async function WelcomePage() {
  const user = await requireNewUser();
  const currencies = await getCurrencies();
  const suggested = suggestCurrency((await headers()).get("accept-language"));

  return (
    <>
      <h1 className="text-2xl font-semibold tracking-tight">
        Welcome to PennyWise AI
      </h1>
      <p className="mt-2 text-sm text-moss">Two quick details to set you up.</p>
      <WelcomeForm
        name={user.fullName ?? ""}
        currencies={currencies}
        suggested={currencies.find((currency) => currency.value === suggested)}
      />
      <LogOutButton className="mt-3 h-11 w-full" />
    </>
  );
}
