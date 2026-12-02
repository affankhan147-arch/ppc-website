import type { EnhancementLink } from "./pageEnhancements";

// Blog -> city-combo links (Batch C-ML, M-14, 2026-12-02). Per-slug extraLinks
// patches for the data-led blog posts and the 10 new articles (PR #35/#36/#37),
// each pointing at the matching /cities/ combo pages (Dallas / Fort Worth /
// Plano -- the three biggest DFW cities). Blog posts linked to 0 /cities/
// pages on the live site (cluster.md F-CL-C); this is the blog -> combo
// direction. Service -> combo links are Sprint 2's internalLinks.ts work.
// FIT NOTES: two topics have no matching combo in the 10x34 grid, so they link
// to the closest intake combo instead -- slab-leak-detection and
// gas-leak-detection link to the 24-hour-emergency-plumber combos (a slab leak
// or a suspected gas leak is an emergency call), and lead-service-line /
// water-sewer-rate posts link to the same intake (a bill spike that turns out
// to be a hidden leak). Backflow testing links to same-day-plumber-connection
// (scheduled compliance work, not an emergency); permits link to
// water-heater-emergency combos (a water heater replacement needs a permit
// almost everywhere in DFW). Creating slab-leak / gas-leak combos is a
// content-matrix decision (cluster.md F-CL-D), not done here.
// WIRING (post-Sprint-2, do NOT apply before the 3-4 Dec push): in
// src/data/pageEnhancements.ts, after the blogEnhancements definition, merge
// these in -- PREPENDED so they survive the 8-link cap in <InternalLinks />
// (it renders [...extra, ...internalLinkGroups].slice(0, 8); appended links
// would be cut behind the existing 5-6 extraLinks plus the related service
// and related posts):
//   import { blogComboLinksBatchCML } from "./blogEnhancementsBatchCML";
//   for (const [slug, patch] of Object.entries(blogComboLinksBatchCML)) {
//     const existing = blogEnhancements[slug];
//     if (!existing) continue;
//     const seen = new Set((existing.extraLinks ?? []).map((l) => l.href));
//     existing.extraLinks = [
//       ...patch.extraLinks.filter((l) => !seen.has(l.href)),
//       ...(existing.extraLinks ?? [])
//     ];
//   }
// This file is staged now; it changes nothing until wired. The blog template
// renders enhancement.extraLinks through <InternalLinks extra={...} />, so the
// combo links appear in the "Related emergency plumbing resources" block.

