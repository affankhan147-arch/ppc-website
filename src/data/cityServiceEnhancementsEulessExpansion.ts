import type { PageEnhancement } from "./pageEnhancements";

// Euless content-gap fix (Batch 19). Euless already has 2 of 10 services
// covered directly in pageEnhancements.ts (24-hour-emergency-plumber,
// emergency-drain-cleaning) - the literal entries there win over the
// separate euless/ entries in cityServiceEnhancementsDFWAdditional.ts (same
// multi-file pattern as Grand Prairie, Mesquite, and Grapevine). Facts below
// extend the winning content to the other 8 previously-thin services, with
// no new statistics invented. Facts reused:
// - Euless sits at the geographic center of the Metroplex within the HEB
//   (Hurst-Euless-Bedford) tri-city area
// - Established neighborhoods like Bear Creek have 1960s-70s galvanized
//   piping, while newer developments like Dominion at Bear Creek have PEX
// - Highly expansive Blackland Prairie clay soil across the HEB area
// - Moderate water hardness affects fixtures across all construction eras
// - A notable concentration of 1980s-era multi-family and apartment
//   properties like Enclave at Bear Creek means shared-line drain issues
//   affecting multiple units are a genuinely relevant consideration

export const eulessExpansionCityServiceEnhancements: Record<string, PageEnhancement> = {
  "euless/same-day-plumber-connection": {
    decisionTitle: "Same-Day Plumber Connection for Euless Homeowners",
    decisionIntro:
      "Because Euless mixes established galvanized-era neighborhoods, 1980s-era multi-family properties, and newer PEX-plumbed development, a same-day plumber visit often starts by identifying which category your property falls into so the right diagnostic approach is ready. Euless sits in the HEB area between Dallas and Fort Worth, and its mix runs from established galvanized-era neighborhoods like Bear Creek to 1980s-era multi-family properties and newer PEX-plumbed development, so the first question is usually which category the property falls into.",
    decisionItems: [
      "Mention whether your property is an established neighborhood home, a multi-family unit, or a newer development",
      "Multi-family residents should mention if neighbors report similar issues",
      "Established neighborhood homeowners should mention known galvanized piping if known",
      "Same-day scheduling helps limit water damage while these details are sorted out",
    ],
    providerTitle: "What a Euless Plumber Confirms Before Arrival",
    providerItems: [
      "Property type and construction era",
      "Shared-line considerations for multi-family properties",
      "Whether a re-pipe consultation may be worthwhile alongside the immediate repair",
      "Severity level to prioritize same-day dispatch appropriately",
      "Whether the issue is shared with neighbouring units in a multi-family property",
      "Water heater age and type, since mineral scale from the area's moderate water hardness shortens heater life",
    ],
    safetyTitle: "While You Wait",
    safetyItems: [
      "Shut off water to the affected fixture if safe to do so",
      "Keep documentation and photos ready for any insurance claim",
      "Avoid using the affected fixture until the plumber arrives",
      "If water is spreading, shut off the main valve or the nearest fixture valve -- do not wait for the plumber to do it",
      "Move electronics and valuables out of the water's path only when it is safe to walk through the area",
    ],
    preventionTitle: "Prevention Notes",
    preventionItems: [
      "Find your main shutoff valve now, while nothing is leaking, and test it once a year so it turns when you need it",
      "In a multi-family unit, keep the property manager's emergency number with the plumber's number",
      "Note the water heater's age and type -- tank or tankless -- since that is the first question on most heater calls",
      "If your home still has galvanized supply lines, ask whether a re-pipe consultation is worth having alongside the immediate repair",
    ],
    extraFaqs: [
      {
        question: "Can I get a plumber the same day in Euless?",
        answer:
          "Yes -- calls from Euless are routed to available providers the same day, including for leaks, backups, and water heater failures. Have your address, the fixture involved, and whether you have shut the water off ready when you call. If you live in a multi-family property, say whether neighbours have the same issue: a shared line changes the visit.",
      },
    ],
    extraLinks: [
      { label: "24-hour emergency plumber in Euless", href: "/cities/euless/24-hour-emergency-plumber" },
      { label: "Water heater emergency in Euless", href: "/cities/euless/water-heater-emergency" },
      { label: "Emergency plumber cost in DFW: what changes the price", href: "/guides/dfw-emergency-plumbing-costs" },
    ],
  },
};

