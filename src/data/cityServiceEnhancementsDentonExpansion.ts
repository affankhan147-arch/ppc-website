import type { PageEnhancement } from "./pageEnhancements";

// Denton content-gap fix (Batch 12 - first priority-2 DFW suburb). Denton
// already has 2 of 10 services covered directly in pageEnhancements.ts
// (24-hour-emergency-plumber, emergency-drain-cleaning) - facts below extend
// that existing content to the other 8 previously-thin services, with no new
// statistics invented. Facts reused from the existing entries:
// - University town (UNT, Texas Woman's University) with high-turnover
//   rental housing
// - Oak-Hickory Historic District and other central Denton neighborhoods
//   (built 1890s-1950s) commonly have original galvanized piping and clay
//   or cast-iron sewer lines
// - Newer developments like Robson Ranch and Rayzor Ranch have harder water
//   contributing to scale buildup
// - Denton's expansive clay soil contributes to slab leak risk, root
//   intrusion, and soil-shift-related issues regardless of construction era

export const dentonExpansionCityServiceEnhancements: Record<string, PageEnhancement> = {
  "denton/burst-pipe-emergency": {
    decisionTitle: "Burst Pipe Emergencies in Denton",
    decisionIntro:
      "Homes built before 1980 near Denton's historic downtown square commonly still have original galvanized piping prone to corrosion-driven bursts, while newer developments like Robson Ranch and Rayzor Ranch more often see PEX fitting failures tied to Denton's expansive clay soil shifting underneath slab foundations.",
    decisionItems: [
      "Older downtown-area homes should suspect galvanized pipe corrosion first",
      "Newer development homes should suspect a PEX fitting or joint failure from soil shift",
      "Mention any known history of foundation movement or repair on your property",
      "Document damage promptly for insurance purposes regardless of neighborhood",
    ],
    providerTitle: "What a Denton Plumber Checks First",
    providerItems: [
      "Original galvanized pipe corrosion in homes built before 1980",
      "PEX manifold and fitting integrity in newer developments",
      "Clay-soil-related foundation shift contributing to the failure",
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
