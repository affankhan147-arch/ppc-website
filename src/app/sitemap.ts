import type { MetadataRoute } from "next";
import { getAllInventoryPages } from "@/lib/content";
import { siteConfig } from "@/data/site";
import { joinUrl } from "@/lib/format";
import { contentPublished } from "@/data/contentDates";
import { isPrunedComboPath } from "@/data/prunedCombos";
import { isConsolidationNoindexPath } from "@/data/consolidationNoindex";

// Batch A (27 Nov 2026, PH-T-L1): <lastmod> is each page's real last
// significant content change, derived from git history -- never the build
// date. Full provenance (walks, dates, Sprint 2 overrides) is in
// ~/workspace/audit-fixes/batch-a/status.md.
//
// Precedence for a path:
//  1. The embedded maps below: per-entry last-change from version walks of
//     the driving data files (services/cities/costGuides/problems.ts, full
//     history) refined by pageEnhancements (full 100-commit history to
//     2026-08-26). Combos take the service DATA date (services.ts walk) --
//     combo pages do not render serviceEnhancements/serviceFaqEnhancements.
//     Sprint 2 prose edits are folded in as 2026-12-03 (ship date).
//  2. contentPublished (src/data/contentDates.ts, first-published dates)
//     for guides/tools/problems/blog, via max() so a later regeneration of
//     contentDates.ts still wins.
//  3. LITERAL_LAST_MODIFIED: the 15 literal/index/legal/home pages whose
//     prose lives in page.tsx files (last-commit 2026-11-25, Hallmark
//     redesign; chrome changed, prose did not -- see status.md).
//  4. No lastmod if a path matches none of the above. Never fires for the
//     current 565-page inventory (Batch A coverage check).
// PH-T-L2 (Batch B): changeFrequency/priority removed -- Google ignores both.
// PH-T-M2 (Batch B): homepage canonical is the no-slash form, so the
// sitemap loc must match it exactly.

const SERVICE_LAST_CHANGE: Record<string, string> = {
  "gutter-services": "2026-12-16",
  "gutter-installation": "2026-12-16",
  "gutter-guards": "2026-12-16",
  "gutter-repair": "2026-12-16",
  "gutter-cleaning-service": "2026-12-16",
  "24-hour-emergency-plumber": "2026-12-11",
  "burst-pipe-emergency": "2026-11-25",
  "burst-pipe-what-to-do": "2026-11-25",
  "commercial-emergency-plumbing": "2026-12-07",
  "emergency-drain-cleaning": "2026-12-03",
  "emergency-plumbing-under-200": "2026-11-25",
  "gas-leak-detection": "2026-12-03",
  "hydro-jetting": "2026-12-03",
  "main-sewer-line-clog": "2026-11-25",
  "same-day-plumber-connection": "2026-11-25",
  "sewer-backup-help": "2026-11-25",
  "sewer-line-repair": "2026-12-03",
  "sink-and-shower-drain-backup": "2026-11-25",
  "slab-leak-repair": "2026-12-03",
  "tankless-water-heater-repair": "2026-12-03",
  "toilet-backup": "2026-11-25",
  "toilet-leak-repair": "2026-12-07",
  "toilet-overflow-emergency": "2026-11-25",
  "water-heater-emergency": "2026-12-03",
  "water-heater-not-heating": "2026-11-25",
  "water-leak-repair": "2026-12-07"
};

const CITY_LAST_CHANGE: Record<string, string> = {
  "allen": "2026-07-11",
  "arlington": "2026-12-03",
  "austin": "2026-11-22",
  "bedford": "2026-12-07",
  "carrollton": "2026-11-15",
  "cedar-hill": "2026-12-07",
  "dallas": "2026-12-03",
  "denton": "2026-07-11",
  "desoto": "2026-12-07",
  "duncanville": "2026-12-07",
  "euless": "2026-12-07",
  "flower-mound": "2026-12-07",
  "fort-worth": "2026-12-07",
  "frisco": "2026-07-11",
  "garland": "2026-07-11",
  "grand-prairie": "2026-12-07",
  "grapevine": "2026-07-11",
  "houston": "2026-12-07",
  "hurst": "2026-12-07",
  "irving": "2026-07-11",
  "keller": "2026-12-07",
  "lewisville": "2026-07-11",
  "mansfield": "2026-11-22",
  "mckinney": "2026-11-22",
  "mesquite": "2026-07-11",
  "plano": "2026-12-03",
  "richardson": "2026-07-11",
  "rockwall": "2026-07-11",
  "rowlett": "2026-07-11",
  "san-antonio": "2026-12-07",
  "san-marcos": "2026-11-22",
  "southlake": "2026-12-07",
  "the-colony": "2026-07-11",
  "wylie": "2026-07-28",
};

