import type { PageEnhancement } from "./pageEnhancements";

// Carrollton content-gap fix (Batch 14). Carrollton already has 2 of 10
// services covered directly in pageEnhancements.ts (24-hour-emergency-
// plumber, emergency-drain-cleaning) - facts below extend that existing
// content to the other 8 previously-thin services, with no new statistics
// invented. Facts reused from the existing entries:
// - Carrollton was built rapidly in the 1970s and early 1980s by large tract
//   developers, giving much of the city a consistent construction era with
//   shared plumbing material patterns (galvanized or early PVC supply,
//   cast-iron or clay sewer lines) now aging into a similar risk window
//   citywide, rather than an older-core-vs-newer-suburb split
// - Some newer infill or remodeled properties have updated plumbing not
//   reflected in the home's original age
// - Clay-soil-related slab leak risk consistent with the broader North
//   Dallas County area
// - Root intrusion is a factor in established neighborhoods with mature
//   landscaping; hydro jetting can help with recurring blockages

export const carrolltonExpansionCityServiceEnhancements: Record<string, PageEnhancement> = {
  "carrollton/burst-pipe-emergency": {
    decisionTitle: "Burst Pipe Emergencies in Carrollton",
    decisionIntro:
      "Because Carrollton's original tract-development housing shares a concentrated 1970s-early 1980s construction era, galvanized or early PVC supply lines across the city are reaching a similar age-related failure window at the same time, unless your home has been remodeled with updated plumbing.",
    decisionItems: [
      "Original tract-era homes should suspect galvanized or early PVC pipe corrosion first",
      "Remodeled or infill properties should mention any known plumbing updates",
      "Clay-soil-related slab stress can compound aging pipe issues in this construction era",
      "Mention your home's approximate build era when requesting service",
    ],
    providerTitle: "What a Carrollton Plumber Checks First",
    providerItems: [
      "Original galvanized or early PVC pipe condition typical of the tract-development era",
      "Whether the home has already been re-piped in a remodel",
      "Clay-soil-related slab stress contributing to the failure",
      "Water shutoff and immediate damage mitigation",
    ],
    safetyTitle: "Burst Pipe Safety",
    safetyItems: [
      "Shut off the main water supply immediately",
      "Turn off electricity to any affected areas near standing water",
      "Document damage with photos before cleanup for insurance claims",
    ],
  },
};
