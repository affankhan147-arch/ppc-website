import type { PageEnhancement } from "./pageEnhancements";

// Mesquite content-gap fix (Batch 17). Mesquite already has 2 of 10 services
// covered directly in pageEnhancements.ts (24-hour-emergency-plumber,
// emergency-drain-cleaning) - the literal entries there win over the
// separate mesquite/ entries in cityServiceEnhancementsDFWAdditional.ts
// (same pattern confirmed for Grand Prairie in the prior batch). Facts below
// extend the winning pageEnhancements.ts content to the other 8
// previously-thin services, with no new statistics invented. Facts reused:
// - Significant residential construction between 1978 and 1995 - the exact
//   window when polybutylene supply pipe was in heavy use; Mesquite's
//   chlorinated municipal water specifically degrades polybutylene from the
//   inside out over time, and it often fails without much warning
// - Polybutylene is almost always gray in DFW-area homes, distinct from PEX
//   (typically red, blue, or white)
// - Confirmed polybutylene can affect insurance premiums or coverage
// - Older neighborhoods like Town East Estates (developed 1960s onward) have
//   original cast-iron sewer lines now well past typical service life, with
//   root intrusion and material deterioration both factors
// - Moderate water hardness from NTMWD affects fixtures and water heaters
// - Some areas have had recent city sewer main rehabilitation work

export const mesquiteExpansionCityServiceEnhancements: Record<string, PageEnhancement> = {
  "mesquite/burst-pipe-emergency": {
    decisionTitle: "Burst Pipe Emergencies in Mesquite",
    decisionIntro:
      "Mesquite homes built between 1978 and 1995 fall squarely in the window when polybutylene supply pipe was in heavy use, and the city's chlorinated municipal water specifically degrades polybutylene from the inside out over time, often leading to a burst with little warning.",
    decisionItems: [
      "Homes from 1978-1995 should suspect polybutylene pipe failure first, even without prior warning signs",
      "Polybutylene is almost always gray, distinct from red, blue, or white PEX",
      "Confirmed polybutylene can affect insurance premiums or coverage, worth confirming with your provider",
      "Older or newer homes outside this window should mention their actual build year",
    ],
    providerTitle: "What a Mesquite Plumber Checks First",
    providerItems: [
      "Polybutylene pipe material and failure point identification",
      "Whether a full or partial re-pipe makes sense given confirmed polybutylene presence",
      "Cast-iron or newer pipe material for homes outside the 1978-1995 window",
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
