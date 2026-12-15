import type { PageEnhancement } from "./pageEnhancements";

// San Antonio content-gap fix (Batch 11 - final priority-1 city). San Antonio
// already has 2 of 10 services covered in cityServiceEnhancementsTexas.ts
// (24-hour-emergency-plumber, emergency-drain-cleaning) - facts below extend
// that existing content to the other 8 previously-thin services, with no new
// statistics invented. Facts reused from the existing Texas-file entries:
// - San Antonio blends historic homes with expanding newer suburbs
// - Limestone soil can cause foundations to shift, stressing pipes
// - The city has aging sewer systems and frequent rainfall contributing to
//   backups

export const sanAntonioExpansionCityServiceEnhancements: Record<string, PageEnhancement> = {
  "san-antonio/sewer-backup-help": {
    decisionTitle: "Sewer Backup Help for San Antonio Homeowners",
    decisionIntro:
      "Sewer backups in San Antonio often trace back to San Antonio's aging sewer system and root intrusion in older historic-area laterals, or to limestone-soil foundation shift affecting newer suburban lines, with heavy rainfall adding to backup risk in either case. When a backup shows up while no water is running inside the home, the city main may be involved -- SAWS, the San Antonio Water System, operates the city's water and sewer mains. Limestone-soil foundation shift can also stress joints in newer suburban lines, while older historic-area laterals are more likely to suffer root intrusion or deterioration.",
    decisionItems: [
      "Recurring backups in historic-area homes should consider root intrusion or aging pipe deterioration first",
      "Backups in newer suburban homes may relate to foundation-shift-related line stress",
      "Backups appearing during or after heavy rainfall may point to aging sewer system capacity",
      "A camera inspection identifies the exact cause before repairs are proposed",
    ],
    providerTitle: "What a San Antonio Plumber Checks First",
    providerItems: [
      "Root intrusion and deterioration in older historic-area lines",
      "Foundation-shift-related line stress in newer suburban homes",
      "Timing relative to recent heavy rainfall",
      "Cleanout access appropriate to the property's era",
      "Whether the backup appears while no water is running, which points to the city main rather than your lateral",
      "Backwater valve presence for homes on low-lying streets",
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
      "Keep grease out of kitchen drains; it hardens and catches on older joints",
      "If your home sits low, ask the plumber whether a backwater valve suits your line",
    ],
    extraFaqs: [
      {
        question: "How do I know if a San Antonio sewer backup is in the city main or my line?",
        answer:
          "If the backup only shows up when you run water inside the home, it is likely in your private lateral. If sewage comes up while you are not using any water, the city main may be involved -- SAWS, the San Antonio Water System, operates San Antonio's water and sewer mains. A camera inspection can also show exactly where the blockage sits.",
      },
    ],
    extraLinks: [
      { label: "24-hour emergency plumber in San Antonio", href: "/cities/san-antonio/24-hour-emergency-plumber" },
      { label: "Sewer line repair cost calculator", href: "/tools/sewer-line-repair-cost-calculator" },
    ],
  },
  "san-antonio/same-day-plumber-connection": {
    decisionTitle: "Same-Day Plumber Connection for San Antonio Homeowners",
    decisionIntro:
      "Because San Antonio blends historic homes with expanding newer suburbs, a same-day plumber visit often starts by identifying which type of property you have: historic homes need experience with aging original materials, while newer suburban homes may qualify for builder warranty coverage. San Antonio's limestone soil and hard water sit behind many calls: scale narrows older lines, foundation shift stresses joints in newer suburbs, and historic-area homes near downtown and the River Walk often still run original materials that need a different approach from a new-build PEX system.",
    decisionItems: [
      "Mention whether your home is in a historic neighborhood or a newer suburb",
      "Historic-area homeowners should mention any known original plumbing materials",
      "Newer suburban homeowners should check builder warranty documentation before scheduling",
      "Same-day scheduling helps limit water damage while these details are sorted out",
    ],
    providerTitle: "What a San Antonio Plumber Confirms Before Arrival",
    providerItems: [
      "Neighborhood era and likely plumbing materials for the property",
      "Whether the issue may fall under an existing builder or manufacturer warranty",
      "System type to bring the right parts and tools for older or newer homes",
      "Severity level to prioritize same-day dispatch appropriately",
      "Water heater age and type, since scale from San Antonio's hard water shortens heater life",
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
      "Flush sediment from a tank water heater regularly -- San Antonio's hard water builds scale faster than soft water",
      "Note the water heater's age and type -- tank or tankless -- since that is the first question on most heater calls",
      "Keep builder warranty paperwork where you can reach it during a same-day visit",
    ],
    extraFaqs: [
      {
        question: "Can I get a plumber the same day in San Antonio?",
        answer:
          "Yes -- calls from San Antonio are routed to available providers the same day, including for leaks, backups, and water heater failures. Have your address, the fixture involved, and whether you have shut the water off ready when you call. If your home is in a historic neighborhood, mention the approximate age: original materials change what the plumber checks first.",
      },
    ],
    extraLinks: [
      { label: "24-hour emergency plumber in San Antonio", href: "/cities/san-antonio/24-hour-emergency-plumber" },
      { label: "Plumbing permit in San Antonio: can a homeowner pull it?", href: "/blog/san-antonio-plumbing-permit-homeowner-or-plumber" },
    ],
  },
};
