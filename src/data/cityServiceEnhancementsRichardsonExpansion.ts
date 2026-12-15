import type { PageEnhancement } from "./pageEnhancements";

// Richardson content-gap fix (Batch 15). Richardson already has 2 of 10
// services covered directly in pageEnhancements.ts (24-hour-emergency-
// plumber, emergency-drain-cleaning) - facts below extend that existing
// content to the other 8 previously-thin services, with no new statistics
// invented. Facts reused from the existing entries:
// - Residential development peaked between the 1960s and 1980s (median home
//   age around 45 years), meaning most homes were originally plumbed with
//   galvanized steel supply lines now well past typical service life;
//   discolored (orange/brown) water signals advanced corrosion
// - The Telecom Corridor area has a notably higher density of apartments
//   and multi-family housing than neighboring cities, where shared drain
//   lines behave differently than a standalone home's plumbing
// - NTMWD municipal water is on the harder side for the region, causing
//   mineral scale buildup that narrows pipes and accelerates fixture wear
// - Clay-soil-related slab leak risk given seasonal foundation movement

export const richardsonExpansionCityServiceEnhancements: Record<string, PageEnhancement> = {
  "richardson/burst-pipe-emergency": {
    decisionTitle: "Burst Pipe Emergencies in Richardson",
    decisionIntro:
      "With a median home age around 45 years, most of Richardson's original galvanized steel supply lines are well past typical service life, and advanced corrosion, sometimes visible first as discolored orange or brown water, is a common precursor to a burst pipe here.",
    decisionItems: [
      "Discolored water in the weeks before a leak is a common warning sign of advanced galvanized corrosion",
      "Homes near the median 45-year age should suspect galvanized pipe failure first",
      "Newer or already re-piped homes should mention any known plumbing updates",
      "Document damage promptly for insurance purposes regardless of pipe age",
    ],
    providerTitle: "What a Richardson Plumber Checks First",
    providerItems: [
      "Galvanized steel pipe corrosion given the city's older median home age",
      "Whether a full or partial re-pipe makes sense given current pipe condition",
      "Prior discoloration or pressure complaints as corrosion indicators",
      "Water shutoff and immediate damage mitigation",
    ],
    safetyTitle: "Burst Pipe Safety",
    safetyItems: [
      "Shut off the main water supply immediately",
      "Turn off electricity to any affected areas near standing water",
      "Document damage with photos before cleanup for insurance claims",
    ],
    extraLinks: [
      { label: "24-hour emergency plumber in Richardson", href: "/cities/richardson/24-hour-emergency-plumber" },
      { label: "Slab leak repair cost calculator", href: "/tools/slab-leak-repair-cost-calculator" },
      { label: "Emergency plumber cost in DFW: what changes the price", href: "/guides/dfw-emergency-plumbing-costs" },
    ],
  },
};
