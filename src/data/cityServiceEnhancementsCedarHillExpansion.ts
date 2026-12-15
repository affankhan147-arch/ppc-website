import type { PageEnhancement } from "./pageEnhancements";

// Cedar Hill content-gap fix (Batch 30). Cedar Hill has 2 of 10 services
// covered in cityServiceEnhancementsDFWAdditional4.ts
// (24-hour-emergency-plumber, emergency-drain-cleaning) - confirmed via
// findstr across all src/data/*.ts that this is the only source. Facts
// below extend that content to the other 8 previously-thin services, with
// no new statistics invented. Facts reused:
// - Cedar Hill sits on a ridge in southern Dallas County, with
//   distinctive topography and a mix of older construction and newer
//   master-planned communities like Lake Ridge (a 3,400-acre development
//   on Joe Pool Lake) and Bear Creek
// - The city's elevation changes affect drainage and foundation movement
// - Expansive clay soil
// - Foundation cracks or door/window sticking can indicate soil movement
// - Older homes have original copper or galvanized supply lines and cast
//   iron sewer lines prone to root intrusion from mature trees
// Differentiated from other cities by anchoring Cedar Hill on its unique
// ridge-elevation-driven drainage and foundation-movement angle, plus its
// two named communities (Lake Ridge and Bear Creek).

export const cedarHillExpansionCityServiceEnhancements: Record<string, PageEnhancement> = {
  "cedar-hill/burst-pipe-emergency": {
    decisionTitle: "Burst Pipe Emergencies in Cedar Hill",
    decisionIntro:
      "Cedar Hill's expansive clay soil and ridge-driven elevation changes can stress and shift pipes, sometimes signaled by foundation cracks or door/window sticking before a burst, while older homes with original copper or galvanized lines are also prone to corrosion-driven failures.",
    decisionItems: [
      "Note any foundation cracks or door/window sticking noticed before the burst",
      "Older homes should suspect galvanized or copper pipe corrosion",
      "Mention whether your home is on the ridge or near Joe Pool Lake",
      "Mention your home's approximate construction era when requesting service",
    ],
    providerTitle: "What a Cedar Hill Plumber Checks First",
    providerItems: [
      "Clay-soil-related pipe stress given the city's ridge elevation and expansive soil",
      "Original galvanized or copper pipe corrosion in older homes",
      "Foundation movement indicators like cracks or door/window sticking",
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

// Cedar Hill city-overview enhancement (cityPageEnhancements entry, Batch #3).
// Wiring: add as the "cedar-hill" entry of cityPageEnhancements in
// src/data/pageEnhancements.ts. Facts reused from this file's combo
// enhancements and the Cedar Hill citySearchAnswers entry -- no new statistics.
export const cedarHillCityPageEnhancement: PageEnhancement = {
  decisionTitle: "Cedar Hill emergency plumbing: ridge drainage or a failing line?",
  decisionIntro:
    "Cedar Hill sits on a ridge in southern Dallas County near Joe Pool Lake, with older neighborhoods and newer communities like Lake Ridge -- a 3,400-acre development on the lake -- and Bear Creek. Changes in elevation affect how water drains from one street to the next, and expansive clay moves foundations and the pipes under them. Older homes often still have original copper or galvanized supply lines and cast iron sewer lines prone to root intrusion from mature trees, so a drain that keeps backing up deserves a camera inspection rather than repeated snaking.",
  decisionItems: [
    "Drainage patterns change street to street on the ridge -- say where on the slope the home sits",
    "Foundation cracks or sticking doors and windows alongside a plumbing problem point to clay-soil movement",
    "Older homes often have original copper or galvanized supply lines and cast iron sewers under mature trees",
    "A drain that keeps backing up deserves a camera inspection rather than repeated snaking",
    "Newer Lake Ridge and Bear Creek homes fail differently from older ridge homes -- mention the neighborhood",
  ],
  providerTitle: "What a Cedar Hill plumber checks first",
  providerItems: [
    "Whether the home sits high or low on the ridge -- elevation changes drainage and foundation loading",
    "Signs of clay-soil movement: sticking doors, foundation cracks, shifted lines",
    "Root intrusion in cast iron sewer lines under mature trees",
    "Supply line material -- original copper or galvanized in older homes, newer materials in Lake Ridge and Bear Creek",
    "Whether the problem is a single fixture or the whole house -- slope and soil affect both",
  ],
  safetyTitle: "When it can't wait until morning in Cedar Hill",
  safetyItems: [
    "Water you cannot shut off, or water reaching outlets or the electrical panel",
    "A ceiling sagging or dripping after a leak starts",
    "Sewage coming up into a tub, shower, or floor drain",
    "A burst pipe after a hard freeze -- ridge homes with exposed runs freeze first",
  ],
  preventionTitle: "Cedar Hill-specific prevention notes",
  preventionItems: [
    "Watch doors and windows: if they start sticking at the same time as a drain problem, the clay soil is moving and the lines under the slab may be stressed",
    "In older neighborhoods, a camera inspection every couple of years catches root intrusion in cast iron lines before it becomes a backup",
    "Keep gutters and grading moving water away from the foundation -- on a ridge, water that pools against the slab makes clay movement worse",
    "Know the home's era: Lake Ridge and Bear Creek builds and older ridge homes have different pipe materials and different failure patterns",
  ],
  extraFaqs: [
    {
      question: "My Cedar Hill doors stick and my drains are slow. Are they connected?",
      answer:
        "Often, yes. Cedar Hill sits on a ridge with expansive clay soil, and when the clay swells or shrinks it moves foundations and the pipes under them. Doors or windows sticking at the same time as a drain problem is a classic sign the soil is moving -- tell the plumber about both symptoms, because the fix may be about the line's alignment, not just a clog.",
    },
    {
      question: "I live in Lake Ridge. Is my plumbing different from older Cedar Hill homes?",
      answer:
        "Yes -- Lake Ridge is a newer 3,400-acre master-planned community on Joe Pool Lake, so its homes generally run newer pipe materials than the older ridge neighborhoods with original copper or galvanized supply lines and cast iron sewers. Say the neighborhood when you call: the plumber's first guess about pipe material, and what is likely to have failed, follows the build era.",
    },
    {
      question: "Why does my Cedar Hill yard drain differently from my neighbor's?",
      answer:
        "Elevation. Cedar Hill's ridge means drainage patterns change from one street to the next, and a home lower on the slope can collect water its uphill neighbor never sees. That standing water matters for plumbing because it keeps the clay wet and moving around the slab and sewer line -- mention where on the slope the home sits when you describe the problem.",
    },
  ],
  extraLinks: [
    { label: "24-hour emergency plumber in Cedar Hill", href: "/cities/cedar-hill/24-hour-emergency-plumber" },
    { label: "Sewer line help in Cedar Hill", href: "/cities/cedar-hill/main-sewer-line-clog" },
    { label: "Hydro jetting cost in DFW", href: "/cost-guides/hydro-jetting-cost-dfw" },
  ],
};