const COMBO_LAST_CHANGE: Record<string, string> = {
  "allen/24-hour-emergency-plumber": "2026-11-21",
  "allen/burst-pipe-emergency": "2026-12-07",
  "allen/commercial-emergency-plumbing": "2026-11-25",
  "allen/emergency-drain-cleaning": "2026-11-22",
  "allen/main-sewer-line-clog": "2026-11-21",
  "allen/same-day-plumber-connection": "2026-09-25",
  "allen/sewer-backup-help": "2026-09-27",
  "allen/sink-and-shower-drain-backup": "2026-11-21",
  "allen/toilet-overflow-emergency": "2026-09-25",
  "allen/water-heater-emergency": "2026-11-21",
  "arlington/24-hour-emergency-plumber": "2026-12-03",
  "arlington/burst-pipe-emergency": "2026-11-22",
  "arlington/commercial-emergency-plumbing": "2026-11-25",
  "arlington/emergency-drain-cleaning": "2026-11-22",
  "arlington/main-sewer-line-clog": "2026-11-21",
  "arlington/same-day-plumber-connection": "2026-11-15",
  "arlington/sewer-backup-help": "2026-11-16",
  "arlington/sink-and-shower-drain-backup": "2026-11-21",
  "arlington/tankless-water-heater-repair": "2026-12-07",
  "arlington/toilet-overflow-emergency": "2026-11-15",
  "arlington/water-heater-emergency": "2026-11-21",
  "austin/24-hour-emergency-plumber": "2026-12-07",
  "austin/burst-pipe-emergency": "2026-11-22",
  "austin/commercial-emergency-plumbing": "2026-11-25",
  "austin/emergency-drain-cleaning": "2026-11-22",
  "austin/main-sewer-line-clog": "2026-11-22",
  "austin/same-day-plumber-connection": "2026-11-22",
  "austin/sewer-backup-help": "2026-11-22",
  "austin/sink-and-shower-drain-backup": "2026-11-22",
  "austin/toilet-overflow-emergency": "2026-11-22",
  "austin/water-heater-emergency": "2026-11-22",
  "bedford/24-hour-emergency-plumber": "2026-11-21",
  "bedford/burst-pipe-emergency": "2026-12-07",
  "bedford/commercial-emergency-plumbing": "2026-11-25",
  "bedford/emergency-drain-cleaning": "2026-11-22",
  "bedford/main-sewer-line-clog": "2026-11-21",
  "bedford/same-day-plumber-connection": "2026-09-25",
  "bedford/sewer-backup-help": "2026-09-27",
  "bedford/sink-and-shower-drain-backup": "2026-11-21",
  "bedford/toilet-overflow-emergency": "2026-09-25",
  "bedford/water-heater-emergency": "2026-11-21",
  "carrollton/24-hour-emergency-plumber": "2026-11-21",
  "carrollton/burst-pipe-emergency": "2026-11-22",
  "carrollton/commercial-emergency-plumbing": "2026-11-25",
  "carrollton/emergency-drain-cleaning": "2026-11-22",
  "carrollton/main-sewer-line-clog": "2026-11-21",
  "carrollton/same-day-plumber-connection": "2026-11-15",
  "carrollton/sewer-backup-help": "2026-11-15",
  "carrollton/sink-and-shower-drain-backup": "2026-11-21",
  "carrollton/toilet-overflow-emergency": "2026-11-15",
  "carrollton/water-heater-emergency": "2026-11-21",
  "cedar-hill/24-hour-emergency-plumber": "2026-11-21",
  "cedar-hill/burst-pipe-emergency": "2026-11-22",
  "cedar-hill/commercial-emergency-plumbing": "2026-11-25",
  "cedar-hill/emergency-drain-cleaning": "2026-11-22",
  "cedar-hill/main-sewer-line-clog": "2026-11-21",
  "cedar-hill/same-day-plumber-connection": "2026-09-25",
  "cedar-hill/sewer-backup-help": "2026-09-27",
  "cedar-hill/sink-and-shower-drain-backup": "2026-11-21",
  "cedar-hill/toilet-overflow-emergency": "2026-09-25",
  "cedar-hill/water-heater-emergency": "2026-11-21",
  "dallas/24-hour-emergency-plumber": "2026-12-07",
  "dallas/burst-pipe-emergency": "2026-11-22",
  "dallas/commercial-emergency-plumbing": "2026-11-25",
  "dallas/emergency-drain-cleaning": "2026-11-22",
  "dallas/main-sewer-line-clog": "2026-11-22",
  "dallas/same-day-plumber-connection": "2026-11-22",
  "dallas/sewer-backup-help": "2026-11-22",
  "dallas/sink-and-shower-drain-backup": "2026-11-22",
  "dallas/tankless-water-heater-repair": "2026-12-07",
  "dallas/toilet-overflow-emergency": "2026-11-22",
  "dallas/water-heater-emergency": "2026-11-22",
  "denton/24-hour-emergency-plumber": "2026-11-21",
  "denton/burst-pipe-emergency": "2026-11-22",
  "denton/commercial-emergency-plumbing": "2026-11-25",
  "denton/emergency-drain-cleaning": "2026-11-22",
  "denton/main-sewer-line-clog": "2026-11-21",
  "denton/same-day-plumber-connection": "2026-09-25",
  "denton/sewer-backup-help": "2026-09-27",
  "denton/sink-and-shower-drain-backup": "2026-11-21",
  "denton/toilet-overflow-emergency": "2026-09-25",
  "denton/water-heater-emergency": "2026-11-21",
  "desoto/24-hour-emergency-plumber": "2026-11-21",
  "desoto/burst-pipe-emergency": "2026-11-22",
  "desoto/commercial-emergency-plumbing": "2026-11-25",
  "desoto/emergency-drain-cleaning": "2026-11-22",
  "desoto/main-sewer-line-clog": "2026-11-21",
  "desoto/same-day-plumber-connection": "2026-09-25",
  "desoto/sewer-backup-help": "2026-09-27",
  "desoto/sink-and-shower-drain-backup": "2026-11-21",
  "desoto/toilet-overflow-emergency": "2026-09-25",
  "desoto/water-heater-emergency": "2026-11-21",
  "duncanville/24-hour-emergency-plumber": "2026-11-21",
  "duncanville/burst-pipe-emergency": "2026-11-22",
  "duncanville/commercial-emergency-plumbing": "2026-11-25",
  "duncanville/emergency-drain-cleaning": "2026-11-22",
  "duncanville/main-sewer-line-clog": "2026-11-21",
  "duncanville/same-day-plumber-connection": "2026-09-25",
  "duncanville/sewer-backup-help": "2026-09-27",
  "duncanville/sink-and-shower-drain-backup": "2026-11-21",
  "duncanville/toilet-overflow-emergency": "2026-09-25",
  "duncanville/water-heater-emergency": "2026-11-21",
  "euless/24-hour-emergency-plumber": "2026-11-21",
  "euless/burst-pipe-emergency": "2026-12-07",
  "euless/commercial-emergency-plumbing": "2026-11-25",
  "euless/emergency-drain-cleaning": "2026-11-22",
  "euless/main-sewer-line-clog": "2026-11-21",
  "euless/same-day-plumber-connection": "2026-09-25",
  "euless/sewer-backup-help": "2026-09-27",
  "euless/sink-and-shower-drain-backup": "2026-11-21",
  "euless/toilet-overflow-emergency": "2026-09-25",
  "euless/water-heater-emergency": "2026-11-21",
  "flower-mound/24-hour-emergency-plumber": "2026-11-21",
  "flower-mound/burst-pipe-emergency": "2026-11-22",
  "flower-mound/commercial-emergency-plumbing": "2026-11-25",
  "flower-mound/emergency-drain-cleaning": "2026-11-22",
  "flower-mound/main-sewer-line-clog": "2026-11-21",
  "flower-mound/same-day-plumber-connection": "2026-09-25",
  "flower-mound/sewer-backup-help": "2026-09-27",
  "flower-mound/sink-and-shower-drain-backup": "2026-11-21",
  "flower-mound/toilet-overflow-emergency": "2026-09-25",
  "flower-mound/water-heater-emergency": "2026-11-21",
  "fort-worth/24-hour-emergency-plumber": "2026-11-22",
  "fort-worth/burst-pipe-emergency": "2026-11-22",
  "fort-worth/commercial-emergency-plumbing": "2026-11-25",
  "fort-worth/emergency-drain-cleaning": "2026-11-22",
  "fort-worth/main-sewer-line-clog": "2026-11-22",
  "fort-worth/same-day-plumber-connection": "2026-11-22",
  "fort-worth/sewer-backup-help": "2026-11-22",
  "fort-worth/sink-and-shower-drain-backup": "2026-11-22",
  "fort-worth/tankless-water-heater-repair": "2026-12-07",
  "fort-worth/toilet-overflow-emergency": "2026-11-22",
  "fort-worth/water-heater-emergency": "2026-11-22",
  "frisco/24-hour-emergency-plumber": "2026-11-21",
  "frisco/burst-pipe-emergency": "2026-11-22",
  "frisco/commercial-emergency-plumbing": "2026-11-25",
  "frisco/emergency-drain-cleaning": "2026-11-22",
  "frisco/main-sewer-line-clog": "2026-11-21",
  "frisco/same-day-plumber-connection": "2026-09-25",
  "frisco/sewer-backup-help": "2026-09-27",
  "frisco/sink-and-shower-drain-backup": "2026-11-21",
  "frisco/toilet-overflow-emergency": "2026-09-25",
  "frisco/water-heater-emergency": "2026-11-21",
  "garland/24-hour-emergency-plumber": "2026-11-21",
  "garland/burst-pipe-emergency": "2026-11-22",
  "garland/commercial-emergency-plumbing": "2026-11-25",
  "garland/emergency-drain-cleaning": "2026-11-22",
  "garland/main-sewer-line-clog": "2026-11-21",
  "garland/same-day-plumber-connection": "2026-09-25",
  "garland/sewer-backup-help": "2026-09-27",
  "garland/sink-and-shower-drain-backup": "2026-11-21",
  "garland/toilet-overflow-emergency": "2026-09-25",
  "garland/water-heater-emergency": "2026-11-21",
  "grand-prairie/24-hour-emergency-plumber": "2026-11-21",
  "grand-prairie/burst-pipe-emergency": "2026-11-22",
  "grand-prairie/commercial-emergency-plumbing": "2026-11-25",
  "grand-prairie/emergency-drain-cleaning": "2026-11-22",
  "grand-prairie/main-sewer-line-clog": "2026-11-21",
  "grand-prairie/same-day-plumber-connection": "2026-09-25",
  "grand-prairie/sewer-backup-help": "2026-09-27",
  "grand-prairie/sink-and-shower-drain-backup": "2026-11-21",
  "grand-prairie/toilet-overflow-emergency": "2026-09-25",
  "grand-prairie/water-heater-emergency": "2026-11-21",
  "grapevine/24-hour-emergency-plumber": "2026-11-21",
  "grapevine/burst-pipe-emergency": "2026-11-22",
  "grapevine/commercial-emergency-plumbing": "2026-11-25",
  "grapevine/emergency-drain-cleaning": "2026-11-22",
  "grapevine/main-sewer-line-clog": "2026-11-21",
  "grapevine/same-day-plumber-connection": "2026-09-25",
  "grapevine/sewer-backup-help": "2026-09-27",
  "grapevine/sink-and-shower-drain-backup": "2026-11-21",
  "grapevine/toilet-overflow-emergency": "2026-09-25",
  "grapevine/water-heater-emergency": "2026-11-21",
  "houston/24-hour-emergency-plumber": "2026-11-22",
  "houston/burst-pipe-emergency": "2026-11-22",
  "houston/commercial-emergency-plumbing": "2026-11-25",
  "houston/emergency-drain-cleaning": "2026-11-22",
  "houston/main-sewer-line-clog": "2026-11-22",
  "houston/same-day-plumber-connection": "2026-11-22",
  "houston/sewer-backup-help": "2026-11-22",
  "houston/sink-and-shower-drain-backup": "2026-11-22",
  "houston/toilet-overflow-emergency": "2026-11-22",
  "houston/water-heater-emergency": "2026-11-22",
  "hurst/24-hour-emergency-plumber": "2026-11-21",
  "hurst/burst-pipe-emergency": "2026-12-07",
  "hurst/commercial-emergency-plumbing": "2026-11-25",
  "hurst/emergency-drain-cleaning": "2026-11-22",
  "hurst/main-sewer-line-clog": "2026-11-21",
  "hurst/same-day-plumber-connection": "2026-09-25",
  "hurst/sewer-backup-help": "2026-09-27",
  "hurst/sink-and-shower-drain-backup": "2026-11-21",
  "hurst/toilet-overflow-emergency": "2026-09-25",
  "hurst/water-heater-emergency": "2026-11-21",
  "irving/24-hour-emergency-plumber": "2026-11-21",
  "irving/burst-pipe-emergency": "2026-11-22",
  "irving/commercial-emergency-plumbing": "2026-11-25",
  "irving/emergency-drain-cleaning": "2026-11-22",
  "irving/main-sewer-line-clog": "2026-11-21",
  "irving/same-day-plumber-connection": "2026-09-25",
  "irving/sewer-backup-help": "2026-11-16",
  "irving/sink-and-shower-drain-backup": "2026-11-21",
  "irving/toilet-overflow-emergency": "2026-09-25",
  "irving/water-heater-emergency": "2026-11-21",
  "keller/24-hour-emergency-plumber": "2026-11-21",
  "keller/burst-pipe-emergency": "2026-11-22",
  "keller/commercial-emergency-plumbing": "2026-11-25",
  "keller/emergency-drain-cleaning": "2026-11-22",
  "keller/main-sewer-line-clog": "2026-11-21",
  "keller/same-day-plumber-connection": "2026-09-25",
  "keller/sewer-backup-help": "2026-09-27",
  "keller/sink-and-shower-drain-backup": "2026-11-21",
  "keller/toilet-overflow-emergency": "2026-09-25",
  "keller/water-heater-emergency": "2026-11-21",
  "lewisville/24-hour-emergency-plumber": "2026-11-21",
  "lewisville/burst-pipe-emergency": "2026-11-22",
  "lewisville/commercial-emergency-plumbing": "2026-11-25",
  "lewisville/emergency-drain-cleaning": "2026-11-22",
  "lewisville/main-sewer-line-clog": "2026-11-21",
  "lewisville/same-day-plumber-connection": "2026-09-25",
  "lewisville/sewer-backup-help": "2026-09-27",
  "lewisville/sink-and-shower-drain-backup": "2026-11-21",
  "lewisville/toilet-overflow-emergency": "2026-09-25",
  "lewisville/water-heater-emergency": "2026-11-21",
  "mansfield/24-hour-emergency-plumber": "2026-11-22",
  "mansfield/burst-pipe-emergency": "2026-12-07",
  "mansfield/commercial-emergency-plumbing": "2026-11-25",
  "mansfield/emergency-drain-cleaning": "2026-11-22",
  "mansfield/main-sewer-line-clog": "2026-11-22",
  "mansfield/same-day-plumber-connection": "2026-11-22",
  "mansfield/sewer-backup-help": "2026-11-22",
  "mansfield/sink-and-shower-drain-backup": "2026-11-22",
  "mansfield/toilet-overflow-emergency": "2026-11-22",
  "mansfield/water-heater-emergency": "2026-11-22",
  "mckinney/24-hour-emergency-plumber": "2026-11-22",
  "mckinney/burst-pipe-emergency": "2026-11-22",
  "mckinney/commercial-emergency-plumbing": "2026-11-25",
  "mckinney/emergency-drain-cleaning": "2026-11-22",
  "mckinney/main-sewer-line-clog": "2026-11-22",
  "mckinney/same-day-plumber-connection": "2026-11-22",
  "mckinney/sewer-backup-help": "2026-11-22",
  "mckinney/sink-and-shower-drain-backup": "2026-11-22",
  "mckinney/toilet-overflow-emergency": "2026-11-22",
  "mckinney/water-heater-emergency": "2026-11-22",
  "mesquite/24-hour-emergency-plumber": "2026-11-21",
  "mesquite/burst-pipe-emergency": "2026-11-22",
  "mesquite/commercial-emergency-plumbing": "2026-11-25",
  "mesquite/emergency-drain-cleaning": "2026-11-22",
  "mesquite/main-sewer-line-clog": "2026-11-21",
  "mesquite/same-day-plumber-connection": "2026-09-25",
  "mesquite/sewer-backup-help": "2026-09-27",
  "mesquite/sink-and-shower-drain-backup": "2026-11-21",
  "mesquite/toilet-overflow-emergency": "2026-09-25",
  "mesquite/water-heater-emergency": "2026-11-21",
  "plano/24-hour-emergency-plumber": "2026-11-22",
  "plano/burst-pipe-emergency": "2026-11-22",
  "plano/commercial-emergency-plumbing": "2026-11-25",
  "plano/emergency-drain-cleaning": "2026-11-22",
  "plano/main-sewer-line-clog": "2026-11-22",
  "plano/same-day-plumber-connection": "2026-11-22",
  "plano/sewer-backup-help": "2026-11-22",
  "plano/sink-and-shower-drain-backup": "2026-11-22",
  "plano/tankless-water-heater-repair": "2026-12-07",
  "plano/toilet-overflow-emergency": "2026-11-22",
  "plano/water-heater-emergency": "2026-11-22",
  "richardson/24-hour-emergency-plumber": "2026-11-21",
  "richardson/burst-pipe-emergency": "2026-11-22",
  "richardson/commercial-emergency-plumbing": "2026-11-25",
  "richardson/emergency-drain-cleaning": "2026-11-22",
  "richardson/main-sewer-line-clog": "2026-11-21",
  "richardson/same-day-plumber-connection": "2026-09-25",
  "richardson/sewer-backup-help": "2026-09-27",
  "richardson/sink-and-shower-drain-backup": "2026-11-21",
  "richardson/toilet-overflow-emergency": "2026-09-25",
  "richardson/water-heater-emergency": "2026-11-21",
  "rockwall/24-hour-emergency-plumber": "2026-11-21",
  "rockwall/burst-pipe-emergency": "2026-11-22",
  "rockwall/commercial-emergency-plumbing": "2026-11-25",
  "rockwall/emergency-drain-cleaning": "2026-11-22",
  "rockwall/main-sewer-line-clog": "2026-11-21",
  "rockwall/same-day-plumber-connection": "2026-09-25",
  "rockwall/sewer-backup-help": "2026-09-27",
  "rockwall/sink-and-shower-drain-backup": "2026-11-21",
  "rockwall/toilet-overflow-emergency": "2026-09-25",
  "rockwall/water-heater-emergency": "2026-11-21",
  "rowlett/24-hour-emergency-plumber": "2026-11-21",
  "rowlett/burst-pipe-emergency": "2026-11-22",
  "rowlett/commercial-emergency-plumbing": "2026-11-25",
  "rowlett/emergency-drain-cleaning": "2026-11-22",
  "rowlett/main-sewer-line-clog": "2026-11-21",
  "rowlett/same-day-plumber-connection": "2026-09-25",
  "rowlett/sewer-backup-help": "2026-09-27",
  "rowlett/sink-and-shower-drain-backup": "2026-11-21",
  "rowlett/toilet-overflow-emergency": "2026-09-25",
  "rowlett/water-heater-emergency": "2026-11-21",
  "san-antonio/24-hour-emergency-plumber": "2026-11-22",
  "san-antonio/burst-pipe-emergency": "2026-11-22",
  "san-antonio/commercial-emergency-plumbing": "2026-11-25",
  "san-antonio/emergency-drain-cleaning": "2026-11-22",
  "san-antonio/main-sewer-line-clog": "2026-11-22",
  "san-antonio/same-day-plumber-connection": "2026-11-22",
  "san-antonio/sewer-backup-help": "2026-11-22",
  "san-antonio/sink-and-shower-drain-backup": "2026-11-22",
  "san-antonio/toilet-overflow-emergency": "2026-11-22",
  "san-antonio/water-heater-emergency": "2026-11-22",
  "san-marcos/24-hour-emergency-plumber": "2026-11-22",
  "san-marcos/burst-pipe-emergency": "2026-11-22",
  "san-marcos/commercial-emergency-plumbing": "2026-11-25",
  "san-marcos/emergency-drain-cleaning": "2026-11-22",
  "san-marcos/main-sewer-line-clog": "2026-11-22",
  "san-marcos/same-day-plumber-connection": "2026-11-22",
  "san-marcos/sewer-backup-help": "2026-11-22",
  "san-marcos/sink-and-shower-drain-backup": "2026-11-22",
  "san-marcos/toilet-overflow-emergency": "2026-11-22",
  "san-marcos/water-heater-emergency": "2026-11-22",
  "southlake/24-hour-emergency-plumber": "2026-11-21",
  "southlake/burst-pipe-emergency": "2026-11-22",
  "southlake/commercial-emergency-plumbing": "2026-11-25",
  "southlake/emergency-drain-cleaning": "2026-11-22",
  "southlake/main-sewer-line-clog": "2026-11-21",
  "southlake/same-day-plumber-connection": "2026-09-25",
  "southlake/sewer-backup-help": "2026-09-27",
  "southlake/sink-and-shower-drain-backup": "2026-11-21",
  "southlake/toilet-overflow-emergency": "2026-09-25",
  "southlake/water-heater-emergency": "2026-11-21",
  "the-colony/24-hour-emergency-plumber": "2026-11-21",
  "the-colony/burst-pipe-emergency": "2026-11-22",
  "the-colony/commercial-emergency-plumbing": "2026-11-25",
  "the-colony/emergency-drain-cleaning": "2026-11-22",
  "the-colony/main-sewer-line-clog": "2026-11-21",
  "the-colony/same-day-plumber-connection": "2026-09-25",
  "the-colony/sewer-backup-help": "2026-09-27",
  "the-colony/sink-and-shower-drain-backup": "2026-11-21",
  "the-colony/toilet-overflow-emergency": "2026-09-25",
  "the-colony/water-heater-emergency": "2026-11-21",
  "wylie/24-hour-emergency-plumber": "2026-11-21",
  "wylie/burst-pipe-emergency": "2026-12-07",
  "wylie/commercial-emergency-plumbing": "2026-11-25",
  "wylie/emergency-drain-cleaning": "2026-11-22",
  "wylie/main-sewer-line-clog": "2026-11-21",
  "wylie/same-day-plumber-connection": "2026-09-25",
  "wylie/sewer-backup-help": "2026-09-27",
  "wylie/sink-and-shower-drain-backup": "2026-11-21",
  "wylie/toilet-overflow-emergency": "2026-09-25",
  "wylie/water-heater-emergency": "2026-11-21",
};

