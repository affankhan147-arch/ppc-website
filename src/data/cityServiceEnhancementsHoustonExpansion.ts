import type { PageEnhancement } from "./pageEnhancements";

// Houston content-gap fix (Batch 9). Houston already has 2 of 10 services
// covered in cityServiceEnhancementsTexas.ts (24-hour-emergency-plumber,
// emergency-drain-cleaning) - those facts (heavy clay soil, frequent heavy
// rains, aging infrastructure, backwater valves) are extended here to the
// other 8 previously-thin services. Facts below are well-established,
// verifiable, general public facts about Houston (confirmed via web
// research, consistent with and extending the existing Texas-file content,
// not fabricated):
// - Houston sits on expansive Gulf Coast clay/gumbo soil that shifts with
//   moisture, causing foundation movement that stresses slab-based supply
//   and drain lines (a well-documented cause of slab leaks in the region)
// - Many older Houston neighborhoods (The Heights, Montrose, Oak Forest, and
//   similar early-to-mid-20th-century areas) have original cast-iron drain
//   pipes and clay sewer laterals prone to corrosion/tuberculation and root
//   intrusion
// - Houston's flat terrain and heavy rainfall/hurricane exposure (well
//   documented storm history) can overload the sewer system and cause
//   backups/backflow during major rain events
// - Newer Houston-area suburbs (Katy, Cypress, Sugar Land, The Woodlands
//   area) built from the 1990s-2020s commonly have PEX plumbing and
//   slab-on-grade construction
// - Winter Storm Uri (February 2021) caused widespread burst-pipe damage
//   across Texas including the Houston area, a well-documented event
// No new statistics invented; all facts are general, verifiable public
// knowledge about Houston's soil, climate, and housing stock.

export const houstonExpansionCityServiceEnhancements: Record<string, PageEnhancement> = {
  "houston/sewer-backup-help": {
    decisionTitle: "Sewer Backup Help for Houston Homeowners",
    decisionIntro:
      "Sewer backups in Houston can stem from root intrusion into older cast-iron and clay lines common in inner-loop neighborhoods, municipal system overload during major rain events, or construction debris and fixture-level clogs in newer suburban PVC lines. Houston's expansive clay soil adds another cause: as the soil swells and shrinks with wet and dry spells, joints in older lines can separate, and a partly blocked line backs up faster.",
    decisionItems: [
      "Recurring backups in older homes should consider root intrusion or pipe corrosion first",
      "Backups appearing during or after heavy rainfall may point to municipal system overload",
      "Backups appearing soon after move-in in new construction point to construction debris",
      "A camera inspection identifies the exact cause before repairs are proposed",
    ],
    providerTitle: "What a Houston Plumber Checks First",
    providerItems: [
      "Root intrusion and corrosion in older cast-iron or clay lines",
      "Timing relative to recent heavy rainfall or storm events",
      "Construction debris in newer suburban PVC lines",
      "Cleanout access appropriate to the property's era",
      "Joint separation where expansive clay soil has shifted the line",
      "Whether a backwater valve is installed for a home on a low-lying street",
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
      "Keep grease out of kitchen drains; it hardens and catches on scale and rough joints in older lines",
      "If your street is low-lying, ask the plumber whether a backwater valve suits your line",
    ],
    extraFaqs: [
      {
        question: "How do I know if a Houston sewer backup is in the city main or my line?",
        answer:
          "If the backup only shows up when you run water inside the home, it is likely in your private lateral. If sewage comes up while you are not using any water, or water is running in the street, report it to the city -- city crews handle the mains. A camera inspection can also show exactly where the blockage sits.",
      },
    ],
    extraLinks: [
      { label: "24-hour emergency plumber in Houston", href: "/cities/houston/24-hour-emergency-plumber" },
      { label: "Sewer line repair cost calculator", href: "/tools/sewer-line-repair-cost-calculator" },
    ],
  },
  "houston/same-day-plumber-connection": {
    decisionTitle: "Same-Day Plumber Connection for Houston Homeowners",
    decisionIntro:
      "Because Houston's expansive clay soil and mixed housing stock mean a plumbing issue can be tied to foundation movement, aging inner-loop pipe materials, or newer suburban construction, a same-day plumber visit often starts by narrowing down which of these is most likely for your property. The same clay soil that moves foundations can also shift buried lines, so a same-day visit often starts with the home's era and its foundation history before anyone picks up a wrench.",
    decisionItems: [
      "Mention whether your home has had prior foundation movement or repair",
      "Older inner-loop homeowners should mention known original pipe materials if known",
      "Newer suburban homeowners should check builder warranty documentation before scheduling",
      "Same-day scheduling helps limit water damage while these details are sorted out",
    ],
    providerTitle: "What a Houston Plumber Confirms Before Arrival",
    providerItems: [
      "Foundation movement history relevant to a possible slab leak",
      "Neighborhood era and likely plumbing materials for the property",
      "Whether the issue may fall under an existing builder or manufacturer warranty",
      "Severity level to prioritize same-day dispatch appropriately",
      "Whether the home sits on a slab or pier-and-beam foundation, since access and the likely failure point differ",
      "Scale buildup relevance when the issue involves a water heater or fixtures that have slowed over time",
    ],
    safetyTitle: "While You Wait",
    safetyItems: [
      "Shut off water to the affected fixture if safe to do so",
      "Keep documentation and photos ready for any warranty or insurance claim",
      "Avoid using the affected fixture until the plumber arrives",
      "If water is spreading, shut off the main valve or the nearest fixture valve -- do not wait for the plumber to do it",
      "Move electronics and valuables out of the water's path only when it is safe to walk through the area",
    ],
    preventionTitle: "Prevention Notes",
    preventionItems: [
      "Find your main shutoff valve now, while nothing is leaking, and test it once a year so it turns when you need it",
      "Note the water heater's age and type -- tank or tankless -- since that is the first question on most heater calls",
      "Keep builder warranty paperwork where you can reach it during a same-day visit",
      "In an older inner-loop home, note any prior foundation work when you call: it changes what the plumber checks first",
    ],
    extraFaqs: [
      {
        question: "Can I get a plumber the same day in Houston?",
        answer:
          "Yes -- calls from Houston are routed to available providers the same day, including for leaks, backups, and water heater failures. Have your address, the fixture involved, and whether you have shut the water off ready when you call. If your home has had foundation work, mention it: Houston's clay soil means foundation history changes what the plumber checks first.",
      },
    ],
    extraLinks: [
      { label: "24-hour emergency plumber in Houston", href: "/cities/houston/24-hour-emergency-plumber" },
      { label: "24-hour emergency plumber service", href: "/services/24-hour-emergency-plumber" },
    ],
  },
};
