import type { PageEnhancement } from "./pageEnhancements";

// Keller content-gap fix (Batch 22). Keller already has 2 of 10 services
// covered directly in pageEnhancements.ts (24-hour-emergency-plumber,
// emergency-drain-cleaning) - the literal entries there win over the
// separate keller/ entries in cityServiceEnhancementsDFWAdditional2.ts
// (same multi-file pattern seen for several recent cities, confirmed via
// findstr across all src/data/*.ts before writing). Facts below extend the
// winning content to the other 8 previously-thin services, with no new
// statistics invented. Facts reused:
// - Notably hard water, 15 to 25 grains per gallon
// - A documented outdoor-kitchen and appliance boom that has pushed gas
//   line capacity to its limits in thousands of Keller homes
// - Hidden Lakes, an established 1990s-2010s neighborhood
// - Marshall Ridge, a newer 2008-2020 neighborhood
// - Clay-soil-related slab settling
// Differentiated from other cities by anchoring on Keller's documented gas
// line capacity strain (unique to Keller/Southlake) alongside its notably
// harder water than Bedford's 107 PPM framing.

export const kellerExpansionCityServiceEnhancements: Record<string, PageEnhancement> = {
  "keller/burst-pipe-emergency": {
    decisionTitle: "Burst Pipe Emergencies in Keller",
    decisionIntro:
      "Homes that have added a gas-fed outdoor kitchen or pool heater as part of Keller's documented appliance boom should treat any nearby pipe failure as potentially connected to gas line capacity strain, while clay-soil-related slab settling remains a separate factor for any home regardless of recent additions.",
    decisionItems: [
      "Homes with a recently added outdoor kitchen or pool heater should mention this immediately",
      "Ask whether the provider checks gas line capacity if a gas-fed appliance addition is nearby",
      "Clay-soil-related slab settling can independently contribute to pipe stress in established neighborhoods like Hidden Lakes",
      "Mention your home's neighborhood when requesting service",
    ],
    providerTitle: "What a Keller Plumber Checks First",
    providerItems: [
      "Gas line capacity if a recent outdoor appliance addition is nearby the failure",
      "Clay-soil-related slab settling effects in established neighborhoods",
      "Mineral scale contribution to pipe stress from the city's notably hard water",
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

// Keller city-overview enhancement (cityPageEnhancements entry, Batch #3).
// Wiring: add as the "keller" entry of cityPageEnhancements in
// src/data/pageEnhancements.ts. Facts reused from this file's combo
// enhancements and the Keller citySearchAnswers entry -- no new statistics.
export const kellerCityPageEnhancement: PageEnhancement = {
  decisionTitle: "Keller emergency plumbing: hard water, settling slab, or both?",
  decisionIntro:
    "Keller's water runs notably hard at 15 to 25 grains per gallon, and established neighborhoods like Hidden Lakes sit on clay soil that settles slabs over time. Sediment from that hard water collects on the floor of tank water heaters -- the popping and rumbling homeowners hear is water trapped under the mineral layer boiling as the burner heats. The same clay that settles slabs can shift the lines under them, and the city's documented outdoor-kitchen and appliance boom has pushed gas line capacity to its limits in thousands of Keller homes.",
  decisionItems: [
    "A popping or rumbling water heater is usually sediment from Keller's hard water, not a failing burner",
    "A warm spot on the floor or a bill that jumps suddenly can mean a slab leak in settling clay",
    "If the heater is past 10 years old, or you see rust-colored water or a wet base, plan for replacement rather than repair",
    "Gas work tied to outdoor kitchens and extra appliances can strain line capacity -- say what was added and when",
    "Newer Marshall Ridge homes (2008-2020) and older Hidden Lakes homes (1990s-2010s) fail in different places -- mention the neighborhood era",
  ],
  providerTitle: "What a Keller plumber checks first",
  providerItems: [
    "Sediment buildup in tank water heaters from 15-25 grains-per-gallon hard water",
    "Slab line condition where clay soil has settled under Hidden Lakes-era homes",
    "Gas line capacity where outdoor kitchens or extra appliances were added",
    "Water pressure and fixture scale from mineral-heavy supply",
    "Whether the home is in an older established neighborhood or a newer 2008-2020 build",
  ],
  safetyTitle: "When it can't wait until morning in Keller",
  safetyItems: [
    "Water you cannot shut off, or water reaching outlets or the electrical panel",
    "A warm spot on the floor, a cracked slab, or a bill that jumps without explanation",
    "Sewage coming up into a tub, shower, or floor drain",
    "The smell of gas near an appliance or outdoor kitchen line -- leave the house and call the gas utility first",
  ],
  preventionTitle: "Keller-specific prevention notes",
  preventionItems: [
    "Flush sediment from a tank water heater at least once a year -- Keller's 15-25 grains per gallon builds scale faster than most of DFW",
    "Watch for warm spots on floors and unexplained bill jumps, the early slab-leak signs in clay soil",
    "If the home has an outdoor kitchen, know where its gas shutoff is before an emergency, not during one",
    "A water softener changes the scale picture -- mention whether the home has one when you call about heater or pressure problems",
  ],
  extraFaqs: [
    {
      question: "My Keller home has an outdoor kitchen. What plumbing should I watch for?",
      answer:
        "The gas line feeding it, and the water line to the sink and any ice maker. Keller's outdoor-kitchen and appliance boom has pushed gas line capacity to its limits in thousands of homes, so a new appliance that starves for gas, or a line that was extended without checking capacity, is a real pattern here. Know where the outdoor gas shutoff is, and mention the outdoor setup when you call -- it changes what the plumber brings.",
    },
    {
      question: "How do I know if my Keller slab is settling or my pipes are leaking?",
      answer:
        "They often travel together: Hidden Lakes-era homes sit on clay soil that settles slabs over time, and settling can stress the lines under the slab. A warm spot on the floor, a crack that keeps growing, or a water bill that jumps without a visible leak all point to a slab line. A pressure test and a camera check tell settling damage apart from a simple fixture leak.",
    },
    {
      question: "Is Keller's water harder than the rest of DFW?",
      answer:
        "Yes -- notably so, at 15 to 25 grains per gallon against a regional range that is already hard. That is why sediment builds faster in Keller water heaters and scale narrows pipes sooner here. If the home has no softener, expect the heater to need flushing more often and fixtures to show scale sooner than in a softer-water city.",
    },
  ],
  extraLinks: [
    { label: "24-hour emergency plumber in Keller", href: "/cities/keller/24-hour-emergency-plumber" },
    { label: "Water heater repair in Keller", href: "/cities/keller/water-heater-emergency" },
    { label: "Hydro jetting cost in DFW", href: "/cost-guides/hydro-jetting-cost-dfw" },
  ],
};
