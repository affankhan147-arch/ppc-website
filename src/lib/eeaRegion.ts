// EEA + UK + Switzerland country codes (ISO 3166-1 alpha-2), as sent by
// Cloudflare's `cf-ipcountry` header. Used to decide whether Google Funding
// Choices (not the custom cookie banner) owns advertising consent for this
// visitor. Fail-open: a missing or unparseable code returns false, so the
// custom banner renders as today.
export const EEA_UK_CH_COUNTRIES: ReadonlySet<string> = new Set([
  // EU 27
  "AT",
  "BE",
  "BG",
  "HR",
  "CY",
  "CZ",
  "DK",
  "EE",
  "FI",
  "FR",
  "DE",
  "GR",
  "HU",
  "IE",
  "IT",
  "LV",
  "LT",
  "LU",
  "MT",
  "NL",
  "PL",
  "PT",
  "RO",
  "SK",
  "SI",
  "ES",
  "SE",
  // EEA (non-EU)
  "IS",
  "LI",
  "NO",
  // UK + Switzerland
  "GB",
  "CH",
]);

export function isEEARegionCountry(code: string | null | undefined): boolean {
  if (!code) return false;
  return EEA_UK_CH_COUNTRIES.has(code.trim().toUpperCase());
}