export const blogComboLinksBatchCML: Record<string, { extraLinks: EnhancementLink[] }> = {
  // Data-led posts (audit content.md §7: hardness, permits, rates, lead lines, backflow).
  // Hardness already carries 3 combo links from Batch C (blogEnhancementsBatchC.ts).
  "dfw-lead-service-line-inventory-by-city": {
    extraLinks: [
      { label: "24-hour emergency plumber in Dallas", href: "/cities/dallas/24-hour-emergency-plumber" },
      { label: "24-hour emergency plumber in Fort Worth", href: "/cities/fort-worth/24-hour-emergency-plumber" },
      { label: "24-hour emergency plumber in Plano", href: "/cities/plano/24-hour-emergency-plumber" }
    ]
  },
  "dfw-water-sewer-rate-increases-by-city-2026": {
    extraLinks: [
      { label: "24-hour emergency plumber in Dallas", href: "/cities/dallas/24-hour-emergency-plumber" },
      { label: "24-hour emergency plumber in Fort Worth", href: "/cities/fort-worth/24-hour-emergency-plumber" },
      { label: "24-hour emergency plumber in Plano", href: "/cities/plano/24-hour-emergency-plumber" }
    ]
  },
  "dfw-backflow-preventer-testing-requirements-by-city": {
    extraLinks: [
      { label: "Same-day plumber in Dallas", href: "/cities/dallas/same-day-plumber-connection" },
      { label: "Same-day plumber in Fort Worth", href: "/cities/fort-worth/same-day-plumber-connection" },
      { label: "Same-day plumber in Plano", href: "/cities/plano/same-day-plumber-connection" }
    ]
  },
  "dfw-plumbing-permit-requirements-and-fees-by-city": {
    extraLinks: [
      { label: "Water heater emergency in Dallas", href: "/cities/dallas/water-heater-emergency" },
      { label: "Water heater emergency in Fort Worth", href: "/cities/fort-worth/water-heater-emergency" },
      { label: "Water heater emergency in Plano", href: "/cities/plano/water-heater-emergency" }
    ]
  },

  // The 10 new articles (PR #35/#36/#37).
  "sewer-line-repair-dallas-fort-worth": {
    extraLinks: [
      { label: "Main sewer line clog help in Dallas", href: "/cities/dallas/main-sewer-line-clog" },
      { label: "Main sewer line clog help in Fort Worth", href: "/cities/fort-worth/main-sewer-line-clog" },
      { label: "Main sewer line clog help in Plano", href: "/cities/plano/main-sewer-line-clog" }
    ]
  },
  "sewer-line-repair-quote-dallas-fort-worth": {
    extraLinks: [
      { label: "Main sewer line clog help in Dallas", href: "/cities/dallas/main-sewer-line-clog" },
      { label: "Main sewer line clog help in Fort Worth", href: "/cities/fort-worth/main-sewer-line-clog" },
      { label: "Main sewer line clog help in Plano", href: "/cities/plano/main-sewer-line-clog" }
    ]
  },
  "plumber-for-toilet-leak-dallas-fort-worth": {
    extraLinks: [
      { label: "Toilet overflow emergency help in Dallas", href: "/cities/dallas/toilet-overflow-emergency" },
      { label: "Toilet overflow emergency help in Fort Worth", href: "/cities/fort-worth/toilet-overflow-emergency" },
      { label: "Toilet overflow emergency help in Plano", href: "/cities/plano/toilet-overflow-emergency" }
    ]
  },
  "hydro-jetting-services-dallas-fort-worth": {
    extraLinks: [
      { label: "Emergency drain cleaning in Dallas", href: "/cities/dallas/emergency-drain-cleaning" },
      { label: "Emergency drain cleaning in Fort Worth", href: "/cities/fort-worth/emergency-drain-cleaning" },
      { label: "Emergency drain cleaning in Plano", href: "/cities/plano/emergency-drain-cleaning" }
    ]
  },
  "tankless-water-heater-repair-dallas-fort-worth": {
    extraLinks: [
      { label: "Water heater emergency in Dallas", href: "/cities/dallas/water-heater-emergency" },
      { label: "Water heater emergency in Fort Worth", href: "/cities/fort-worth/water-heater-emergency" },
      { label: "Water heater emergency in Plano", href: "/cities/plano/water-heater-emergency" }
    ]
  },
  "slab-leak-detection-dallas-fort-worth": {
    extraLinks: [
      { label: "24-hour emergency plumber in Dallas", href: "/cities/dallas/24-hour-emergency-plumber" },
      { label: "24-hour emergency plumber in Fort Worth", href: "/cities/fort-worth/24-hour-emergency-plumber" },
      { label: "24-hour emergency plumber in Plano", href: "/cities/plano/24-hour-emergency-plumber" }
    ]
  },
  "toilet-repair-dallas-fort-worth": {
    extraLinks: [
      { label: "Toilet overflow emergency help in Dallas", href: "/cities/dallas/toilet-overflow-emergency" },
      { label: "Toilet overflow emergency help in Fort Worth", href: "/cities/fort-worth/toilet-overflow-emergency" },
      { label: "Toilet overflow emergency help in Plano", href: "/cities/plano/toilet-overflow-emergency" }
    ]
  },
  "storm-drain-cleaning-dallas-fort-worth": {
    extraLinks: [
      { label: "Emergency drain cleaning in Dallas", href: "/cities/dallas/emergency-drain-cleaning" },
      { label: "Emergency drain cleaning in Fort Worth", href: "/cities/fort-worth/emergency-drain-cleaning" },
      { label: "Emergency drain cleaning in Plano", href: "/cities/plano/emergency-drain-cleaning" }
    ]
  },
  "gas-leak-detection-dallas-fort-worth": {
    extraLinks: [
      { label: "24-hour emergency plumber in Dallas", href: "/cities/dallas/24-hour-emergency-plumber" },
      { label: "24-hour emergency plumber in Fort Worth", href: "/cities/fort-worth/24-hour-emergency-plumber" },
      { label: "24-hour emergency plumber in Plano", href: "/cities/plano/24-hour-emergency-plumber" }
    ]
  },
  "commercial-water-heater-repair-dallas-fort-worth": {
    extraLinks: [
      { label: "Commercial emergency plumbing in Dallas", href: "/cities/dallas/commercial-emergency-plumbing" },
      { label: "Commercial emergency plumbing in Fort Worth", href: "/cities/fort-worth/commercial-emergency-plumbing" },
      { label: "Commercial emergency plumbing in Plano", href: "/cities/plano/commercial-emergency-plumbing" }
    ]
  }
};
