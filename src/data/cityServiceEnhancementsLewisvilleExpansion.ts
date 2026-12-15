import type { PageEnhancement } from "./pageEnhancements";

// Lewisville content-gap fix (Batch 13). Lewisville already has 2 of 10
// services covered directly in pageEnhancements.ts (24-hour-emergency-
// plumber, emergency-drain-cleaning) - facts below extend that existing
// content to the other 8 previously-thin services, with no new statistics
// invented. Facts reused from the existing entries:
// - Housing stock spans the 1970s through today; homes from the late 1970s
//   through mid-1990s frequently have polybutylene supply lines (gray
//   plastic pipe prone to age-related failure, often without warning)
// - Older neighborhoods like Valley Ridge and Vista Ridge versus newer
//   areas like Castle Hills
// - Denton County's expansive clay soil contributes to slab leak risk
// - Moderate water hardness affects fixtures
// - Root intrusion is common in older neighborhoods with mature trees;
//   recurring blockages may need hydro jetting rather than standard snaking

export const lewisvilleExpansionCityServiceEnhancements: Record<string, PageEnhancement> = {
  "lewisville/burst-pipe-emergency": {
    decisionTitle: "Burst Pipe Emergencies in Lewisville",
    decisionIntro:
      "Lewisville homes built from the late 1970s through the mid-1990s frequently have polybutylene supply lines, a gray plastic pipe known for age-related failures that can burst without much warning, while newer homes are more likely to see a PEX fitting failure or clay-soil-related slab stress.",
    decisionItems: [
      "Homes from the polybutylene era should suspect pipe material failure first, even without prior warning signs",
      "Newer homes should suspect a PEX fitting failure or clay-soil-related slab stress",
      "A sudden pressure loss in a suspected polybutylene home should be treated as urgent",
      "Mention your home's approximate build decade when requesting service",
    ],
    providerTitle: "What a Lewisville Plumber Checks First",
    providerItems: [
      "Polybutylene pipe material and failure point identification",
      "Whether a full or partial re-pipe makes more sense than a spot repair",
      "PEX fitting integrity in newer homes",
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
