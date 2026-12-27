import "server-only";

import { createClient } from "@/lib/supabase/server";

export type CurrencyOption = { value: string; label: string };

/** Every currency we support, ready for the picker. */
export async function getCurrencies(): Promise<CurrencyOption[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("currencies")
    .select("code, name, symbol")
    .order("name");
  if (error) throw new Error(`Couldn't load currencies: ${error.code}`);

  return data.map(({ code, name, symbol }) => ({
    value: code,
    label: `${name} (${symbol === code ? code : `${code}, ${symbol}`})`,
  }));
}
