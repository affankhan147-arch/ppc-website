// Consolidation test 23 Dec 2026 — STAGED LOCALLY, NOT PUSHED.
//
// Reversible noindex test for 5 cannibalised city subpages. Each earned
// 0 clicks at average position 28.7-37.2 in the GSC 3-month export
// (16 Sep-15 Dec 2026, uploaded 17 Dec) while its city hub ranks far
// stronger, so the hub + the generic service owner should absorb the
// queries once the subpage leaves the index.
//
// This file drives ONLY the sitemap exclusion (src/app/sitemap.ts).
// The matching `X-Robots-Tag: noindex, follow` headers live in
// next.config.mjs (headers()) — next.config cannot import this TS
// module, so the two lists must be kept in sync by hand. Both lists
// are the same 5 paths below, nothing else.
//
// Deliberately NOT here (see board.md in the staging folder):
// - No 301s and no canonical-to-hub: page-level GSC data is pre-collapse
//   (17-18 Dec) and pre-dates the 18-23 Dec owner upgrades, so a
//   permanent redirect is not safe on this evidence.
// - No page with clicks, no page with >=2,000 impressions/3mo, no
//   owner page, no 18-23 Dec winner (services hub, 24-hour owner,
//   Fort Worth hub, restaurant drain, bathtub, sewer camera,
//   shower drain) is touched.
// - Austin / Fort Worth / Dallas / Plano 24h subpages and the weak-hub
//   Allen / Bedford / Cedar Hill subpages are excluded pending fresh
//   GSC data (board.md lists exactly what is needed).
//
// Rollback: delete this file, remove its import + filter line from
// src/app/sitemap.ts, and delete the 5 header entries in
// next.config.mjs. Pages stay live throughout; content, URL and the
// referral phone CTA are unchanged.

export const CONSOLIDATION_NOINDEX_PATHS: readonly string[] = [
  // 0 clicks, 1,949 imp, pos 30.28 -> hub /cities/arlington
  // (1 click, 6,708 imp, pos 18.45); generic owner
  // /services/24-hour-emergency-plumber.
  "/cities/arlington/24-hour-emergency-plumber",
  // 0 clicks, 1,655 imp, pos 28.66 -> hub /cities/mckinney
  // (2 clicks, 3,834 imp, pos 12.42); generic owner as above.
  "/cities/mckinney/24-hour-emergency-plumber",
  // 0 clicks, 1,013 imp, pos 29.27 -> hub /cities/frisco
  // (0 clicks, 2,583 imp, pos 12.80); generic owner as above.
  "/cities/frisco/24-hour-emergency-plumber",
  // 0 clicks, 695 imp, pos 31.00 -> hub /cities/carrollton
  // (0 clicks, 3,567 imp, pos 10.62); generic owner as above.
  "/cities/carrollton/24-hour-emergency-plumber",
  // 0 clicks, 733 imp, pos 37.22 -> hub /cities/denton
  // (2 clicks, 2,421 imp, pos 12.72); generic owner
  // /services/emergency-drain-cleaning.
  "/cities/denton/emergency-drain-cleaning",
  // GSC 13th batch 2, 28 Dec 2026 (28d to 26 Dec, fresh Excel):
  // 0 clicks / 1,129 imp / pos 49.1 -> hub /cities/plano (645 imp,
  // pos 15.56); generic owner /services/24-hour-emergency-plumber.
  "/cities/plano/24-hour-emergency-plumber",
  // 0 clicks / 167 imp / pos 28.03 -> hub /cities/allen (234 imp,
  // pos 16.83); generic owner as above.
  "/cities/allen/24-hour-emergency-plumber",
  // 0 clicks / 34 imp / pos 32.97 -> hub /cities/san-marcos (588 imp,
  // pos 27.19); generic owner as above.
  "/cities/san-marcos/24-hour-emergency-plumber",
  // Perfection v2 28 Dec: 0 clicks / 5,748 imp / pos 38.1 (28d GSC),
  // largest zero-click waste; generic owner /services/24-hour-emergency-plumber kept.
  "/cities/austin/24-hour-emergency-plumber",
];

const CONSOLIDATION_NOINDEX_SET = new Set(CONSOLIDATION_NOINDEX_PATHS);

export function isConsolidationNoindexPath(path: string): boolean {
  return CONSOLIDATION_NOINDEX_SET.has(path);
}
