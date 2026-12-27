import { expect, it } from "vitest";

import { suggestCurrency } from "./region-currency";

it.each([
  ["en-IN,en;q=0.9", "INR"],
  ["ja-JP", "JPY"],
  ["zh-Hant-TW,zh;q=0.9", "TWD"],
  ["fr,fr-FR;q=0.9,en-US;q=0.8", "EUR"],
  ["en", undefined],
  ["xx-ZZ", undefined],
  ["", undefined],
  [null, undefined],
])("suggests from %j", (header, currency) => {
  expect(suggestCurrency(header)).toBe(currency);
});
