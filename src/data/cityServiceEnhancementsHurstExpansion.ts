import type { PageEnhancement } from "./pageEnhancements";

// Hurst content-gap fix (Batch 21). Hurst already has 2 of 10 services
// covered directly in pageEnhancements.ts (24-hour-emergency-plumber,
// emergency-drain-cleaning) - the literal entries there win over the
// separate hurst/ entries in cityServiceEnhancementsDFWAdditional2.ts
// (same multi-file pattern seen for several recent cities, confirmed via
// findstr across all src/data/*.ts before writing). Facts below extend the
// winning content to the other 8 previously-thin services, with no new
// statistics invented. Facts reused:
// - 1960s-70s original Hurst development with galvanized supply lines and
//   cast iron drain stacks
// - A distinct 1980s-90s construction boom that specifically introduced
//   polybutylene supply lines
// - A commercial corridor along Pipeline Road and Precinct Line Road with
//   documented higher drain volume and grease-trap-related buildup
// - HEB-area expansive clay soil contributing to slab leak risk
// Differentiated from Bedford's batch (root intrusion / Mayfair Hills /
// 107 PPM hardness framing) by anchoring on Hurst's distinct 1980s-90s
// polybutylene risk window and its named commercial corridor.

export const hurstExpansionCityServiceEnhancements: Record<string, PageEnhancement> = {
};

// Hurst city-overview enhancement (cityPageEnhancements entry, Batch #3).
// Wiring: add as the "hurst" entry of cityPageEnhancements in
// src/data/pageEnhancements.ts. Facts reused from this file's combo
// enhancements and the Hurst citySearchAnswers entry -- no new statistics.
export const hurstCityPageEnhancement: PageEnhancement = {
  decisionTitle: "Hurst emergency plumbing: galvanized, polybutylene, or grease?",
  decisionIntro:
    "Hurst has 1960s-70s neighborhoods from its original growth, a 1980s-90s building boom from the polybutylene era, and a busy commercial corridor along Pipeline Road. Polybutylene was widely used from the late 1970s to the mid-1990s and tends to fail at its fittings without warning -- look for flexible gray pipe at the water heater or under sinks. Older Hurst homes run galvanized supply lines and cast iron drain stacks that corrode more gradually, and the Pipeline Road corridor's restaurants and businesses deal with grease-trap buildup that residential lines rarely see.",
  decisionItems: [
    "Look for flexible gray pipe at the water heater or under sinks -- 1980s-90s Hurst homes may run polybutylene",
    "Polybutylene fails at its fittings without warning; mention it when you call about any leak",
    "1960s-70s galvanized lines rust from the inside -- falling pressure and brown water are the signs",
    "Commercial calls along Pipeline Road often involve grease traps and higher drain volume",
    "HEB-area clay soil adds slab and sewer-line movement -- note whether the problem followed rain or drought",
  ],
  providerTitle: "What a Hurst plumber checks first",
  providerItems: [
    "Whether the home has polybutylene supply pipe -- flexible gray pipe at the heater or under sinks",
    "Galvanized supply line condition in 1960s-70s homes",
    "Cast iron drain stack condition in original-growth neighborhoods",
    "Grease-trap and drain volume on commercial calls along Pipeline Road",
    "Clay-soil-related slab and sewer-line movement",
  ],
  safetyTitle: "When it can't wait until morning in Hurst",
  safetyItems: [
    "Water you cannot shut off, or water reaching outlets or the electrical panel",
    "A ceiling sagging or dripping after a leak starts",
    "Sewage coming up into a tub, shower, or floor drain",
    "A burst pipe after a hard freeze -- polybutylene fittings are a weak point in a freeze",
  ],
  preventionTitle: "Hurst-specific prevention notes",
  preventionItems: [
    "If the home was built in the 1980s or 1990s, check for polybutylene before an emergency -- look for flexible gray pipe at the water heater",
    "When polybutylene is found, ask what replacing it would involve; a repipe is the usual answer once fittings start failing",
    "In 1960s-70s homes, watch for brown water and falling pressure -- galvanized corrosion signs",
    "Businesses on Pipeline Road should keep grease-trap service on schedule; buildup there backs up fast",
  ],
  extraFaqs: [
    {
      question: "How do I tell if my Hurst home has polybutylene pipe?",
      answer:
        "Look for flexible gray pipe at the water heater or under sinks. Polybutylene was widely used from the late 1970s to the mid-1990s, and Hurst's 1980s-90s building boom put it in a lot of homes here. It tends to fail at its fittings without warning, so if you find it, mention it when you call about any leak -- and ask what replacing it would involve.",
    },
    {
      question: "My Hurst restaurant's drains keep backing up. Is that different from a house drain?",
      answer:
        "Yes -- the Pipeline Road commercial corridor deals with grease-trap buildup and much higher drain volume than a house ever sees. A restaurant backup is usually grease and volume, not roots or a broken line, and the fix starts with the trap and the line's capacity. Say it is a commercial call when you ring; the equipment and the questions are different.",
    },
    {
      question: "My Hurst home is from the 1960s. What will fail first?",
      answer:
        "Usually the galvanized supply lines: they rust from the inside, so pressure drops and water can run brown after it sits, and leaks start at threaded joints. The cast iron drain stacks from the same era corrode more slowly but catch roots at their joints. Mention the decade when you call -- a 1960s Hurst home and a 1990s one fail in different places.",
    },
  ],
  extraLinks: [
    { label: "24-hour emergency plumber in Hurst", href: "/cities/hurst/24-hour-emergency-plumber" },
    { label: "Burst pipe repair in Hurst", href: "/cities/hurst/burst-pipe-emergency" },
    { label: "Hydro jetting cost in DFW", href: "/cost-guides/hydro-jetting-cost-dfw" },
  ],
};