const COST_GUIDE_LAST_CHANGE: Record<string, string> = {
  "burst-pipe-emergency-cost-guide": "2026-11-14",
  "drain-cleaning-cost-dfw": "2026-09-27",
  "emergency-leak-repair-cost-dfw": "2026-11-13",
  "sewer-line-clog-cost-guide": "2026-08-26",
  // Batch #4 (2026-12-07, B-PH-4): new trenchless sewer line repair cost guide.
  "sewer-line-repair-trenchless-cost": "2026-12-07",
  "tankless-water-heater-installation-cost": "2026-08-22",
  "water-heater-emergency-cost-guide": "2026-09-27",
};

const PROBLEM_LAST_CHANGE: Record<string, string> = {
  "bathtub-drain-backing-up": "2026-08-26",
  "burst-pipe-first-steps": "2026-08-26",
  "ceiling-leak-from-plumbing": "2026-08-26",
  "floor-drain-backing-up": "2026-08-26",
  "gurgling-toilet-and-slow-drains": "2026-08-26",
  "kitchen-sink-backing-up": "2026-08-26",
  "main-sewer-line-signs": "2026-11-13",
  "no-hot-water-emergency": "2026-08-26",
  "outdoor-cleanout-overflowing": "2026-08-26",
  "sewer-smell-in-bathroom": "2026-08-26",
  "toilet-overflowing-will-not-stop": "2026-10-08",
  "washing-machine-drain-backing-up": "2026-08-26",
  "water-backing-up-in-shower-and-toilet": "2026-11-12",
  "water-heater-leaking-emergency": "2026-08-26",
  "water-shutoff-valve-will-not-close": "2026-11-12",
};

