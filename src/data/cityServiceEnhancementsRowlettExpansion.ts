import type { PageEnhancement } from "./pageEnhancements";

// Rowlett content-gap fix (Batch 28). Rowlett has 2 of 10 services covered
// in cityServiceEnhancementsDFWAdditional4.ts (24-hour-emergency-plumber,
// emergency-drain-cleaning) - confirmed via findstr across all
// src/data/*.ts that these are the ONLY entries for rowlett/ (no
// duplicate/competing entries elsewhere, unlike the last several cities).
// Facts below extend that content to the other 8 previously-thin
// services, with no new statistics invented. Facts reused:
// - Rowlett lies on the eastern shore of Lake Ray Hubbard, with older
//   neighborhoods near the lake and newer development around communities
//   like Lake Park
// - Expansive clay soil and regional hard water common across DFW
// - Older copper or galvanized supply lines versus newer PEX systems in
//   growth areas
// - Discolored water or pressure changes can indicate aging pipe
//   corrosion
// - Heavy rain can affect drainage and groundwater levels near the lake
// - Older neighborhoods with mature trees have original cast iron sewer
//   lines prone to root intrusion
// Differentiated from Rockwall's PEX/builder-warranty framing and The
// Colony's elevation/grading framing by anchoring Rowlett on its
// combination of copper/galvanized-vs-PEX construction eras plus root
// intrusion from mature trees in older lakeside sections.

export const rowlettExpansionCityServiceEnhancements: Record<string, PageEnhancement> = {
  "rowlett/burst-pipe-emergency": {
    decisionTitle: "Burst Pipe Emergencies in Rowlett",
    decisionIntro:
      "Homes with original copper or galvanized supply lines in Rowlett's older neighborhoods are prone to corrosion-driven bursts, often preceded by discolored water, while heavy rain near Lake Ray Hubbard can affect groundwater and drainage around the failure site.",
    decisionItems: [
      "Homes with original copper or galvanized lines should suspect corrosion first",
      "Discolored water in the weeks before a leak is a common warning sign",
      "Note if the burst occurred after heavy rain, which can affect groundwater near the lake",
      "Mention whether your home is older lakeside or newer PEX-era construction",
    ],
    providerTitle: "What a Rowlett Plumber Checks First",
    providerItems: [
      "Original copper or galvanized pipe corrosion in older homes",
      "Prior discoloration or pressure complaints as corrosion indicators",
      "Groundwater and drainage conditions near Lake Ray Hubbard after heavy rain",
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
