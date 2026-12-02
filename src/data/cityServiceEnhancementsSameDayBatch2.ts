import type { PageEnhancement } from "./pageEnhancements";

// Same-day-plumber-connection content-depth expansion, Batch 2 (H-3 / H-4).
// Deepens the 3 thinnest REMAINING same-day-plumber-connection combos on the
// entire site from the 2 Dec 2026 sweep (body words = <main> text before
// "Frequently asked questions" or literal "Official resources", Method B).
// Combos covered (current body words in brackets):
// - southlake/same-day-plumber-connection [489]
// - grand-prairie/same-day-plumber-connection [490]
// - richardson/same-day-plumber-connection [493]
// Each entry below is COMPLETE (all fields), so on wiring it replaces the
// thinner Batch 15 / 16 / 23 entry for the same key. Same-day is ONE service,
// so the differentiation comes from each city's own housing stock, soil,
// water, neighbourhoods and shutoff facts -- not from rewording the same
// service paragraph three times.
// Keywords woven in naturally (Semrush Classic, US, KD 0-15%, I/C/T only,
// ~/workspace/plumbinghands/semrush-classic-final-2026-11-27.md):
// - southlake: 24 hour plumber (22,200/mo, KD 13%, C -- ALREADY RANKS #14,
//   push up, do not newly target) + emergency plumbing services (90,500/mo,
//   KD 15%, C)
// - grand-prairie: 24 hour plumbing (12,100/mo, KD 15%, C) + emergency
//   plumbing service (4,400/mo, KD 11%, C)
// - richardson: emergency plumbing services (90,500/mo, KD 15%, C) + 24 hour
//   plumber (22,200/mo, KD 13%, C -- already ranks #14)
// No location-intent phrasing anywhere. No navigational or explicit/adult keywords.
// Facts used below are grounded in the repo's own data only -- nothing
// invented, no prices, no statistics, no addresses, no permit fees:
// - src/data/cities.ts (master): Southlake, Tarrant County, "Southlake homes
//   and nearby northeast Tarrant County areas"; Grand Prairie, Dallas,
//   Tarrant, and Ellis counties, "Grand Prairie neighborhoods between Dallas
//   and Arlington"; Richardson, Dallas and Collin counties, "Richardson homes
//   and business corridors north of Dallas".
// - src/data/cityServiceEnhancementsSouthlakeExpansion.ts (Batch 23, master):
//   larger custom and estate homes with more fixtures, multiple water heaters
//   and multi-zone plumbing systems; notably hard regional water, 15 to 25
//   grains per gallon (shared with nearby Keller); documented gas line
//   capacity considerations tied to the broader Keller/Southlake
//   outdoor-kitchen and appliance boom; extended drain runs and multiple
//   bathroom wings typical of larger custom-built properties.
// - src/data/cityServiceEnhancementsGrandPrairieExpansion.ts (Batch 16,
//   master): Grand Prairie sits partly within the Trinity River and Johnson
//   Creek floodplain zones, so heavy-storm groundwater pressure is a genuine
//   factor here; the city's rapid growth spans several distinct
//   plumbing-material generations; Blackland Prairie clay soil contributes to
//   slab leak risk; cast-iron drain lines from the 1950s-1970s era are common
//   in older sections of the city.
// - src/data/cityServiceEnhancementsRichardsonExpansion.ts (Batch 15,
//   master): residential development peaked between the 1960s and 1980s
//   (median home age around 45 years), meaning most homes were originally
//   plumbed with galvanized steel supply lines now well past typical service
//   life; discolored (orange/brown) water signals advanced corrosion; the
//   Telecom Corridor area has a notably higher density of apartments and
//   multi-family housing than neighboring cities, where shared drain lines
//   behave differently than a standalone home's plumbing; NTMWD municipal
//   water is on the harder side for the region, causing mineral scale buildup
//   that narrows pipes and accelerates fixture wear; clay-soil-related slab
//   leak risk given seasonal foundation movement.
// - src/data/citySearchAnswers.ts (master): Southlake -- many homes are
//   larger custom builds with more bathrooms, longer pipe runs and more than
//   one water heater, on the same hard North Texas water as nearby Keller;
//   each heater usually serves one wing or floor, and a leak upstairs can
//   travel a long way before it shows. Grand Prairie -- homes near the Trinity
//   River and Johnson Creek floodplains can see higher groundwater during big
//   storms, and that water can seep into cracked or older sewer lines and
//   overload them; if drains back up only when it pours, ask for a camera
//   inspection once the line is clear; 24 hour plumber requests are routed at
//   any hour, on both the Dallas County and Tarrant County sides of the city,
//   and callers should give their exact address and cross street up front and
//   ask for the after-hours fee before anyone drives out. Richardson -- turn
//   the oval valve behind an overflowing toilet clockwise until it stops; it
//   becomes an emergency when water keeps coming after the valve is shut, when
//   the tub or shower fills at the same time, or when the water is sewage; 24
//   hour plumber calls are routed at any hour including nights, weekends and
//   holidays, and callers should ask for the after-hours dispatch fee and a
//   realistic arrival window before agreeing to a visit; one slow sink is
//   usually a local clog, while two or more fixtures backing up together, or
//   gurgling from another drain as one empties, means the blockage is further
//   down the shared line.
// - src/data/waterHardness.ts (master): NO Southlake, Grand Prairie or
//   Richardson entry exists, so no city-specific grains-per-gallon figure is
//   stated for Grand Prairie or Richardson anywhere below; the Southlake
//   15-25 gpg figure is the one already carried in the repo's own Southlake
//   expansion file, and the DFW regional average of 7-14 gpg is stated only
//   as a regional figure for Grand Prairie.
// GAPS (no fact invented to fill them): no Grand Prairie or Richardson water
// hardness figure exists in the repo, so none is stated for those cities. No
// permit rule or fee exists in the repo for any of these three cities, so no
// permit claim is made. No prices, addresses, testimonials, or named experts
// anywhere. The "main shutoff in the garage, a utility closet, or the meter
// box near the curb" wording is the generic location guidance already used
// across the repo's DFW same-day batch, not a claim about a specific home.
// VERIFICATION: the three current entries were read from GitHub master
// (affankhan147-arch/ppc-website) via the GitHub MCP get_file_contents tool
// and diffed against the local checkout -- all three are identical to master,
// and every fact below is carried forward from them.
// WIRING (post-Sprint-2): in src/data/pageEnhancements.ts, import
// sameDayBatch2CityServiceEnhancements from this file and spread it into
// cityServiceEnhancements AFTER the existing expansion imports, so these
// entries win for their keys.