const BLOG_LAST_CHANGE: Record<string, string> = {
  "24-hour-plumber-in-plano-when-the-problem-cannot-wait": "2026-08-26",
  "7-plumbing-problems-you-should-never-ignore": "2026-07-16",
  "austin-water-leak-bill-adjustment-after-repair": "2026-11-17",
  "bathroom-plumber-dallas-fort-worth": "2026-11-21",
  "bathtub-backing-up-when-toilet-flushes-what-causes-it": "2026-11-21",
  "best-questions-to-ask-before-you-book-an-emergency-plumber": "2026-11-21",
  "burst-pipe-in-dallas-what-to-shut-off-first": "2026-08-26",
  "can-homeowners-legally-do-their-own-plumbing-in-texas": "2026-11-17",
  "carrollton-water-leak-adjustment-after-plumbing-repair": "2026-11-17",
  "cast-iron-drain-pipe-replacement-dallas-fort-worth": "2026-11-21",
  "clogged-plumbing-vent-dallas-fort-worth": "2026-11-22",
  "commercial-drain-backup-what-business-owners-should-do": "2026-08-26",
  "dallas-hard-water-and-drain-problems-homeowners-should-know": "2026-09-11",
  "dallas-storms-and-sewer-backups-what-to-check": "2026-11-12",
  "dfw-backflow-preventer-testing-requirements-by-city": "2026-10-02",
  "dfw-lead-service-line-inventory-by-city": "2026-10-11",
  "dfw-plumbing-permit-requirements-and-fees-by-city": "2026-10-15",
  "dfw-water-conservation-rebate-programs-by-city": "2026-11-21",
  "dfw-water-hardness-by-city-what-it-does-to-your-water-heater": "2026-10-10",
  "dfw-water-sewer-rate-increases-by-city-2026": "2026-11-12",
  "does-homeowners-insurance-cover-a-plumbing-leak-in-texas": "2026-11-17",
  "drain-backup-in-a-restaurant-what-owners-should-do-first": "2026-08-26",
  "drain-cleaning-cost-guide-for-dallas-homeowners": "2026-08-26",
  "drain-smell-in-bathroom-sewer-gas-or-simple-clog": "2026-11-21",
  "emergency-drain-cleaning-cost-in-dallas-price-factors": "2026-11-21",
  "emergency-drain-cleaning-in-fort-worth-fast-homeowner-guide": "2026-11-15",
  "emergency-drain-cleaning-in-frisco-what-to-expect": "2026-08-26",
  "emergency-leak-approval-checklist-for-homeowners": "2026-11-14",
  "emergency-plumber-in-plano-when-to-call-now": "2026-10-08",
  "emergency-plumber-irving-tx-what-to-know": "2026-10-08",
  "emergency-plumber-near-me-open-now-before-help-arrives": "2026-11-14",
  "emergency-plumber-vs-regular-plumber-what-is-the-difference": "2026-11-14",
  "emergency-plumbing-in-arlington-tx-night-and-weekend-issues": "2026-10-08",
  "emergency-plumbing-mckinney-tx-what-homeowners-should-know": "2026-08-26",
  "emergency-sewer-help-in-garland-signs-and-next-steps": "2026-11-14",
  "frozen-pipes-dallas-fort-worth-prevention-before-the-next-freeze": "2026-11-12",
  "garbage-disposal-humming-not-turning-what-it-means": "2026-10-14",
  "garbage-disposal-jammed-reset-button-dallas-fort-worth": "2026-11-21",
  "gas-line-plumber-dallas-fort-worth": "2026-11-21",
  "high-water-pressure-in-dallas-home-hidden-pipe-damage-risk": "2026-11-12",
  "home-warranty-plumbing-coverage-texas": "2026-11-21",
  "how-home-plumbing-system-works-dallas-fort-worth": "2026-11-25",
  "how-long-should-emergency-drain-cleaning-take": "2026-08-26",
  "how-to-check-your-water-meter-for-a-hidden-leak-dallas": "2026-11-17",
  "how-to-flush-water-heater-dallas-fort-worth-sediment": "2026-11-21",
  "how-to-thaw-frozen-pipes-safely-dallas-fort-worth": "2026-11-21",
  "how-to-verify-a-texas-plumbers-license": "2026-11-15",
  "hvac-or-plumbing-which-pro-to-call-dallas-fort-worth": "2026-11-21",
  "hydro-jetting-vs-drain-snaking-dfw": "2026-11-21",
  "is-a-clogged-drain-actually-a-sewer-line-problem": "2026-11-12",
  "kitchen-plumbing-services-dallas-fort-worth": "2026-11-21",
  "kitchen-sink-backing-up-in-dallas-signs-you-need-drain-help": "2026-08-26",
  "leaking-water-heater-repair-or-replace-dfw": "2026-08-26",
  "main-sewer-line-clogged-in-dallas-warning-signs": "2026-11-14",
  "no-usable-toilet-in-the-house-what-dfw-homeowners-should-do": "2026-08-26",
  "outdoor-faucet-hose-bib-leaking-after-freeze-dallas": "2026-08-26",
  "pex-vs-copper-repipe-dallas-fort-worth": "2026-11-21",
  "plumber-for-water-hammer-dallas-fort-worth": "2026-11-21",
  "plumber-or-water-restoration-company-first": "2026-10-08",
  "plumbing-fixture-installation-dallas-fort-worth": "2026-11-21",
  "plumbing-prices-dallas-fort-worth": "2026-11-21",
  "property-manager-plumbing-emergency-triage-sheet": "2026-11-15",
  "roto-rooter-vs-local-emergency-plumber-in-dallas": "2026-10-08",
  "rough-in-plumbing-cost-per-fixture-dallas-fort-worth": "2026-11-25",
  "same-day-drain-cleaning-in-dallas-what-to-expect": "2026-08-26",
  "san-antonio-plumbing-permit-homeowner-or-plumber": "2026-11-15",
  "saws-water-leak-who-fixes-it-san-antonio": "2026-11-15",
  "sewer-backup-in-fort-worth-what-it-means-and-who-to-call": "2026-11-15",
  "sewer-camera-inspection-cost-dallas-fort-worth-what-it-finds": "2026-11-21",
  "sewer-line-bellied-sagging-signs-repair-dallas-fort-worth": "2026-11-21",
  "shower-repair-dallas-fort-worth": "2026-11-21",
  "shower-water-suddenly-scalding-or-freezing-what-it-means": "2026-11-21",
  "signs-your-main-drain-needs-same-day-service": "2026-08-26",
  "slab-leak-warning-signs-dallas-fort-worth-homeowners": "2026-11-12",
  "sudden-low-water-pressure-in-dallas-home-what-it-means": "2026-11-13",
  "tankless-water-heater-flush-descale-dallas-hard-water": "2026-11-21",
  "tankless-water-heater-freeze-power-outage-dfw": "2026-11-12",
  "tankless-water-heater-not-producing-hot-water-troubleshooting": "2026-11-21",
  "toilet-leaking-at-base-wax-ring-failure-signs-dallas": "2026-11-21",
  "toilet-overflowing-at-night-in-dallas-fast-steps": "2026-10-08",
  "toilet-running-constantly-dallas-wont-stop-running": "2026-12-07",
  "toilet-shower-and-sink-backing-up-together-what-it-means": "2026-11-21",
  "water-heater-anode-rod-signs-it-needs-replacing-dallas": "2026-09-11",
  "water-heater-expansion-tank-failure-signs-dallas": "2026-08-26",
  "water-heater-flue-carbon-monoxide-warning-signs-dallas": "2026-11-21",
  "water-heater-leaking-from-the-bottom-dallas-causes-and-fixes": "2026-09-11",
  "water-heater-leaking-in-dallas-emergency-signs-to-watch": "2026-08-26",
  "water-heater-making-popping-noise-dallas": "2026-07-16",
  "water-heater-pilot-light-wont-stay-lit-dallas": "2026-08-26",
  "water-leak-between-meter-and-house-dallas-who-fixes-it": "2026-11-17",
  "water-leaking-under-kitchen-sink-first-checks-dallas": "2026-11-21",
  "water-shutoff-valve-will-not-close-during-a-leak": "2026-11-17",
  "water-stain-ceiling-below-bathroom-dallas": "2026-07-16",
  "what-counts-as-a-plumbing-emergency": "2026-11-14",
  "what-size-tankless-water-heater-do-i-need-dallas": "2026-11-21",
  "who-is-responsible-for-sewer-line-fort-worth": "2026-11-14",
};

