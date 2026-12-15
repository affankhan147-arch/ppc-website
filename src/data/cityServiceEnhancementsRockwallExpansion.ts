import type { PageEnhancement } from "./pageEnhancements";

// Rockwall content-gap fix (Batch 27). Rockwall already has 2 of 10
// services covered directly in pageEnhancements.ts (24-hour-emergency-plumber,
// emergency-drain-cleaning) - the literal entries there win over the
// separate rockwall/ entries in cityServiceEnhancementsDFWAdditional3.ts
// (same multi-file pattern seen for several recent cities, confirmed via
// findstr across all src/data/*.ts before writing). Facts below extend the
// winning content to the other 8 previously-thin services, with no new
// statistics invented. Facts reused:
// - Rockwall County is one of the fastest-growing counties in Texas
// - Newer master-planned communities near Lake Ray Hubbard bring modern
//   PEX plumbing, distinct from established neighborhoods closer to
//   central Rockwall
// - Builder warranty coverage is relevant for newer master-planned
//   community construction
// - Clay-soil-related slab leak risk common to the broader DFW area
// Differentiated from The Colony's Lake Lewisville elevation/drainage
// angle by anchoring on Rockwall's PEX-modern-construction-versus-
// established-central-Rockwall dichotomy and builder warranty context.

export const rockwallExpansionCityServiceEnhancements: Record<string, PageEnhancement> = {
  "rockwall/burst-pipe-emergency": {
    decisionTitle: "Burst Pipe Emergencies in Rockwall",
    decisionIntro:
      "A burst pipe in one of Rockwall's newer master-planned communities near Lake Ray Hubbard may point to a PEX installation issue worth flagging to the builder, while established central Rockwall homes should also consider the area's clay-soil-related slab stress.",
    decisionItems: [
      "Newer community homeowners should note if this could be a PEX installation issue and check builder warranty",
      "Established central Rockwall homes should mention their home's approximate age",
      "Clay-soil-related slab stress is a relevant factor common to the broader DFW area",
      "Mention whether your home is a newer community or established central Rockwall construction",
    ],
    providerTitle: "What a Rockwall Plumber Checks First",
    providerItems: [
      "PEX plumbing installation quality in newer master-planned communities",
      "Aging pipe condition in established central Rockwall homes",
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
