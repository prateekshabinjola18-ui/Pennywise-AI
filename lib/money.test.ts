import { describe, expect, it } from "vitest";

import { formatMoney, parseAmount, type Currency } from "./money";

const INR: Currency = { code: "INR", symbol: "₹", decimal_digits: 2 };
const USD: Currency = { code: "USD", symbol: "$", decimal_digits: 2 };
const JPY: Currency = { code: "JPY", symbol: "¥", decimal_digits: 0 };
const KWD: Currency = { code: "KWD", symbol: "KWD", decimal_digits: 3 };

describe("parseAmount", () => {
  it.each([
    [INR, "450.5", "450.50"],
    [INR, " 007 ", "7.00"],
    [INR, "999999999999.99", "999999999999.99"],
    [USD, "0.01", "0.01"],
    [JPY, "500", "500"],
    [KWD, "1.234", "1.234"],
    [KWD, "1.2", "1.200"],
  ])("accepts $code %s", (currency, input, expected) => {
    expect(parseAmount(input, currency).data).toBe(expected);
  });

  it.each([
    [INR, "10.999"],
    [USD, "1.001"],
    [JPY, "5.5"],
    [KWD, "1.2345"],
  ])("rejects too many decimals: $code %s", (currency, input) => {
    expect(parseAmount(input, currency).success).toBe(false);
  });

  it.each(["", "abc", "-5", "0", "0.00", "1,500", "1e5", ".5", "5.", "NaN", "Infinity", "1000000000000"])(
    "rejects %j",
    (input) => {
      expect(parseAmount(input, INR).success).toBe(false);
    },
  );

  it("explains the problem", () => {
    expect(parseAmount("5.5", JPY).error?.issues[0].message).toBe(
      "JPY doesn't use decimals",
    );
  });
});

describe("formatMoney", () => {
  it.each([
    [INR, "450.50", "₹450.50"],
    [USD, "1234.5", "$1,234.50"],
    [USD, "-20.00", "-$20.00"],
    [JPY, "1500", "¥1,500"],
    // Intl puts a non-breaking space after symbols made of letters.
    [KWD, "1.234", "KWD\u00a01.234"],
  ])("formats $code %s", (currency, amount, expected) => {
    expect(formatMoney(amount, currency)).toBe(expected);
  });

  it("uses Indian grouping when asked", () => {
    expect(formatMoney("1234567.00", INR, "en-IN")).toBe("₹12,34,567.00");
  });

  it("keeps large amounts exact", () => {
    expect(formatMoney("999999999999999999.99", INR)).toBe(
      "₹999,999,999,999,999,999.99",
    );
  });

  it.each(["10.999", "abc", ""])("refuses %j instead of rounding", (amount) => {
    expect(() => formatMoney(amount, INR)).toThrow(RangeError);
  });
});