export const sameDayBatch2CityServiceEnhancements: Record<string, PageEnhancement> = {
  "southlake/same-day-plumber-connection": {
    decisionTitle: "24 Hour Plumber in Southlake, TX — Same-Day Connection",
    decisionIntro:
      "Southlake's larger custom and estate homes change what a same-day call looks like before anyone picks up a wrench. A house here often has multiple water heaters, multi-zone systems, and extended drain runs feeding one main line, so the first job is working out which wing or zone is affected -- each heater usually serves one wing or floor, and a leak upstairs can travel a long way before it shows on the ceiling below. The region's notably hard water, 15 to 25 grains per gallon shared with nearby Keller, adds a second thread: mineral scale narrows pipes and coats fill valves and water heaters, so a sticking valve or a heater losing output is often scale before it is a broken part. And the documented outdoor-kitchen and appliance boom across the Keller and Southlake area means a problem near a recently added gas appliance may be tied to gas line capacity, not just the pipe itself. A 24 hour plumber visit here starts with the zone, the heaters, and any recent appliance additions, because that decides the diagnostic approach and the parts on the truck.",
    decisionItems: [
      "Mention which wing or zone of the home is affected, since larger Southlake homes often have separate drain runs feeding the main line.",
      "Note if your home has multiple water heaters or a multi-zone system -- each heater usually serves one wing or floor.",
      "Ask about gas line capacity assessment if a new outdoor appliance addition may be connected to the problem.",
      "Say whether water is reaching a ceiling below: in a larger home a leak upstairs can travel a long way before it shows.",
    ],
    providerTitle: "What a Southlake plumber confirms before arrival",
    providerItems: [
      "Home size, zone layout, and number of water heaters.",
      "Which specific wing or zone is affected, so the right unit is checked first.",
      "Recent gas appliance additions and possible capacity strain.",
      "Severity level to prioritize same-day dispatch appropriately.",
    ],
    safetyTitle: "When same-day means right now in Southlake",
    safetyItems: [
      "Active water you cannot shut off, or a shutoff valve that will not close.",
      "Sewage coming up through any fixture.",
      "No usable toilet or water in the home.",
      "Water reaching outlets, the electrical panel, or light fixtures -- or water coming through a ceiling below, which can mean the leak started a floor above.",
    ],
    preventionTitle: "Before the next Southlake same-day call",
    preventionItems: [
      "Find your main shutoff valve now, while nothing is leaking: in many Southlake homes it is in the garage, a utility closet, or the meter box near the curb.",
      "With regional water at 15 to 25 grains per gallon, keep up with water heater flushing across all units: scale is what shortens heater life here, and a heater that quits is a same-day call you can often prevent.",
      "If you are adding an outdoor kitchen or pool heater, have the gas line capacity checked as part of the job -- the documented capacity strain across the Keller and Southlake area is a known issue, not a surprise to discover during a leak.",
    ],
    extraFaqs: [
      {
        question: "My Southlake home has two water heaters and only one side of the house has hot water. Which one failed?",
        answer:
          "Notice which bathrooms and fixtures lost hot water, because each heater usually serves one wing or floor. Check that heater's breaker or gas, and look for water at its base. Tell the plumber which areas are affected so they head straight to the right unit, which saves time on a bigger system. If the heater that failed is coated in mineral scale from the region's notably hard water, say so -- scale is a common cause of a heater losing output here.",
      },
      {
        question: "Can I get a 24 hour plumber in Southlake tonight?",
        answer:
          "Yes. Calls from Southlake are routed to providers who take night and weekend work, and emergency plumbing services here are set up for after-hours calls. Have the main shutoff location ready, say which part of the house is affected, and mention whether water is reaching any ceiling below -- in a larger home a leak upstairs can travel a long way before it shows, so close the main first and then check the rooms beneath the leak.",
      },
      {
        question: "Why does hard water matter for a same-day call in Southlake?",
        answer:
          "Southlake shares the region's notably hard water with nearby Keller, at 15 to 25 grains per gallon. That mineral load narrows pipes, coats fill valves so they stick, and builds scale inside water heaters faster than in softer-water cities. A toilet valve that will not close, a faucet losing pressure, or a heater making less hot water is often scale here, and mentioning it helps the plumber bring the right approach.",
      },
    ],
    extraLinks: [
      { label: "24-hour emergency plumber in Southlake", href: "/cities/southlake/24-hour-emergency-plumber" },
      { label: "Water heater emergency in Southlake", href: "/cities/southlake/water-heater-emergency" },
      { label: "Water hardness by city: what it does to your water heater", href: "/blog/dfw-water-hardness-by-city-what-it-does-to-your-water-heater" },
    ],
  },

  "grand-prairie/same-day-plumber-connection": {
    decisionTitle: "24 Hour Plumber in Grand Prairie, TX — Same-Day Connection",
    decisionIntro:
      "Grand Prairie is a city of several plumbing generations at once, spread across Dallas, Tarrant, and Ellis counties, and a same-day visit usually starts by placing your home on that map. The older 1950s-1970s neighbourhoods still run cast-iron drain lines now reaching the age where deterioration shows, while newer growth areas run modern materials where construction debris or an installation issue is the more likely cause. Under everything sits Blackland Prairie clay soil, which shifts with wet and dry spells and adds slab-leak risk to any Grand Prairie home. Then there is the water: parts of the city sit in or near the Trinity River and Johnson Creek floodplain zones, so heavy-storm groundwater pressure is a genuine factor here -- a backup that only appears when it pours may be groundwater seeping into a cracked or older line rather than a clog inside the house. Emergency plumbing service here means sorting era, soil, and storm timing before the repair starts, and 24 hour plumbing help is routed at any hour on both the Dallas County and Tarrant County sides of the city.",
    decisionItems: [
      "Mention your home's approximate construction era when requesting service -- Grand Prairie's growth spans several distinct plumbing-material generations.",
      "Note whether your property is near the Trinity River or Johnson Creek floodplain.",
      "Describe whether recent heavy rain coincided with the issue, since storm groundwater can seep into a cracked or older sewer line.",
      "Give your exact address and cross street up front, so the dispatcher can route the call to the right side of the city.",
    ],
    providerTitle: "What a Grand Prairie plumber confirms before arrival",
    providerItems: [
      "Neighborhood construction era and likely plumbing materials.",
      "Floodplain proximity and recent storm activity.",
      "Whether backflow prevention is already in place.",
      "Severity level to prioritize same-day dispatch appropriately.",
    ],
    safetyTitle: "When same-day means right now in Grand Prairie",
    safetyItems: [
      "Active water you cannot shut off, or a shutoff valve that will not close.",
      "Sewage coming up through any fixture.",
      "No usable toilet or water in the home.",
      "Water reaching outlets, the electrical panel, or light fixtures -- and a backup that arrives during a storm, where you should stop using water until the line is cleared.",
    ],
    preventionTitle: "Before the next Grand Prairie same-day call",
    preventionItems: [
      "Find your main shutoff valve now, while nothing is leaking: in many Grand Prairie homes it is in the garage, a utility closet, or the meter box near the curb.",
      "If your property is near the Trinity River or Johnson Creek floodplain, note whether backups only appear when it pours -- that pattern points to groundwater seeping into a cracked or older line, and a camera inspection once the line is clear shows whether the pipe itself is letting water in.",
      "If a backup returns weeks after a clearing, ask for a camera check rather than a third clearing: in older 1950s-1970s sections, cast-iron deterioration is the more likely cause than a new clog.",
    ],
    extraFaqs: [
      {
        question: "Why does my Grand Prairie sewer back up during heavy rain?",
        answer:
          "Homes near the Trinity River and Johnson Creek floodplains can see higher groundwater during big storms, and that water can seep into cracked or older sewer lines and overload them. If drains back up only when it pours, ask the plumber for a camera inspection once the line is clear, so you know whether the pipe itself is letting water in. Until then, stop using water in the home -- running more water into an overloaded line only makes the backup worse.",
      },
      {
        question: "Is there 24 hour plumbing help in Grand Prairie at night?",
        answer:
          "Yes. Requests from Grand Prairie are routed at any hour, on both the Dallas County and Tarrant County sides of the city. Give your exact address and cross street up front, and ask for the after-hours fee before anyone drives out. Have the fixture involved and whether you have shut the water off ready when you call, so the dispatcher can judge the severity and send the right help first.",
      },
      {
        question: "My Grand Prairie home is from the 1950s-1970s. What plumbing should I watch for?",
        answer:
          "Cast-iron drain lines from that era are common in older sections of the city, and they are now reaching the age where deterioration shows -- a drain that keeps slowing down after a clearing, or a backup that returns within weeks, is the usual sign. Blackland Prairie clay soil adds slab-leak risk on top, since it shifts with wet and dry spells and stresses the lines under the slab. Mention the home's era and any history of foundation movement when you call.",
      },
    ],
    extraLinks: [
      { label: "24-hour emergency plumber in Grand Prairie", href: "/cities/grand-prairie/24-hour-emergency-plumber" },
      { label: "Sewer backup help in Grand Prairie", href: "/cities/grand-prairie/sewer-backup-help" },
      { label: "Emergency plumber cost in DFW: what changes the price", href: "/guides/dfw-emergency-plumbing-costs" },
    ],
  },

  "richardson/same-day-plumber-connection": {
    decisionTitle: "24 Hour Plumber in Richardson, TX — Same-Day Connection",
    decisionIntro:
      "Richardson mixes two kinds of property in one city, and a same-day visit starts by working out which one you are calling from. The older single-family homes come from the residential peak of the 1960s to 1980s, when the median home age sat around 45 years, and most were originally plumbed with galvanized steel supply lines now well past typical service life -- discolored orange or brown water is the warning sign that corrosion is advanced, and a shutoff valve that will not close turns a small overflow into a flood. The other half of the city sits near the Telecom Corridor, where apartments and multi-family housing are notably denser than in neighbouring cities and shared drain lines behave differently from a standalone home's plumbing: when neighbours report the same problem, the blockage is usually in the shared line. NTMWD municipal water, on the harder side for the region, adds mineral scale that narrows pipes and accelerates fixture wear, and clay-soil movement adds slab-leak risk on top. Emergency plumbing services here have to cover both halves, so mention the property type, the home's age, and whether neighbours are affected when you call.",
    decisionItems: [
      "Mention whether your property is an older single-family home or a multi-family unit near the Telecom Corridor.",
      "Note your home's approximate age if known, especially if near the median 45 years.",
      "Multi-family property residents should mention if neighbors report similar issues.",
      "Say whether you have seen discolored orange or brown water -- that signals advanced corrosion on galvanized lines.",
    ],
    providerTitle: "What a Richardson plumber confirms before arrival",
    providerItems: [
      "Property type (single-family or multi-family) and approximate age.",
      "Whether a re-pipe consultation may be worthwhile alongside the immediate repair.",
      "Shared-line considerations for multi-family properties.",
      "Severity level to prioritize same-day dispatch appropriately.",
    ],
    safetyTitle: "When same-day means right now in Richardson",
    safetyItems: [
      "Active water you cannot shut off, or a shutoff valve that will not close.",
      "Sewage coming up through any fixture.",
      "No usable toilet or water in the home.",
      "Water reaching outlets, the electrical panel, or light fixtures.",
    ],
    preventionTitle: "Before the next Richardson same-day call",
    preventionItems: [
      "Test the shutoff valves behind each toilet and at the main supply once a year -- galvanized valves in 1960s-80s homes can seize, and you want to find that out before an emergency.",
      "Find your main shutoff valve now, while nothing is leaking: in many Richardson homes it is in the garage, a utility closet, or the meter box near the curb.",
      "In a multi-family building near the Telecom Corridor, note whether neighboring units report similar issues -- a shared-line problem is fixed differently from a single-unit clog, and the building owner or manager may need to know at once.",
    ],
    extraFaqs: [
      {
        question: "Can I get a 24 hour plumber in Richardson, TX at night or on a weekend?",
        answer:
          "Yes. Calls from Richardson are routed to available providers at any hour, including nights, weekends and holidays. What changes after hours is the price and the wait, so ask for the after-hours dispatch fee and a realistic arrival window before you agree to a visit. Have your address, the fixture involved and whether you have shut the water off ready when you call.",
      },
      {
        question: "My Richardson toilet won't stop overflowing. Is that an emergency plumbing call?",
        answer:
          "First turn the oval valve on the wall behind the toilet clockwise until it stops. If the bowl stops rising, it is a single clog and it can usually wait for daytime. It becomes an emergency when water keeps coming after the valve is shut, when the tub or shower fills at the same time, or when the water is sewage rather than clean tank water. Those point to the main drain line, not the toilet -- and in a Richardson home with galvanized-era plumbing, a valve that will not turn at all is itself a reason to call, since forcing it can snap it.",
      },
      {
        question: "Why does my Richardson drain keep slowing down?",
        answer:
          "In older single-family homes, the usual cause is mineral scale buildup from NTMWD's harder water narrowing pipes over time, especially where galvanized lines are already corroding. In multi-family properties near the Telecom Corridor, a drain that slows at the same time as a neighbour's points to a shared line instead. One slow sink is usually a local clog a plunger or hand snake can clear; two or more fixtures backing up together, or gurgling from another drain as one empties, means the blockage is further down the shared line where household tools do not reach.",
      },
    ],
    extraLinks: [
      { label: "24-hour emergency plumber in Richardson", href: "/cities/richardson/24-hour-emergency-plumber" },
      { label: "Toilet overflow help in Richardson", href: "/cities/richardson/toilet-overflow-emergency" },
      { label: "Emergency plumber cost in DFW: what changes the price", href: "/guides/dfw-emergency-plumbing-costs" },
    ],
  },
};