const TOOL_LAST_CHANGE: Record<string, string> = {
  "repipe-cost-calculator": "2026-12-03",
  "sewer-line-repair-cost-calculator": "2026-12-07",
  "slab-leak-repair-cost-calculator": "2026-12-03",
  "toilet-installation-cost-calculator": "2026-12-03",
  "water-pressure-regulator-cost-calculator": "2026-11-25",
};

const LITERAL_LAST_MODIFIED: Record<string, string> = {
  "/": "2026-12-17",
  "/about": "2026-12-02",
  "/blog": "2026-11-25",
  "/cities": "2026-12-17",
  "/contact": "2026-12-02",
  "/cost-guides": "2026-12-15",
  "/disclosure": "2026-11-25",
  "/faq": "2026-12-02",
  "/partner-with-us": "2026-11-25",
  "/partners": "2026-12-17",
  "/privacy": "2026-12-05",
  "/problems": "2026-11-25",
  "/services": "2026-12-16",
  "/terms": "2026-12-02",
  "/tools": "2026-12-07",
  "/guides": "2026-12-18",
};

// 18-26 Dec 2026 upgrades (PH-4): real last-change dates, checked first.
const RECENT_LAST_CHANGE: Record<string, string> = {
  "/services": "2026-12-25",
  "/cities/fort-worth": "2026-12-25",
  "/services/24-hour-emergency-plumber": "2026-12-25",
  "/blog/drain-backup-in-a-restaurant-what-owners-should-do-first": "2026-12-25",
  "/services/sink-and-shower-drain-backup": "2026-12-25",
  "/blog/shower-water-suddenly-scalding-or-freezing-what-it-means": "2026-12-25",
  "/guides/dfw-water-shutoff-freeze-checklist": "2026-12-26",
  "/guides/dfw-polybutylene-pipe-replacement": "2026-12-25",
  "/guides/dfw-emergency-plumbing-costs": "2026-12-25",
  "/guides/how-to-verify-a-texas-plumber-license": "2026-12-26",
  "/blog/slab-leak-detection-dallas-fort-worth": "2026-12-26",
  "/guides": "2026-12-26",
};

