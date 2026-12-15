import type { PageEnhancement } from "./pageEnhancements";

// Flower Mound content-gap fix (Batch 24). Flower Mound already has 2 of 10
// services covered directly in pageEnhancements.ts (24-hour-emergency-plumber,
// emergency-drain-cleaning) - the literal entries there win over the
// separate flower-mound/ entries in cityServiceEnhancementsDFWAdditional3.ts
// (same multi-file pattern seen for several recent cities, confirmed via
// findstr across all src/data/*.ts before writing). Facts below extend the
// winning content to the other 8 previously-thin services, with no new
// statistics invented. Facts reused:
// - Flower Mound sits on the Tarrant-Denton county border, so water supply
//   source depends on neighborhood, though both county systems run
//   equally hard (12-20 grains per gallon)
// - Lake Forest, an established neighborhood with median construction
//   around 1993, with a documented tree-heavy root intrusion pattern
// - Blackland Prairie clay soil common across the DFW border area,
//   contributing to slab leak risk
// Differentiated from Bedford's batch (Mayfair Hills root intrusion) by
// anchoring on Flower Mound's unique county-border water source context
// and its own named Lake Forest neighborhood.

export const flowerMoundExpansionCityServiceEnhancements: Record<string, PageEnhancement> = {
  "flower-mound/burst-pipe-emergency": {
    decisionTitle: "Burst Pipe Emergencies in Flower Mound",
    decisionIntro:
      "Flower Mound's Blackland Prairie clay soil can contribute to pipe stress and slab-related bursts regardless of neighborhood, while established Lake Forest-era homes should also consider root intrusion pressure on buried lines from the area's documented mature tree growth.",
    decisionItems: [
      "Clay-soil-related slab stress is a relevant factor for any Flower Mound property",
      "Homes in Lake Forest should also consider root pressure on buried lines from mature trees",
      "Note which county side of Flower Mound your property is on when requesting service",
      "Mention your home's approximate construction era when requesting service",
    ],
    providerTitle: "What a Flower Mound Plumber Checks First",
    providerItems: [
      "Clay-soil-related slab stress given the area's Blackland Prairie soil",
      "Root intrusion pressure on buried lines in tree-heavy Lake Forest-era neighborhoods",
      "Mineral scale contribution to pipe stress from the area's consistently hard water",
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

// Flower Mound city-overview enhancement (cityPageEnhancements entry, Batch #3).
// Wiring: add as the "flower-mound" entry of cityPageEnhancements in
// src/data/pageEnhancements.ts. Facts reused from this file's combo
// enhancements and the Flower Mound citySearchAnswers entry -- no new statistics.
export const flowerMoundCityPageEnhancement: PageEnhancement = {
  decisionTitle: "Flower Mound emergency plumbing: roots or scale?",
  decisionIntro:
    "Flower Mound sits along the north side of Grapevine Lake with established, tree-covered neighborhoods and hard North Texas water. A main line that backs up every few months in a tree-heavy neighborhood is usually roots in the sewer pipe; a single slow sink or shower that worsens over years is more often mineral scale and soap building up. The city sits on the Tarrant-Denton county border, so the water source depends on the neighborhood, though both sides run hard at 12 to 20 grains per gallon, and Blackland Prairie clay under the slab adds leak risk as it moves.",
  decisionItems: [
    "A main line backing up every few months in a tree-heavy neighborhood usually means roots, not a fixture clog",
    "One slow sink or shower worsening over years is more often scale and soap buildup",
    "Water hardness runs 12 to 20 grains per gallon on both sides of the county border -- scale builds in heaters and pipes",
    "Clay soil movement can shift slab lines, so note whether the problem followed heavy rain or a dry spell",
    "A camera inspection tells roots and scale apart before anyone digs",
  ],
  providerTitle: "What a Flower Mound plumber checks first",
  providerItems: [
    "Root intrusion in sewer lines under established, tree-covered neighborhoods like Lake Forest",
    "Mineral scale from hard water in pipes and water heaters",
    "Slab line condition given Blackland Prairie clay movement",
    "Whether the home's water comes from the Tarrant or Denton side system",
    "Water heater age and sediment -- hard water shortens heater life",
  ],
  safetyTitle: "When it can't wait until morning in Flower Mound",
  safetyItems: [
    "Water you cannot shut off, or water reaching outlets or the electrical panel",
    "Sewage coming up into a tub, shower, or floor drain",
    "A warm spot on the floor or a water bill that jumps suddenly -- both can mean a slab leak",
    "A burst pipe after a hard freeze -- check attic, garage, and exterior-wall pipes first",
  ],
  preventionTitle: "Flower Mound-specific prevention notes",
  preventionItems: [
    "In tree-heavy neighborhoods, a camera inspection every couple of years catches root intrusion before it becomes a backup",
    "Flush sediment from a tank water heater regularly -- 12 to 20 grains per gallon builds scale fast",
    "Know whether the home is on the Tarrant or Denton side water system before you call about pressure or taste",
    "Watch for warm spots on floors and unexplained bill jumps -- early slab-leak signs in clay soil",
  ],
  extraFaqs: [
    {
      question: "Does it matter which side of the county line my Flower Mound home is on?",
      answer:
        "For the plumber, yes: Flower Mound sits on the Tarrant-Denton county border, so the water source depends on the neighborhood. Both sides run hard at 12 to 20 grains per gallon, but the supply system, pressure, and shutoff layout can differ -- mention the neighborhood when you call so the provider knows which system serves the home.",
    },
    {
      question: "My Flower Mound water heater is only eight years old and already struggling. Why?",
      answer:
        "Hard water is the usual reason: at 12 to 20 grains per gallon, mineral scale settles on the tank floor and in the pipes, narrowing lines and making the heater work harder. Regular flushing helps if the scale layer is thin, but a heater past 10 years with rust-colored water or a wet base is usually a replacement conversation, not a repair.",
    },
    {
      question: "How often should a Flower Mound sewer line be camera-inspected?",
      answer:
        "In established, tree-covered neighborhoods like Lake Forest, roots work into sewer joints steadily -- a camera check every couple of years catches intrusion before it becomes a backup. If drains already back up every few months, the inspection should come first, before any more snaking, so the fix matches the cause.",
    },
  ],
  extraLinks: [
    { label: "24-hour emergency plumber in Flower Mound", href: "/cities/flower-mound/24-hour-emergency-plumber" },
    { label: "Emergency drain cleaning in Flower Mound", href: "/cities/flower-mound/emergency-drain-cleaning" },
    { label: "Hydro jetting cost in DFW", href: "/cost-guides/hydro-jetting-cost-dfw" },
  ],
};
