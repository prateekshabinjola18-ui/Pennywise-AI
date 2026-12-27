/** Which regions use each currency we support (ISO 3166 region codes). */
const regions: Record<string, string> = {
  AED: "AE", ARS: "AR", AUD: "AU KI NR TV", BDT: "BD", BHD: "BH", BRL: "BR",
  CAD: "CA", CHF: "CH LI", CLP: "CL", CNY: "CN", COP: "CO", CZK: "CZ",
  DKK: "DK FO GL", EGP: "EG",
  EUR: "AD AT BE BG CY DE EE ES FI FR GR HR IE IT LT LU LV MC ME MT NL PT SI SK SM VA XK",
  GBP: "GB GG IM JE", GHS: "GH", HKD: "HK", HUF: "HU", IDR: "ID", ILS: "IL PS",
  INR: "IN", ISK: "IS", JOD: "JO", JPY: "JP", KES: "KE", KRW: "KR", KWD: "KW",
  LKR: "LK", MAD: "MA EH", MXN: "MX", MYR: "MY", NGN: "NG", NOK: "NO SJ",
  NPR: "NP", NZD: "NZ CK NU TK", OMR: "OM", PEN: "PE", PHP: "PH", PKR: "PK",
  PLN: "PL", QAR: "QA", RON: "RO", SAR: "SA", SEK: "SE", SGD: "SG", THB: "TH",
  TND: "TN", TRY: "TR", TWD: "TW", UAH: "UA", UGX: "UG",
  USD: "US PR EC SV PA GU VI AS MP TL MH FM PW", VND: "VN",
  XAF: "CM CF TD CG GQ GA", XOF: "BJ BF CI GW ML NE SN TG", ZAR: "ZA",
};

/**
 * Suggests a currency from the browser's Accept-Language header, such as
 * "en-IN,en;q=0.9". Returns undefined when no language names a region we know.
 */
export function suggestCurrency(acceptLanguage: string | null) {
  for (const entry of (acceptLanguage ?? "").split(",")) {
    const region = /-([a-z]{2})(?:$|-)/i.exec(entry.split(";")[0].trim())?.[1];
    if (!region) continue;

    const match = Object.entries(regions).find(([, list]) =>
      list.split(" ").includes(region.toUpperCase()),
    );
    if (match) return match[0];
  }
}
