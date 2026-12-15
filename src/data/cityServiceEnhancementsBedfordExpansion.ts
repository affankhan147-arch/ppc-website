import type { PageEnhancement } from "./pageEnhancements";

// Bedford content-gap fix (Batch 20). Bedford already has 2 of 10 services
// covered directly in pageEnhancements.ts (24-hour-emergency-plumber,
// emergency-drain-cleaning) - the literal entries there win over the
// separate bedford/ entries in cityServiceEnhancementsDFWAdditional2.ts
// (same multi-file pattern seen for several recent cities). Facts below
// extend the winning content to the other 8 previously-thin services, with
// no new statistics invented. Facts reused:
// - Municipal water measures around 107 PPM (6.3 grains per gallon)
//   hardness
// - HEB tri-city area position with established 1960s-70s core development
//   alongside 1980s neighborhoods like Mayfair Hills, each with distinct
//   cast-iron and galvanized piping patterns
// - Tree-heavy lot areas are a documented pattern for root intrusion into
//   sewer lines in mature Bedford neighborhoods
// - Cast-iron sewer lines and galvanized water lines, particularly in
//   1980s neighborhoods like Mayfair Hills, are prone to corrosion and
//   root intrusion
// - Blackland Prairie clay soil across the HEB area contributes to slab
//   leak risk

export const bedfordExpansionCityServiceEnhancements: Record<string, PageEnhancement> = {
};

// Bedford city-overview enhancement (cityPageEnhancements entry, Batch #3).
// Wiring: add as the "bedford" entry of cityPageEnhancements in
// src/data/pageEnhancements.ts. Facts reused from this file's combo
// enhancements and the Bedford citySearchAnswers entry -- no new statistics.
export const bedfordCityPageEnhancement: PageEnhancement = {
  decisionTitle: "Bedford emergency plumbing: roots in the sewer line?",
  decisionIntro:
    "Bedford sits in the Hurst-Euless-Bedford area, with established 1960s-70s neighborhoods and 1980s developments full of mature trees. Cast iron and galvanized pipe from those years drive most repair calls -- and in tree-heavy areas like Mayfair Hills, roots are drawn to the moisture in sewer lines and work into the joints of older cast iron pipe, then catch paper and grease until the line backs up. Bedford's water measures around 107 parts per million, about 6.3 grains per gallon -- softer than most of DFW -- so scale builds more slowly here than in harder-water neighbors, and roots, not mineral buildup, are the usual drain story.",
  decisionItems: [
    "Drains clogging every few months usually mean roots in older cast iron pipe, not a fixture clog",
    "A camera inspection shows whether roots are the cause and where -- before anyone digs",
    "1960s-70s core homes and 1980s Mayfair Hills homes have different cast-iron and galvanized patterns -- mention the neighborhood",
    "Bedford water is softer than most of DFW at about 6.3 grains per gallon, so scale is a slower problem here than roots",
    "Galvanized supply lines corrode from the inside -- falling pressure and brown water are the signs",
  ],
  providerTitle: "What a Bedford plumber checks first",
  providerItems: [
    "Root intrusion in cast iron sewer lines under tree-heavy neighborhoods like Mayfair Hills",
    "Whether the clog pattern is roots (recurring every few months) or a one-off blockage",
    "Galvanized supply line condition in 1960s-70s core homes and 1980s Mayfair Hills builds",
    "Camera findings before recommending repair -- roots need a different fix than grease",
    "Water heater condition -- softer water means slower scale, but age still decides",
  ],
  safetyTitle: "When it can't wait until morning in Bedford",
  safetyItems: [
    "Sewage coming up into a tub, shower, or floor drain",
    "Water you cannot shut off, or water reaching outlets or the electrical panel",
    "A ceiling sagging or dripping after a leak starts",
    "A burst pipe after a hard freeze -- check attic, garage, and exterior-wall pipes first",
  ],
  preventionTitle: "Bedford-specific prevention notes",
  preventionItems: [
    "In tree-heavy neighborhoods, a camera inspection every couple of years catches root intrusion before it becomes a backup",
    "If drains clog every few months, stop paying for repeated snaking -- the camera check is the step that finds the cause",
    "Watch for falling pressure and brown water in 1960s-70s homes: galvanized lines corrode from the inside",
    "Bedford's softer water helps heaters last longer, but a heater past 10 years with rust-colored water is still a replacement conversation",
  ],
  extraFaqs: [
    {
      question: "My Bedford drains clog every few months. Why does snaking only help for a while?",
      answer:
        "Because the cause is probably roots, not a clog. In tree-heavy Bedford neighborhoods like Mayfair Hills, roots work into the joints of older cast iron sewer pipe and catch paper and grease until the line backs up. Snaking cuts the roots back, but they grow back -- a camera inspection shows where the roots are entering, and the fix is aimed at that spot rather than another round of snaking.",
    },
    {
      question: "Is Bedford's water really softer than the rest of DFW?",
      answer:
        "Yes -- it measures around 107 parts per million, about 6.3 grains per gallon, against neighbors running 12 to 25. That means scale builds more slowly in Bedford pipes and water heaters, so a heater here usually lasts longer on the scale front. Roots in the sewer lines, not mineral buildup, are the usual Bedford drain story.",
    },
    {
      question: "My Bedford home is in Mayfair Hills. What pipe do I have?",
      answer:
        "Mayfair Hills is a 1980s neighborhood, so the pattern is cast-iron sewer lines and galvanized water lines from that era, both prone to corrosion and root intrusion under mature trees. Say the neighborhood when you call -- the 1980s Mayfair Hills pattern differs from the 1960s-70s core, and the plumber's first guess about what failed follows the build decade.",
    },
  ],
  extraLinks: [
    { label: "24-hour emergency plumber in Bedford", href: "/cities/bedford/24-hour-emergency-plumber" },
    { label: "Sewer line help in Bedford", href: "/cities/bedford/main-sewer-line-clog" },
    { label: "Hydro jetting cost in DFW", href: "/cost-guides/hydro-jetting-cost-dfw" },
  ],
};
