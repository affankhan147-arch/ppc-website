import type { PageEnhancement } from "./pageEnhancements";

// Grapevine content-gap fix (Batch 18). Grapevine already has 2 of 10
// services covered directly in pageEnhancements.ts (24-hour-emergency-
// plumber, emergency-drain-cleaning) - the literal entries there win over
// the separate grapevine/ entries in cityServiceEnhancementsDFWAdditional.ts
// (same multi-file pattern as Grand Prairie and Mesquite). Facts below
// extend the winning content to the other 8 previously-thin services, with
// no new statistics invented. Facts reused:
// - Housing spans nearly 70 years across three distinct eras: historic
//   downtown (often pre-1980, galvanized pipe and pier-and-beam), lake-area
//   neighborhoods like Silver Lake and Dove Creek (1980s-90s, copper supply
//   lines), and newer post-2000 developments (PEX supply lines)
// - Lake-area homes face a documented pattern of accelerated copper pinhole
//   leaks from the combination of higher humidity near Lake Grapevine and
//   hard municipal water (around 246 ppm total dissolved solids)
// - Properties near Lake Grapevine or feeder creeks face elevated
//   groundwater pressure during heavy rain
// - Historic downtown homes often still have original cast-iron drain lines
//   now 45+ years old

export const grapevineExpansionCityServiceEnhancements: Record<string, PageEnhancement> = {
  "grapevine/burst-pipe-emergency": {
    decisionTitle: "Burst Pipe Emergencies in Grapevine",
    decisionIntro:
      "Grapevine's lake-area neighborhoods like Silver Lake and Dove Creek have a documented pattern of accelerated copper pinhole leaks, driven by the combination of higher humidity near Lake Grapevine and the area's hard municipal water, while historic downtown homes face galvanized pipe corrosion and newer post-2000 developments are more likely to see a PEX fitting failure.",
    decisionItems: [
      "Lake-area copper-plumbed homes from the 1980s-90s should suspect pinhole leaks first",
      "Watch for small water stains or mineral deposits on exposed copper lines as an early warning sign",
      "Historic downtown homes should suspect galvanized pipe corrosion",
      "Newer post-2000 homes should suspect a PEX fitting failure",
    ],
    providerTitle: "What a Grapevine Plumber Checks First",
    providerItems: [
      "Copper pinhole leak patterns in lake-area 1980s-90s homes",
      "Galvanized pipe corrosion in historic downtown-era homes",
      "PEX fitting integrity in newer post-2000 construction",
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
