import type { PageEnhancement } from "./pageEnhancements";

// Austin content-gap fix (Batch 10). Austin already has 2 of 10 services
// covered in cityServiceEnhancementsTexas.ts (24-hour-emergency-plumber,
// emergency-drain-cleaning) - facts below extend that existing content to
// the other 8 previously-thin services, with no new statistics invented.
// Facts reused from the existing Texas-file entries:
// - Austin's rapid growth means a mix of older homes with outdated plumbing
//   and new construction with unfamiliar systems
// - Austin's limestone bedrock and hard water lead to mineral buildup in
//   pipes, a common cause of frequent clogs
// - New development strains the city's drainage systems

export const austinExpansionCityServiceEnhancements: Record<string, PageEnhancement> = {
  "austin/sewer-backup-help": {
    decisionTitle: "Sewer Backup Help for Austin Homeowners",
    decisionIntro:
      "Sewer backups in Austin often stem from mineral scale buildup and root intrusion in older neighborhood lines, or from new development straining the city's drainage system in rapidly growing areas, and hard water conditions can accelerate scale buildup in either case. Austin sits on the same limestone belt as San Antonio, so foundation shift can stress joints in newer lines, and the city's hard water leaves mineral scale inside older pipes, narrowing them until a partial blockage becomes a backup.",
    decisionItems: [
      "Recurring backups in older homes should consider mineral scale or root intrusion first",
      "Backups in newer developments may point to a drainage system still adjusting to rapid growth",
      "A camera inspection identifies the exact cause before repairs are proposed",
      "A water softener can help reduce future mineral-related buildup",
    ],
    providerTitle: "What an Austin Plumber Checks First",
    providerItems: [
      "Mineral scale buildup and root intrusion in older lines",
      "Drainage system capacity issues in newer developments",
      "Pipe material differences between older and newer neighborhoods",
      "Cleanout access appropriate to the property's era",
      "Limestone-soil foundation shift effects on line joints in newer homes",
      "Whether the property is on city sewer or septic, and where the line runs",
    ],
    safetyTitle: "Sewage Backup Safety",
    safetyItems: [
      "Avoid using water in the home until the backup is cleared",
      "Stay away from contact with backed-up wastewater",
      "Ventilate the area if sewer gas odor is present",
      "Do not run the washing machine or dishwasher during a backup -- both push more water into a line that is already full",
      "Keep children and pets out of rooms where sewage has reached the floor",
    ],
    preventionTitle: "Reducing Repeat Backups",
    preventionItems: [
      "Do not flush wipes, even ones labelled flushable -- they catch on older joints and roots",
      "Have the line camera-inspected after a second backup in a year, rather than paying for a third clearing",
      "Consider a water softener if scale keeps narrowing lines -- Austin's hard water is the quiet cause behind many repeat clogs",
      "Keep grease out of kitchen drains; it hardens and catches on scale in older lines",
    ],
    extraFaqs: [
      {
        question: "Why does my Austin sewer line keep backing up?",
        answer:
          "A backup that returns after a clearing usually has a cause the clearing did not remove: mineral scale from Austin's hard water narrowing an older line, root intrusion, or a joint stressed by limestone-soil foundation shift. A camera inspection shows which one it is before anyone proposes a bigger repair.",
      },
    ],
    extraLinks: [
      { label: "24-hour emergency plumber in Austin", href: "/cities/austin/24-hour-emergency-plumber" },
      { label: "Emergency drain cleaning in Austin", href: "/cities/austin/emergency-drain-cleaning" },
      { label: "Sewer line repair cost calculator", href: "/tools/sewer-line-repair-cost-calculator" },
    ],
  },
  "austin/same-day-plumber-connection": {
    decisionTitle: "Same-Day Plumber Connection for Austin Homeowners",
    decisionIntro:
      "Because Austin's housing mixes older homes with outdated plumbing and rapidly built newer construction, a same-day plumber visit often starts by narrowing down whether your issue relates to aging original materials, hard water mineral buildup, or a newer system still under warranty. Austin's limestone soil and hard water sit behind many of the calls: scale narrows older lines, foundation shift stresses joints in newer ones, and the housing mix runs from older central homes with original materials to rapidly built newer construction still under warranty.",
    decisionItems: [
      "Mention whether your home has older, original plumbing or newer installed systems",
      "Note if you've noticed mineral buildup or scale on fixtures",
      "Newer construction homeowners should check builder warranty documentation before scheduling",
      "Same-day scheduling helps limit water damage while these details are sorted out",
    ],
    providerTitle: "What an Austin Plumber Confirms Before Arrival",
    providerItems: [
      "Home age and likely plumbing materials",
      "Hard water scale buildup relevant to the issue",
      "Whether the issue may fall under an existing builder or manufacturer warranty",
      "Severity level to prioritize same-day dispatch appropriately",
      "Water heater age and type, since scale from Austin's hard water shortens heater life",
      "Whether the home is on city water and sewer or a private well and septic, which changes the diagnosis",
    ],
    safetyTitle: "While You Wait",
    safetyItems: [
      "Shut off water to the affected fixture if safe to do so",
      "Keep documentation and photos ready for any warranty claim",
      "Avoid using the affected fixture until the plumber arrives",
      "If water is spreading, shut off the main valve or the nearest fixture valve -- do not wait for the plumber to do it",
      "Move electronics and valuables out of the water's path only when it is safe to walk through the area",
    ],
    preventionTitle: "Prevention Notes",
    preventionItems: [
      "Find your main shutoff valve now, while nothing is leaking, and test it once a year so it turns when you need it",
      "Flush sediment from a tank water heater regularly -- Austin's hard water builds scale faster than soft water",
      "Note the water heater's age and type -- tank or tankless -- since that is the first question on most heater calls",
      "Keep builder warranty paperwork where you can reach it during a same-day visit",
    ],
    extraFaqs: [
      {
        question: "Can I get a plumber the same day in Austin?",
        answer:
          "Yes -- calls from Austin are routed to available providers the same day, including for leaks, backups, and water heater failures. Have your address, the fixture involved, and whether you have shut the water off ready when you call. If your home is older, mention the approximate age and whether you have noticed scale on fixtures: both help the plumber arrive with the right approach.",
      },
    ],
    extraLinks: [
      { label: "24-hour emergency plumber in Austin", href: "/cities/austin/24-hour-emergency-plumber" },
      { label: "Water heater emergency in Austin", href: "/cities/austin/water-heater-emergency" },
      { label: "Emergency plumber cost in DFW: what changes the price", href: "/guides/dfw-emergency-plumbing-costs" },
    ],
  },
};