// Euless city-overview enhancement (cityPageEnhancements entry, Batch #3).
// Wiring: add as the "euless" entry of cityPageEnhancements in
// src/data/pageEnhancements.ts. Facts reused from this file's combo
// enhancements and the Euless citySearchAnswers entry -- no new statistics.
export const eulessCityPageEnhancement: PageEnhancement = {
  decisionTitle: "Euless emergency plumbing: house line or shared line?",
  decisionIntro:
    "Euless sits at the geographic center of the Metroplex within the Hurst-Euless-Bedford tri-city area. Established neighborhoods like Bear Creek have 1960s-70s galvanized piping, while newer developments like Dominion at Bear Creek have PEX -- and the city has a notable concentration of 1980s-era multi-family and apartment properties like Enclave at Bear Creek, where drain lines are shared between units. A backup that hits several units at once is a shared-line problem, not a fixture clog, and highly expansive Blackland Prairie clay across the HEB area adds slab and sewer-line movement to the picture.",
  decisionItems: [
    "Say whether the home is a house or an apartment -- shared lines between units change the diagnosis",
    "Bear Creek homes from the 1960s-70s run galvanized pipe past its usual life; newer builds run PEX",
    "A backup hitting several units at once points to the shared line, not one fixture",
    "Galvanized steel rusts from the inside -- falling pressure and brown water are the signs",
    "Blackland Prairie clay movement can shift slab and sewer lines -- note whether the problem followed rain or drought",
  ],
  providerTitle: "What a Euless plumber checks first",
  providerItems: [
    "Whether the drain is shared between units or serves one home",
    "Galvanized pipe condition in 1960s-70s Bear Creek homes",
    "PEX manifold and fitting condition in newer Dominion-era builds",
    "Clay-soil-related slab and sewer-line movement",
    "Whether falling pressure is a galvanized-corrosion pattern or a single fixture",
  ],
  safetyTitle: "When it can't wait until morning in Euless",
  safetyItems: [
    "Water you cannot shut off, or water reaching outlets or the electrical panel",
    "Sewage coming up into a tub, shower, or floor drain -- in an apartment, tell the property manager at the same time",
    "A ceiling sagging or dripping after a leak starts",
    "A burst pipe after a hard freeze -- check attic, garage, and exterior-wall pipes first",
  ],
  preventionTitle: "Euless-specific prevention notes",
  preventionItems: [
    "In an apartment or multi-family building, find out whether the drain is shared before an emergency -- the fix may need the property manager, not just a plumber",
    "Bear Creek-era galvanized pipe is past its usual life: watch for brown water and falling pressure",
    "Know where the building shutoff is, not just the unit shutoff -- in a shared-line backup, the unit valve may not stop the water",
    "Clay soil moves with the seasons: watch for new cracks and slow drains appearing together",
  ],
  extraFaqs: [
    {
      question: "My Euless apartment's drain backs up and my neighbor's does too. Whose problem is it?",
      answer:
        "Probably the building's. Euless has a notable concentration of 1980s-era multi-family and apartment properties like Enclave at Bear Creek, where drain lines are shared between units -- a backup hitting several units at once points to the shared line, not your fixture. Tell the property manager at the same time as you call a plumber; the fix may need building access, not just your unit.",
    },
    {
      question: "My Euless home is in Bear Creek. What pipe do I have?",
      answer:
        "Most Bear Creek homes from the 1960s-70s run galvanized steel supply pipe, which rusts from the inside and is past its usual life -- falling pressure and brown water are the signs. Newer Euless developments like Dominion at Bear Creek run PEX instead. Say the neighborhood and era when you call; the plumber's first guess about the pipe follows the build decade.",
    },
    {
      question: "Why do Euless slab leaks come up so often?",
      answer:
        "Blackland Prairie clay. The soil across the Hurst-Euless-Bedford area is highly expansive -- it swells when wet and shrinks when dry, and that movement stresses the lines under the slab. A warm spot on the floor, a crack that keeps growing, or a bill that jumps without a visible leak are the early signs; mention them together when you call.",
    },
  ],
  extraLinks: [
    { label: "24-hour emergency plumber in Euless", href: "/cities/euless/24-hour-emergency-plumber" },
    { label: "Burst pipe repair in Euless", href: "/cities/euless/burst-pipe-emergency" },
    { label: "Hydro jetting cost in DFW", href: "/cost-guides/hydro-jetting-cost-dfw" },
  ],
};
