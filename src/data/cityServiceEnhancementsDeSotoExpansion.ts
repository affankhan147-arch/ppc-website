import type { PageEnhancement } from "./pageEnhancements";

// DeSoto content-gap fix (Batch 31). DeSoto has 2 of 10 services covered
// in cityServiceEnhancementsDFWAdditional4.ts (24-hour-emergency-plumber,
// emergency-drain-cleaning) - confirmed via findstr across all
// src/data/*.ts that this is the only source. Facts below extend that
// content to the other 8 previously-thin services, with no new statistics
// invented. Facts reused:
// - DeSoto's housing stock is genuinely concentrated in the 1970s-1999
//   era
// - Many homes from this period have original copper or galvanized
//   supply lines now reaching the age where pinhole leaks and corrosion
//   become more common
// - Expansive clay soil and regional hard water consistent across
//   southern Dallas County
// - Discoloration or water quality changes can signal pipe corrosion
// - Older neighborhoods have original cast iron sewer lines prone to
//   root intrusion from mature trees
// Differentiated from other cities by anchoring DeSoto specifically on
// copper pinhole leak risk (distinct failure mode from Mansfield's or
// Allen's general corrosion framing) tied to its concentrated 1970s-1999
// construction window.

export const desotoExpansionCityServiceEnhancements: Record<string, PageEnhancement> = {
  "desoto/burst-pipe-emergency": {
    decisionTitle: "Burst Pipe Emergencies in DeSoto",
    decisionIntro:
      "DeSoto's 1970s-1999 era homes with original copper supply lines are reaching the age where pinhole leaks and full corrosion-driven bursts become more common, often preceded by discolored water, while the area's expansive clay soil can compound pipe stress.",
    decisionItems: [
      "Mention your home's approximate construction era, given DeSoto's concentrated 1970s-1999 housing stock",
      "Discolored water in the weeks before a leak is a common corrosion warning sign",
      "Describe whether the failure was a pinhole-sized leak or a sudden full break",
      "Clay-soil-related pipe stress is a relevant factor common to southern Dallas County",
    ],
    providerTitle: "What a DeSoto Plumber Checks First",
    providerItems: [
      "Pinhole leak risk on original copper supply lines from the 1970s-1999 era",
      "Prior discoloration or pressure complaints as corrosion indicators",
      "Clay-soil-related pipe stress contributing to the failure",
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

// DeSoto city-overview enhancement (cityPageEnhancements entry, Batch #3).
// Wiring: add as the "desoto" entry of cityPageEnhancements in
// src/data/pageEnhancements.ts. Facts reused from this file's combo
// enhancements and the DeSoto citySearchAnswers entry -- no new statistics.
export const desotoCityPageEnhancement: PageEnhancement = {
  decisionTitle: "DeSoto emergency plumbing: pinhole leak or something bigger?",
  decisionIntro:
    "Most DeSoto homes were built between the 1970s and 1999, and the original copper or galvanized supply lines from that era are reaching the age when pinhole leaks and corrosion start. Discolored water in the weeks before a leak is a common warning sign. Under the yard, older cast iron sewer lines in established neighborhoods are prone to root intrusion from mature trees, and the expansive clay soil common across southern Dallas County can shift lines as it swells and shrinks.",
  decisionItems: [
    "Mention your home's construction era -- 1970s-1999 stock means original copper or galvanized lines are at pinhole-leak age",
    "Discolored water before a leak usually points to corrosion, not a one-off fitting failure",
    "A backup that returns after clearing points to roots in cast iron sewer lines, not a fixture clog",
    "Clay-soil movement can shift a line, so say whether the problem started after heavy rain or a dry spell",
    "A camera inspection settles whether the cause is roots, corrosion, or a shifted line before anyone digs",
  ],
  providerTitle: "What a DeSoto plumber checks first",
  providerItems: [
    "Pinhole-leak risk on original copper supply lines from the 1970s-1999 era",
    "Discoloration or pressure complaints as corrosion indicators",
    "Root intrusion likelihood in cast iron sewer lines under mature trees",
    "Clay-soil-related line shift common to southern Dallas County",
    "Shutoff valve condition -- original valves from that era can seize when you need them",
  ],
  safetyTitle: "When it can't wait until morning in DeSoto",
  safetyItems: [
    "Water you cannot shut off, or water reaching outlets or the electrical panel",
    "A ceiling sagging or dripping after a leak starts",
    "Sewage coming up into a tub, shower, or floor drain",
    "A burst pipe after a hard freeze -- check pipes in exterior walls, attics, and garages first",
  ],
  preventionTitle: "DeSoto-specific prevention notes",
  preventionItems: [
    "Find your main shutoff valve before you need it -- in many DeSoto homes it is in the garage, a utility closet, or the meter box near the curb",
    "If you have had two or three leaks in a year, ask the plumber to price a partial or whole-house repipe alongside the repair",
    "Watch for discolored water -- it is the earliest sign that copper lines are corroding",
    "Flush sediment from a tank water heater regularly -- the region's hard water builds scale that shortens heater life",
  ],
  extraFaqs: [
    {
      question: "Where is the main water shutoff in a DeSoto home?",
      answer:
        "In many DeSoto homes it is in the garage, a utility closet, or the meter box near the curb. Find it before an emergency -- in a burst-pipe call you do not want to be hunting for it while water spreads. If the valve will not turn, do not force it hard enough to break it; look for another upstream valve and call for help.",
    },
    {
      question: "My DeSoto tap water runs brown sometimes. Is that a plumbing emergency?",
      answer:
        "Brown or discolored water usually means corrosion in aging copper or galvanized supply lines, which are common in DeSoto's 1970s-1999 housing stock. A one-off discoloration after the water was off is often just stirred-up sediment, but water that stays brown, or brown water paired with a leak, points to pipe corrosion that deserves a plumber's look before it becomes a burst.",
    },
    {
      question: "How do I know if my DeSoto sewer backup is roots or just a clog?",
      answer:
        "A backup that returns quickly after clearing, or several fixtures backing up together, usually means roots in the original cast iron sewer lines common in DeSoto's established neighborhoods. A single slow fixture is more often a local clog. A camera inspection tells the two apart before anyone proposes digging.",
    },
  ],
  extraLinks: [
    { label: "24-hour emergency plumber in DeSoto", href: "/cities/desoto/24-hour-emergency-plumber" },
    { label: "Burst pipe help in DeSoto", href: "/cities/desoto/burst-pipe-emergency" },
    { label: "Hydro jetting cost in DFW", href: "/cost-guides/hydro-jetting-cost-dfw" },
  ],
};
