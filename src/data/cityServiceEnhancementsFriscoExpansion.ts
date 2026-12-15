import type { PageEnhancement } from "./pageEnhancements";

// Frisco content-gap fix (Batch 7). Facts reused from frisco/24-hour-emergency-plumber
// and frisco/emergency-drain-cleaning (already live): overwhelmingly 2000s-2020s
// construction with modern PEX plumbing (not aging copper); new-construction settling
// issues common in homes under 5 years old; dense HOA-governed subdivisions affecting
// access/shutoff coordination; tankless/high-efficiency water heaters common in newer
// builds; builder-warranty documentation relevance; PVC sewer lines far less prone to
// root intrusion than older DFW cities; drain backups more often construction debris,
// grease, or fixture-level clogs than root intrusion; shared HOA subdivision drain
// infrastructure. No new statistics invented.

export const friscoExpansionCityServiceEnhancements: Record<string, PageEnhancement> = {
  "frisco/burst-pipe-emergency": {
    decisionTitle: "Burst Pipe Emergencies in Frisco's New Construction",
    decisionIntro:
      "Unlike older DFW cities where burst pipes usually come from decades of copper corrosion, Frisco's predominantly PEX plumbing tends to fail at connection fittings during the new-construction settling period in the first few years, when foundation and soil settling can stress joints that were fine at installation.",
    decisionItems: [
      "Homes under 5 years old should suspect a fitting failure at a joint or manifold connection first",
      "New-construction settling can stress supply lines even when materials are sound",
      "Builder warranty may cover plumbing defects discovered in the first 1-2 years",
      "A pinhole leak in PEX is far less common than in old copper, so a sudden burst usually means a joint or fitting failure",
    ],
    providerTitle: "What a Frisco Plumber Checks First",
    providerItems: [
      "PEX manifold and fitting integrity near the point of failure",
      "Whether settling-related stress caused the joint failure",
      "Builder warranty documentation and timeline",
      "Water shutoff and immediate damage mitigation",
    ],
    safetyTitle: "Burst Pipe Safety",
    safetyItems: [
      "Shut off the main water supply immediately",
      "Turn off electricity to any affected areas near standing water",
      "Document damage with photos before cleanup for warranty or insurance claims",
    ],
  },
};
