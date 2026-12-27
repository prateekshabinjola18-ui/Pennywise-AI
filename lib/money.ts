import { z } from "zod";

import type { Tables } from "@/lib/database.types";

/** The parts of a row in the currencies table that money needs. */
export type Currency = Pick<
  Tables<"currencies">,
  "code" | "symbol" | "decimal_digits"
>;

// Amounts stay as text everywhere in the app. JavaScript numbers can't hold
// every decimal exactly (0.1 + 0.2 is 0.30000000000000004), so all adding and
// comparing happens in SQL.

/** Zod schema for an amount typed by a user, using the database's own rules. */
export function amountSchema(currency: Currency) {
  const digits = currency.decimal_digits;

  return z
    .string()
    .trim()
    .regex(/^\d+(\.\d+)?$/, "Enter a number like 450 or 450.50, without commas")
    .refine((value) => (value.split(".")[1] ?? "").length <= digits, {
      error:
        digits === 0
          ? `${currency.code} doesn't use decimals`
          : `${currency.code} allows up to ${digits} decimals`,
    })
    .refine((value) => /[1-9]/.test(value), {
      error: "Enter an amount above zero",
    })
    .refine((value) => value.split(".")[0].replace(/^0+/, "").length <= 12, {
      error: "That amount is too large",
    })
    .transform((value) => {
      const [whole, decimals = ""] = value.split(".");
      const cleanWhole = whole.replace(/^0+(?=\d)/, "");
      return digits === 0
        ? cleanWhole
        : `${cleanWhole}.${decimals.padEnd(digits, "0")}`;
    });
}

/** Checks an amount. On success, `data` is tidy text such as "450.50". */
export function parseAmount(input: string, currency: Currency) {
  return amountSchema(currency).safeParse(input);
}

/** "450.50" becomes "₹450.50". The locale only affects grouping and layout. */
export function formatMoney(
  amount: string,
  currency: Currency,
  locale = "en",
): string {
  const digits = currency.decimal_digits;
  const match = /^-?\d+(?:\.(\d+))?$/.exec(amount);

  // Intl would silently round extra decimals, so refuse them instead.
  if (!match || (match[1] ?? "").length > digits) {
    throw new RangeError(`Invalid ${currency.code} amount`);
  }

  return (
    new Intl.NumberFormat(locale, {
      style: "currency",
      currency: currency.code,
      minimumFractionDigits: digits,
      maximumFractionDigits: digits,
    })
      // Intl reads text exactly, so the amount never becomes a number.
      .formatToParts(amount as `${number}`)
      .map((part) => (part.type === "currency" ? currency.symbol : part.value))
      .join("")
  );
}
