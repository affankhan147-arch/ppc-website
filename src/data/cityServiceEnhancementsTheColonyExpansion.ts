import type { PageEnhancement } from "./pageEnhancements";

// The Colony content-gap fix (Batch 25). The Colony already has 2 of 10
// services covered directly in pageEnhancements.ts (24-hour-emergency-plumber,
// emergency-drain-cleaning) - the literal entries there win over the
// separate the-colony/ entries in cityServiceEnhancementsDFWAdditional3.ts
// (same multi-file pattern seen for several recent cities, confirmed via
// findstr across all src/data/*.ts before writing). Facts below extend the
// winning content to the other 8 previously-thin services, with no new
// statistics invented. Facts reused:
// - The Colony sits on the southern shore of Lake Lewisville with 23
//   miles of shoreline, spanning older lakeside neighborhoods and newer
//   development on its expanding edges
// - Consistently hard, Denton County-wide water
// - Clay-soil-related slab leak risk common to the broader DFW area
// - Property elevation and grading relative to Lake Lewisville affects
//   drainage and backup severity for lake-adjacent homes, with heavy rain
//   or lake level changes as contributing factors
// Differentiated from other cities by anchoring on The Colony's unique
// lake-proximity/elevation/drainage angle and its older-lakeside-versus-
// newer-subdivision dichotomy.

export const theColonyExpansionCityServiceEnhancements: Record<string, PageEnhancement> = {
  "the-colony/burst-pipe-emergency": {
    decisionTitle: "Burst Pipe Emergencies in The Colony",
    decisionIntro:
      "The Colony's older lakeside homes more commonly see aging-pipe-related bursts, while properties near Lake Lewisville's shoreline should also consider whether elevation and grading relative to the lake contributed to water pooling around the failure.",
    decisionItems: [
      "Homes in older lakeside areas should suspect aging pipe condition first",
      "Note your property's elevation and grading relative to Lake Lewisville if you're lake-adjacent",
      "Clay-soil-related slab stress is a relevant factor common to the broader DFW area",
      "Mention whether your home is older lakeside or newer subdivision construction",
    ],
    providerTitle: "What a The Colony Plumber Checks First",
    providerItems: [
      "Aging pipe condition typical of older lakeside homes",
      "Property elevation and grading relative to Lake Lewisville for lake-adjacent homes",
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
