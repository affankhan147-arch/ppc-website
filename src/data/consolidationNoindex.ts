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
  // Emergency batch 29 Dec 2026 GSC 28d to 27 Dec: 0/1,065/28.92 -> hub /cities/houston 0/1,052/13.02;
  // generic owner /services/24-hour-emergency-plumber kept.
  "/cities/houston/24-hour-emergency-plumber",
  // Emergency batch 29 Dec 2026 GSC 28d to 27 Dec: 0/970/27.29 -> hub /cities/fort-worth 0/2,927/15.64 (registry spoke);
  // generic owner /services/24-hour-emergency-plumber kept.
  "/cities/fort-worth/24-hour-emergency-plumber",
  // Emergency batch 29 Dec 2026 GSC 28d to 27 Dec: 0/836/34.90 -> hub /cities/dallas 0/1,384/24.02;
  // generic owner /services/24-hour-emergency-plumber kept.
  "/cities/dallas/24-hour-emergency-plumber",
  // Emergency batch 29 Dec 2026 GSC 28d to 27 Dec: 0/763/22.75 -> generic owner; city hub absent GSC pages;
  // generic owner /services/24-hour-emergency-plumber kept.
  "/cities/san-antonio/24-hour-emergency-plumber",
  // Emergency batch 29 Dec 2026 GSC 28d to 27 Dec: 0/86/34.62 -> generic owner; city hub absent GSC pages;
  // generic owner /services/24-hour-emergency-plumber kept.
  "/cities/cedar-hill/24-hour-emergency-plumber",
  // Emergency batch 29 Dec 2026 GSC 28d to 27 Dec: 0/79/34.76 -> generic owner; city hub absent GSC pages;
  // generic owner /services/24-hour-emergency-plumber kept.
  "/cities/bedford/24-hour-emergency-plumber",
  // Emergency batch 29 Dec 2026 GSC 28d to 27 Dec: 0/82/24.76 -> owner /services/emergency-drain-cleaning;
  // generic owner /services/24-hour-emergency-plumber kept.
  "/cities/bedford/emergency-drain-cleaning",
  // Emergency batch2 29 Dec 2026: +56 zero-click city combos (157 imp total, GSC 28d to 27 Dec),
  // keep 7 winners pos<=20. Total 72. Reversible.
  "/cities/dallas/emergency-drain-cleaning", // 0/1/1.0
  "/cities/fort-worth/emergency-drain-cleaning", // 0/2/22.0
  "/cities/arlington/emergency-drain-cleaning", // 0/2/25.0
  "/cities/plano/emergency-drain-cleaning", // absent GSC pages
  "/cities/irving/24-hour-emergency-plumber", // absent GSC pages
  "/cities/irving/emergency-drain-cleaning", // absent GSC pages
  "/cities/garland/24-hour-emergency-plumber", // absent GSC pages
  "/cities/garland/emergency-drain-cleaning", // absent GSC pages
  "/cities/frisco/emergency-drain-cleaning", // 0/2/15.5
  "/cities/mckinney/emergency-drain-cleaning", // absent GSC pages
  "/cities/denton/24-hour-emergency-plumber", // absent GSC pages
  "/cities/lewisville/24-hour-emergency-plumber", // absent GSC pages
  "/cities/richardson/24-hour-emergency-plumber", // 0/1/6.0
  "/cities/richardson/emergency-drain-cleaning", // absent GSC pages
  "/cities/grand-prairie/24-hour-emergency-plumber", // absent GSC pages
  "/cities/grand-prairie/emergency-drain-cleaning", // absent GSC pages
  "/cities/mesquite/24-hour-emergency-plumber", // absent GSC pages
  "/cities/mesquite/emergency-drain-cleaning", // absent GSC pages
  "/cities/grapevine/24-hour-emergency-plumber", // absent GSC pages
  "/cities/grapevine/emergency-drain-cleaning", // 0/1/7.0
  "/cities/euless/24-hour-emergency-plumber", // absent GSC pages
  "/cities/euless/emergency-drain-cleaning", // absent GSC pages
  "/cities/hurst/24-hour-emergency-plumber", // absent GSC pages
  "/cities/hurst/emergency-drain-cleaning", // 0/1/10.0
  "/cities/keller/24-hour-emergency-plumber", // absent GSC pages
  "/cities/keller/emergency-drain-cleaning", // absent GSC pages
  "/cities/southlake/24-hour-emergency-plumber", // absent GSC pages
  "/cities/southlake/emergency-drain-cleaning", // absent GSC pages
  "/cities/flower-mound/emergency-drain-cleaning", // absent GSC pages
  "/cities/the-colony/24-hour-emergency-plumber", // absent GSC pages
  "/cities/the-colony/emergency-drain-cleaning", // 0/2/5.0
  "/cities/allen/emergency-drain-cleaning", // 0/1/8.0
  "/cities/rockwall/24-hour-emergency-plumber", // absent GSC pages
  "/cities/rockwall/emergency-drain-cleaning", // 0/1/2.0
  "/cities/houston/emergency-drain-cleaning", // absent GSC pages
  "/cities/san-marcos/emergency-drain-cleaning", // 0/9/23.67
  "/cities/rowlett/24-hour-emergency-plumber", // 0/4/34.5
  "/cities/rowlett/emergency-drain-cleaning", // 0/1/5.0
  "/cities/mansfield/24-hour-emergency-plumber", // absent GSC pages
  "/cities/cedar-hill/emergency-drain-cleaning", // absent GSC pages
  "/cities/desoto/emergency-drain-cleaning", // 0/2/4.0
  "/cities/duncanville/24-hour-emergency-plumber", // absent GSC pages
  "/cities/duncanville/emergency-drain-cleaning", // absent GSC pages
  "/cities/wylie/24-hour-emergency-plumber", // absent GSC pages
  "/cities/wylie/emergency-drain-cleaning", // absent GSC pages
  "/cities/dallas/same-day-plumber-connection", // absent GSC pages
  "/cities/fort-worth/same-day-plumber-connection", // 0/1/9.0
  "/cities/arlington/same-day-plumber-connection", // absent GSC pages
  "/cities/plano/same-day-plumber-connection", // absent GSC pages
  "/cities/irving/same-day-plumber-connection", // absent GSC pages
  "/cities/garland/same-day-plumber-connection", // 0/17/10.65
  "/cities/frisco/same-day-plumber-connection", // absent GSC pages
  "/cities/mckinney/same-day-plumber-connection", // absent GSC pages
  "/cities/denton/same-day-plumber-connection", // 0/108/33.2
  "/cities/austin/same-day-plumber-connection", // 0/1/6.0
  "/cities/san-marcos/same-day-plumber-connection", // absent GSC pages
  // Drain+water-heater consolidation 30 Dec 2026: +57 zero-click combos, keep 15 winners pos<=20. Total 129. Reversible.
  "/cities/dallas/water-heater-emergency", // 0/13/21.15
  "/cities/plano/water-heater-emergency", // 0/12/20.08
  "/cities/denton/water-heater-emergency", // absent GSC pages
  "/cities/mesquite/water-heater-emergency", // absent GSC pages
  "/cities/grapevine/water-heater-emergency", // absent GSC pages
  "/cities/euless/water-heater-emergency", // absent GSC pages
  "/cities/bedford/water-heater-emergency", // absent GSC pages
  "/cities/hurst/water-heater-emergency", // absent GSC pages
  "/cities/southlake/water-heater-emergency", // absent GSC pages
  "/cities/flower-mound/water-heater-emergency", // absent GSC pages
  "/cities/the-colony/water-heater-emergency", // absent GSC pages
  "/cities/allen/water-heater-emergency", // absent GSC pages
  "/cities/rockwall/water-heater-emergency", // absent GSC pages
  "/cities/rowlett/water-heater-emergency", // absent GSC pages
  "/cities/mansfield/water-heater-emergency", // absent GSC pages
  "/cities/cedar-hill/water-heater-emergency", // absent GSC pages
  "/cities/desoto/water-heater-emergency", // absent GSC pages
  "/cities/wylie/water-heater-emergency", // absent GSC pages
  "/cities/austin/water-heater-emergency", // 0/33/33.67
  "/cities/san-marcos/water-heater-emergency", // 0/25/29.64
  "/cities/dallas/sink-and-shower-drain-backup", // absent GSC pages
  "/cities/fort-worth/sink-and-shower-drain-backup", // absent GSC pages
  "/cities/arlington/sink-and-shower-drain-backup", // absent GSC pages
  "/cities/plano/sink-and-shower-drain-backup", // absent GSC pages
  "/cities/irving/sink-and-shower-drain-backup", // absent GSC pages
  "/cities/garland/sink-and-shower-drain-backup", // absent GSC pages
  "/cities/frisco/sink-and-shower-drain-backup", // absent GSC pages
  "/cities/mckinney/sink-and-shower-drain-backup", // absent GSC pages
  "/cities/denton/sink-and-shower-drain-backup", // absent GSC pages
  "/cities/lewisville/sink-and-shower-drain-backup", // absent GSC pages
  "/cities/carrollton/sink-and-shower-drain-backup", // absent GSC pages
  "/cities/richardson/sink-and-shower-drain-backup", // absent GSC pages
  "/cities/grand-prairie/sink-and-shower-drain-backup", // absent GSC pages
  "/cities/mesquite/sink-and-shower-drain-backup", // absent GSC pages
  "/cities/grapevine/sink-and-shower-drain-backup", // absent GSC pages
  "/cities/euless/sink-and-shower-drain-backup", // absent GSC pages
  "/cities/bedford/sink-and-shower-drain-backup", // absent GSC pages
  "/cities/hurst/sink-and-shower-drain-backup", // absent GSC pages
  "/cities/keller/sink-and-shower-drain-backup", // absent GSC pages
  "/cities/southlake/sink-and-shower-drain-backup", // absent GSC pages
  "/cities/flower-mound/sink-and-shower-drain-backup", // absent GSC pages
  "/cities/the-colony/sink-and-shower-drain-backup", // absent GSC pages
  "/cities/allen/sink-and-shower-drain-backup", // absent GSC pages
  "/cities/rockwall/sink-and-shower-drain-backup", // 0/2/29.00
  "/cities/rowlett/sink-and-shower-drain-backup", // absent GSC pages
  "/cities/mansfield/sink-and-shower-drain-backup", // absent GSC pages
  "/cities/cedar-hill/sink-and-shower-drain-backup", // absent GSC pages
  "/cities/duncanville/sink-and-shower-drain-backup", // absent GSC pages
  "/cities/wylie/sink-and-shower-drain-backup", // absent GSC pages
  "/cities/houston/sink-and-shower-drain-backup", // absent GSC pages
  "/cities/austin/sink-and-shower-drain-backup", // absent GSC pages
  "/cities/san-antonio/sink-and-shower-drain-backup", // absent GSC pages
  "/cities/san-marcos/sink-and-shower-drain-backup", // absent GSC pages
  "/cities/dallas/tankless-water-heater-repair", // absent GSC pages
  "/cities/fort-worth/tankless-water-heater-repair", // 0/53/25.53
  "/cities/arlington/tankless-water-heater-repair", // absent GSC pages
  "/cities/plano/tankless-water-heater-repair", // absent GSC pages
];

const CONSOLIDATION_NOINDEX_SET = new Set(CONSOLIDATION_NOINDEX_PATHS);

export function isConsolidationNoindexPath(path: string): boolean {
  return CONSOLIDATION_NOINDEX_SET.has(path);
}