function lastModifiedFor(path: string): { lastModified?: string } {
  const recent = RECENT_LAST_CHANGE[path];
  if (recent) return { lastModified: recent };
  if (path.startsWith("/services/")) {
    const d = SERVICE_LAST_CHANGE[path.slice("/services/".length)];
    return d ? { lastModified: d } : {};
  }
  if (path.startsWith("/cities/")) {
    const rest = path.slice("/cities/".length);
    if (rest.includes("/")) {
      const d = COMBO_LAST_CHANGE[rest];
      return d ? { lastModified: d } : {};
    }
    const d = CITY_LAST_CHANGE[rest];
    return d ? { lastModified: d } : {};
  }
  if (path.startsWith("/cost-guides/")) {
    const d = COST_GUIDE_LAST_CHANGE[path.slice("/cost-guides/".length)];
    return d ? { lastModified: d } : {};
  }
  if (path.startsWith("/problems/")) {
    const d = PROBLEM_LAST_CHANGE[path.slice("/problems/".length)];
    const best = [contentPublished[path], d].filter((x): x is string => Boolean(x)).sort().pop();
    return best ? { lastModified: best } : {};
  }
  if (path.startsWith("/blog/")) {
    const d = BLOG_LAST_CHANGE[path.slice("/blog/".length)];
    const best = [contentPublished[path], d].filter((x): x is string => Boolean(x)).sort().pop();
    return best ? { lastModified: best } : {};
  }
  if (path.startsWith("/tools/")) {
    const d = TOOL_LAST_CHANGE[path.slice("/tools/".length)];
    const best = [contentPublished[path], d].filter((x): x is string => Boolean(x)).sort().pop();
    return best ? { lastModified: best } : {};
  }
  if (path.startsWith("/guides/")) {
    const d = contentPublished[path];
    return d ? { lastModified: d } : {};
  }
  const lit = LITERAL_LAST_MODIFIED[path];
  return lit ? { lastModified: lit } : {};
}

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = getAllInventoryPages();
  // 21 Dec 2026 technical batch: the /guides hub returns 200 and its 12
  // guide children are in the inventory, but the hub itself was missing
  // from the sitemap. Add it explicitly (lastmod = last commit of
  // src/app/guides/page.tsx, 2026-12-18).
  if (!pages.some((page) => page.path === "/guides")) {
    pages.push({ path: "/guides" } as (typeof pages)[number]);
  }
  // Licence guide (2026-12-26, PH-2): live owner page missing from
  // inventory; add explicitly. Blog version 308s to it and is filtered
  // out below so only the guide is listed.
  if (!pages.some((page) => page.path === "/guides/how-to-verify-a-texas-plumber-license")) {
    pages.push({ path: "/guides/how-to-verify-a-texas-plumber-license" } as (typeof pages)[number]);
  }
  return pages
    // Prune decision 11 Dec 2026 (tracker #60): the 46 noindexed
    // small-city commercial/same-day combos leave the sitemap.
    // See src/data/prunedCombos.ts.
    .filter((page) => !isPrunedComboPath(page.path))
    // Consolidation test 23 Dec 2026 (staged, reversible): the 5
    // noindex,follow city subpages leave the sitemap; their city hubs
    // and the generic service owners stay. See
    // src/data/consolidationNoindex.ts. Remove this filter line (and
    // the import) to roll back the sitemap half of the test.
    .filter((page) => !isConsolidationNoindexPath(page.path))
    .filter((page) => page.path !== "/blog/how-to-verify-a-texas-plumbers-license")
    .map((page) => ({
      // PH-T-M2: the homepage canonical is the no-slash form
      // (https://plumbinghands.com), so the sitemap loc must match it exactly.
      url: page.path === "/" ? siteConfig.baseUrl : joinUrl(siteConfig.baseUrl, page.path),
      ...lastModifiedFor(page.path)
      // PH-T-L2: changeFrequency and priority removed — Google ignores both.
    }));
}
