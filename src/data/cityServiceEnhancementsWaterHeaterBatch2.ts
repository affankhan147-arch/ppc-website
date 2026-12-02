import type { PageEnhancement } from "./pageEnhancements";

// Water-heater H-3 / H-4 content-depth expansion, Batch 2 (PH H-3/H-4).
// Deepens the 7 weakest REMAINING water-heater-emergency combos from the
// 2 Dec 2026 audit sweep (body words = <main> text before "Frequently
// asked questions" or literal "Official resources", Method B).
// Each entry below is COMPLETE (all fields), so on wiring it replaces the
// thinner expansion-file entry for the same key. Every existing fact from
// those entries is kept; the new depth comes from each city's own housing
// stock, water, soil, and neighbourhood facts -- not from rewording the
// same service paragraph seven times.
// Combos covered (current body words in brackets):
// - euless/water-heater-emergency [518]
// - desoto/water-heater-emergency [520]
// - denton/water-heater-emergency [522]
// - rockwall/water-heater-emergency [522]
// - mesquite/water-heater-emergency [523]
// - grapevine/water-heater-emergency [526]
// - grand-prairie/water-heater-emergency [527]
// Keywords woven in naturally (Semrush Classic, US, KD 0-15%, I/C/T only,
// ~/workspace/plumbinghands/semrush-classic-final-2026-11-27.md):
// - tankless water heater repair -- 18,100/mo, KD 12%, C -- HEADLINE,
//   fully untapped (Rockwall, primary)
// - plumber tankless water heater repair -- 4,400/15%/C (Denton, primary)
// - tankless hot water heater repair -- 1,900/9%/C (Grapevine, primary)
// - emergency water heater repair -- 6,600/3%/C (Euless, primary;
//   secondary in DeSoto, Mesquite, Grand Prairie)
// - water heater repair service -- 2,900/13%/C (Grand Prairie, primary;
//   secondary in Rockwall)
// - gas hot water heater repair -- 4,400/12%/C (DeSoto, primary)
// - electrical water heater repair -- 1,900/0%/C (Mesquite, primary)
// NO proximity-phrase wording anywhere (the excluded phrase is not used).
// No navigational or explicit/adult keywords. No prices, testimonials,
// reviews, addresses, geo-coordinates, opening hours, or named experts
// anywhere.
// Facts used below are grounded in the repo's own data only (master
// 2521c223) -- nothing invented:
// - src/data/cities.ts: Euless, Tarrant County, "Euless and mid-cities
//   neighborhoods"; DeSoto, Dallas County, "DeSoto and nearby Best
//   Southwest communities"; Denton, Denton County, "Denton homes, student
//   housing, and surrounding Denton County areas"; Rockwall, Rockwall
//   County, "Rockwall and Lake Ray Hubbard area homes"; Mesquite, Dallas
//   County, "Mesquite and nearby east Dallas County communities";
//   Grapevine, Tarrant County, "Grapevine homes, lake-area properties, and
//   business areas"; Grand Prairie, Dallas, Tarrant, and Ellis counties,
//   "Grand Prairie neighborhoods between Dallas and Arlington".
// - src/data/waterHardness.ts: Rockwall 12-16 gpg, Very Hard; DFW regional
//   average 7-14 gpg, Hard to Very Hard. No Euless, DeSoto, Denton,
//   Mesquite, Grapevine, or Grand Prairie entry exists in that file, so no
//   grains-per-gallon figure is stated for those six cities below (hard
//   water there is described qualitatively, as the repo's own entries do).
// - src/data/cityServiceEnhancementsEulessExpansion.ts (Batch 19): Euless
//   at the geographic center of the Metroplex in the HEB
//   (Hurst-Euless-Bedford) tri-city area; Bear Creek 1960s-70s galvanized
//   piping; Dominion at Bear Creek newer PEX; Enclave at Bear Creek 1980s
//   multi-family; highly expansive Blackland Prairie clay soil; moderate
//   water hardness across the HEB area.
// - src/data/cityServiceEnhancementsDeSotoExpansion.ts (Batch 31): DeSoto
//   housing concentrated in the 1970s-1999 era; original copper or
//   galvanized supply lines reaching pinhole-leak and corrosion age;
//   discoloration or water-quality changes as a corrosion warning sign;
//   original cast iron sewer lines in older neighbourhoods prone to root
//   intrusion from mature trees; expansive clay soil across southern
//   Dallas County; regional hard water.
// - src/data/cityServiceEnhancementsDentonExpansion.ts (Batch 12): Denton
//   a university town (UNT, Texas Woman's University) with high-turnover
//   rental housing; Oak-Hickory Historic District and other central Denton
//   neighbourhoods (built 1890s-1950s) with original galvanized piping
//   and clay or cast-iron sewer lines; newer developments like Robson
//   Ranch and Rayzor Ranch with harder water contributing to scale
//   buildup; expansive clay soil and slab leak, root intrusion, and
//   soil-shift risk.
// - src/data/cityServiceEnhancementsRockwallExpansion.ts (Batch 27):
//   Rockwall County one of the fastest-growing counties in Texas; newer
//   master-planned communities near Lake Ray Hubbard with modern PEX
//   plumbing versus established neighbourhoods closer to central Rockwall;
//   builder warranty coverage relevant for newer construction; clay-soil
//   slab leak risk common to the broader DFW area.
// - src/data/cityServiceEnhancementsMesquiteExpansion.ts (Batch 17):
//   significant residential construction between 1978 and 1995, the exact
//   window when polybutylene supply pipe was in heavy use; chlorinated
//   municipal water degrades polybutylene from the inside out over time,
//   often failing without much warning; polybutylene almost always gray
//   in DFW-area homes, distinct from PEX (red, blue, or white); older
//   neighbourhoods like Town East Estates (developed 1960s onward) with
//   original cast-iron sewer lines now well past typical service life;
//   moderate water hardness from NTMWD.
// - src/data/cityServiceEnhancementsGrapevineExpansion.ts (Batch 18):
//   housing spans nearly 70 years across three eras: historic downtown
//   (often pre-1980, galvanized pipe and pier-and-beam), lake-area
//   neighbourhoods like Silver Lake and Dove Creek (1980s-90s, copper
//   supply lines), and newer post-2000 developments (PEX supply lines);
//   lake-area homes face accelerated copper pinhole leaks from higher
//   humidity near Lake Grapevine and hard municipal water (around 246 ppm
//   total dissolved solids); properties near Lake Grapevine or feeder
//   creeks face elevated groundwater pressure during heavy rain; historic
//   downtown homes often still have original cast-iron drain lines now
//   45+ years old.
// - src/data/cityServiceEnhancementsGrandPrairieExpansion.ts (Batch 16):
//   Grand Prairie sits partly within the Trinity River and Johnson Creek
//   floodplain zones, so heavy-storm groundwater pressure is a genuine
//   factor; rapid growth spans several distinct plumbing-material
//   generations; Blackland Prairie clay soil contributes to slab leak
//   risk; cast-iron drain lines from the 1950s-1970s era are common in
//   older sections.
// - src/data/citySearchAnswers.ts (master): Euless -- many 1980s apartment
//   complexes share drain lines between units; tell the manager first and
//   say whether neighbours are affected; galvanized steel rusts from the
//   inside, so pressure drops and water can run brown. DeSoto -- one
//   pinhole leak in 40-year-old copper is usually a patch, but two or
//   three leaks in a year, or galvanized pipe with brown water, means
//   asking the plumber to price a partial or whole-house repipe; if the
//   leak is stopped at the main and nothing is spreading, ask whether a
//   first-thing-morning visit would cost less. Denton -- call the landlord
//   or property manager first in a rental, since repairs are usually
//   theirs to arrange; coverage is thinner in the rural edges of Denton
//   County than in town. Rockwall -- mention the year the home was built,
//   the pipe visible under a sink, and whether the problem is a leak or a
//   backup. Mesquite -- a Mesquite house built 1978-1995 with gray
//   plastic supply lines is in the riskiest group for polybutylene, and
//   the pipe cracks at its fittings with age. Grapevine -- higher humidity
//   near Lake Grapevine and hard municipal water around 246 ppm total
//   dissolved solids are linked to faster pinhole leaks in copper supply
//   lines, especially in 1980s-1990s homes. Grand Prairie -- requests are
//   routed at any hour on both the Dallas County and Tarrant County sides
//   of the city; homes near the Trinity River and Johnson Creek
//   floodplains can see higher groundwater during big storms.
// GAPS (no fact invented to fill them): no grains-per-gallon hardness
// figure exists in the repo for Euless, DeSoto, Denton, Mesquite,
// Grapevine, or Grand Prairie. No permit rule or fee exists in the repo
// for any of these seven cities, so no permit claim is made. No
// municipal water-provider name is given for any of these seven cities
// in the repo except NTMWD for Mesquite, so no other provider is named.
// No official-resource phone number is stated in citySearchAnswers for
// any of these seven cities, so none is given below.
// WIRING (post-Sprint-2): in src/data/pageEnhancements.ts, import
// waterHeaterBatch2CityServiceEnhancements from this file and spread it
// into cityServiceEnhancements AFTER ...texasCityServiceEnhancements (the
// last spread in the current list), so these entries win for their keys.

export const waterHeaterBatch2CityServiceEnhancements: Record<string, PageEnhancement> = {
  "euless/water-heater-emergency": {
    decisionTitle: "Emergency water heater repair in Euless: age, scale, or a shared line?",
    decisionIntro:
      "Euless sits at the geographic center of the Metroplex in the HEB (Hurst-Euless-Bedford) tri-city area, and its water heaters fail in patterns that follow the neighborhood, not the calendar. In established neighborhoods like Bear Creek, built in the 1960s-70s with galvanized piping, the emergency is usually an aging tank near the end of its service life, with sediment settled at the bottom and original galvanized supply lines and shutoff valves that can be slow to respond when you need to stop the water. In 1980s-era multi-family properties like Enclave at Bear Creek, one failed heater can leave several units without hot water, so the same failure counts as a bigger emergency there. In newer developments like Dominion at Bear Creek, built with PEX plumbing, the unit is more often a tankless heater, and the failure looks different: an error code, an ignition fault, or scale cutting the hot water mid-shower. Across all three eras, the area's moderate water hardness lays down mineral scale that shortens a tank's life, and the highly expansive Blackland Prairie clay soil underneath shifts with wet and dry spells and stresses the lines feeding the unit.",
    decisionItems: [
      "Mention your home's approximate construction era when you call -- Bear Creek, Enclave at Bear Creek, and Dominion at Bear Creek point to different failures.",
      "In a multi-family building, say how many units lost hot water -- a shared-line failure is triaged differently from a single-unit one.",
      "Reduced hot water output or popping sounds from the tank usually mean sediment and scale, not a dead heater.",
      "If a tankless unit shows an error code, note the code exactly -- it tells the plumber whether it is scale, ignition, or supply.",
    ],
    providerTitle: "What a Euless plumber checks first",
    providerItems: [
      "Tank age and corrosion in established Bear Creek homes.",
      "Mineral scale buildup from the area's moderate water hardness.",
      "Tankless error codes and ignition condition in newer developments.",
      "Whether the galvanized shutoff valve near the unit still closes, since original valves from the 1960s-70s can seize.",
    ],
    safetyTitle: "Water heater safety in Euless",
    safetyItems: [
      "Shut off gas or electric supply if you smell gas or see sparking.",
      "Don't attempt to relight a tankless unit's ignition system yourself.",
      "Watch for scalding water from a malfunctioning thermostat.",
      "Water pooling under the tank plus a gas smell means leaving the area and not touching switches or appliances.",
    ],
    preventionTitle: "Making a Euless water heater last",
    preventionItems: [
      "Flush sediment from a tank heater regularly -- sediment and scale are what shorten Euless tanks early.",
      "Descale a tankless unit on schedule; a tankless heater cutting out mid-shower here is most often scale on the heat exchanger.",
      "Check the anode rod on an older tank: once it is gone, the tank itself starts corroding.",
    ],
    extraFaqs: [
      {
        question: "Is a failed water heater in a Euless apartment building an emergency water heater repair?",
        answer:
          "Yes, and it is treated as a bigger one than a single-family failure, because one unit can serve several apartments. In 1980s-era multi-family properties like Enclave at Bear Creek, tell the manager first and say whether neighbours are affected -- units in older apartment complexes often share lines, so a failure in one unit can come from a problem serving several. Shut off the water supply to the failed unit first if you can reach it safely, and warn the affected units not to run hot water until it is checked.",
      },
      {
        question: "Why does my Euless tankless water heater keep showing an error code?",
        answer:
          "Most often scale or ignition. Newer Euless developments like Dominion at Bear Creek run PEX plumbing and tankless units, and the area's moderate water hardness lays mineral scale on the heat exchanger until the unit cuts out or throws a code. Note the exact code before you call -- it separates a scale problem from an ignition fault. Do not try to relight the ignition yourself.",
      },
      {
        question: "My Bear Creek home's water heater is as old as the house. Should it be repaired or replaced?",
        answer:
          "A tank from the 1960s-70s era in Bear Creek is usually past the point where repair buys much time, especially with galvanized supply lines and years of scale behind it. Galvanized steel rusts from the inside, so pressure drops and water can run brown after it sits. If the tank body itself is leaking, it cannot be patched and needs replacement. If it still holds water but runs out fast or pops and rumbles, a flush and a check of the anode rod may buy time -- the repair-or-replace calculator linked below walks through the same decision.",
      },
    ],
    extraLinks: [
      { label: "Water heater repair-or-replace calculator", href: "/tools/water-heater-repair-or-replace-calculator" },
      { label: "Water hardness by city: what it does to your water heater", href: "/blog/dfw-water-hardness-by-city-what-it-does-to-your-water-heater" },
      { label: "24-hour emergency plumber in Euless", href: "/cities/euless/24-hour-emergency-plumber" },
    ],
  },

  "desoto/water-heater-emergency": {
    decisionTitle: "Gas hot water heater repair in DeSoto: pinhole leaks, scale, or the burner?",
    decisionIntro:
      "DeSoto's housing stock is concentrated in the 1970s-1999 window, and that one fact shapes most water heater calls here. Homes from that era often still run their original copper or galvanized supply lines, now reaching the age where pinhole leaks and corrosion become common, and the same era left original cast iron sewer lines under established neighborhoods where mature trees send roots into joints. The region's hard water adds a second failure pattern: mineral scale building up inside the tank, cutting hot water output and settling as sediment that makes the unit pop and rumble. If your DeSoto home has a gas-fired tank unit, there is a third pattern to separate out: a burner or ignition problem, where the tank is sound but the water never heats. Add the expansive clay soil common across southern Dallas County, which shifts with wet and dry spells and stresses pipes and slabs alike, and the first questions on a DeSoto call are the home's build era, whether the water has run discolored, and whether the unit is gas or electric.",
    decisionItems: [
      "Mention your home's approximate construction era -- DeSoto's stock is concentrated in the 1970s-1999 window.",
      "Note whether the water has run discolored, a common corrosion warning sign on original copper or galvanized lines.",
      "Say whether the unit is gas or electric, and for a gas unit whether the pilot or burner is the problem.",
      "Reduced hot water output often points to mineral scale buildup from the region's hard water, not a dead heater.",
    ],
    providerTitle: "What a DeSoto plumber checks first",
    providerItems: [
      "Mineral scale buildup and sediment from the region's hard water.",
      "Pinhole leak risk on original copper supply connections reaching their age limit.",
      "Burner, pilot, and venting condition on gas-fired units.",
      "Tank age and connection condition typical of 1970s-1999 construction.",
    ],
    safetyTitle: "Water heater safety in DeSoto",
    safetyItems: [
      "Shut off gas or electric supply if you smell gas or see sparking.",
      "Don't attempt to relight a tankless unit's ignition system yourself.",
      "Watch for scalding water from a malfunctioning thermostat.",
      "If you smell gas near the unit, leave the area and do not touch switches or appliances.",
    ],
    preventionTitle: "Making a DeSoto water heater last",
    preventionItems: [
      "Flush sediment from the tank regularly -- scale and sediment are what cut DeSoto tanks short.",
      "Watch for discolored water: it often warns of corrosion on original copper or galvanized lines before a leak starts.",
      "Have the anode rod checked on an older tank; once it is gone, the tank itself starts corroding.",
    ],
    extraFaqs: [
      {
        question: "My DeSoto gas water heater has no hot water. Is it the pilot, the burner, or the tank?",
        answer:
          "Work through it in order. If the pilot will not stay lit or the burner never fires, that is a gas hot water heater repair -- ignition, thermocouple, or gas supply -- and the tank itself may be fine. If the burner fires but the water runs out fast or the tank pops and rumbles, the problem is usually sediment and scale from the region's hard water. If water is leaking from the tank body itself, the tank has corroded through and cannot be patched. Tell the dispatcher which of the three you see, because each goes to a different fix.",
      },
      {
        question: "Why is the hot water discolored in my 1980s DeSoto home?",
        answer:
          "Discolored hot water in a DeSoto home from the 1970s-1999 era usually means corrosion on the original copper or galvanized supply lines -- the same lines now reaching pinhole-leak age. If only the hot water is discolored, the corrosion is likely in the heater's connections or the tank itself. Mention the discoloration when you call, and whether it started suddenly or has been building for weeks. One pinhole leak in 40-year-old copper is usually a patch, but if you have had two or three leaks in a year, ask the plumber to price a partial or whole-house repipe alongside the repair.",
      },
      {
        question: "How do I know if my DeSoto water heater emergency can wait until morning?",
        answer:
          "It can wait if the tank is not leaking, there is no gas smell, and you can shut off the water supply to the unit. It cannot wait if water is pooling under the tank, the tank body is leaking, or you smell gas -- those are emergency water heater repair calls. If the leak is stopped at the main and nothing is spreading, ask whether a first-thing-morning visit would cost less.",
      },
    ],
    extraLinks: [
      { label: "Water heater repair-or-replace calculator", href: "/tools/water-heater-repair-or-replace-calculator" },
      { label: "Whole-house repipe cost calculator", href: "/tools/repipe-cost-calculator" },
      { label: "24-hour emergency plumber in DeSoto", href: "/cities/desoto/24-hour-emergency-plumber" },
    ],
  },

  "denton/water-heater-emergency": {
    decisionTitle: "Tankless water heater repair in Denton: scale, rentals, or an aging tank?",
    decisionIntro:
      "Denton splits into two water heater stories, and the address decides which one you are in. Near the historic downtown square and the Oak-Hickory Historic District, homes built from the 1890s to the 1950s still run original galvanized piping and clay or cast-iron sewer lines, and the emergency there is usually an aging tank water heater nearing the end of its service life. In newer developments like Robson Ranch and Rayzor Ranch, the water is harder and the units are newer -- tank and tankless alike -- so scale buildup is the failure that shows up first, cutting hot water mid-shower or throwing an error code on a tankless unit. Denton is also a university town, home to UNT and Texas Woman's University, with high-turnover student rental housing where a failed heater often surfaces between tenant turnovers and the maintenance history is whatever the last tenant reported. Under all of it, Denton's expansive clay soil shifts with wet and dry spells and stresses slabs and the lines under them. Coverage is thinner in the rural edges of Denton County than in town, so give your exact address up front and ask for an honest arrival time before you commit.",
    decisionItems: [
      "Older homes near downtown should consider the water heater's overall age first.",
      "Newer development homes should consider mineral scale buildup from harder water -- on a tankless unit, that shows as an error code or a mid-shower cutout.",
      "Rental properties should check maintenance history between tenant turnovers.",
      "Mention your home's approximate age and neighborhood when requesting service.",
    ],
    providerTitle: "What a Denton plumber checks first",
    providerItems: [
      "Tank age and corrosion in older downtown-area homes.",
      "Scale buildup on tankless heat exchangers and in tanks in newer developments with harder water.",
      "Rental property maintenance history where applicable.",
      "Venting and ignition condition appropriate to the unit type.",
    ],
    safetyTitle: "Water heater safety in Denton",
    safetyItems: [
      "Shut off gas or electric supply if you smell gas or see sparking.",
      "Don't attempt to relight a tankless unit's ignition system yourself.",
      "Watch for scalding water from a malfunctioning thermostat.",
      "A relief valve discharging steadily is not normal -- shut the unit down and call for help.",
    ],
    preventionTitle: "Making a Denton water heater last",
    preventionItems: [
      "Descale a tankless unit on schedule; in Denton's newer developments scale is the first failure, not age.",
      "Flush sediment from an older tank regularly, and check the anode rod before the tank starts corroding.",
      "Landlords: log the heater's age and last service at each tenant turnover, so the next failure is not a surprise.",
    ],
    extraFaqs: [
      {
        question: "My Robson Ranch tankless unit keeps cutting out mid-shower. What is wrong?",
        answer:
          "Most likely scale. Robson Ranch and Rayzor Ranch have harder water, and on a tankless unit that scale coats the heat exchanger until the unit overheats and cuts out or throws an error code. Note the code before you call -- a plumber doing tankless water heater repair in Denton will ask for it first, because it separates a scale problem from an ignition fault. Descaling on schedule is what keeps it from coming back.",
      },
      {
        question: "My Denton rental has no hot water. What should I check first?",
        answer:
          "Check whether the unit has power or gas, whether the breaker tripped, and whether any error code is showing, then call your landlord or property manager first -- repairs in a rental are usually theirs to arrange. If water is leaking from the tank, shut off the water supply to the unit first. Mention that it is a student rental and when the heater was last serviced, since high-turnover rentals often have gaps in that history. If you cannot reach anyone and water is spreading, shut off the water at the fixture or the main, take photos, and then call for emergency help.",
      },
      {
        question: "My historic downtown Denton home has an aging tank. Repair or replace?",
        answer:
          "A tank in a home from the Oak-Hickory era is usually near the end of its service life, and original galvanized piping around it is the same age. If the tank body is leaking it cannot be patched. If it still holds water but runs out fast, a flush may buy time -- the repair-or-replace calculator linked below walks through the same decision with the unit's age and symptoms.",
      },
    ],
    extraLinks: [
      { label: "Water heater repair-or-replace calculator", href: "/tools/water-heater-repair-or-replace-calculator" },
      { label: "Water hardness by city: what it does to your water heater", href: "/blog/dfw-water-hardness-by-city-what-it-does-to-your-water-heater" },
      { label: "24-hour emergency plumber in Denton", href: "/cities/denton/24-hour-emergency-plumber" },
    ],
  },

  "rockwall/water-heater-emergency": {
    decisionTitle: "Tankless water heater repair in Rockwall: warranty, scale, or age?",
    decisionIntro:
      "Rockwall County is one of the fastest-growing counties in Texas, and its water heaters split the same way its housing does. In the newer master-planned communities near Lake Ray Hubbard, homes run modern PEX plumbing and the units are young enough that builder warranty coverage is worth checking before anyone assumes a standard repair -- and where those homes have a tankless unit, the repair conversation is about scale on the heat exchanger, an ignition fault, or an error code, not a rusted tank. Rockwall's water is very hard, 12-16 grains per gallon, so scale is the dominant failure driver on both tank and tankless units, whichever the home has. In established neighborhoods closer to central Rockwall the pattern flips: an aging tank near the end of its service life, with sediment at the bottom and corrosion at the fittings. Under both, the clay soil common across DFW shifts with wet and dry spells and stresses the lines feeding the unit.",
    decisionItems: [
      "Newer community homeowners should confirm builder warranty coverage before assuming standard repair applies.",
      "Established central Rockwall homes should mention the unit's approximate age.",
      "Reduced hot water output or a tankless unit cutting out mid-shower usually means scale -- Rockwall water runs 12-16 grains per gallon, very hard.",
      "Describe whether the affected unit is original to the home, and whether it is a tank or a tankless unit.",
    ],
    providerTitle: "What a Rockwall plumber checks first",
    providerItems: [
      "Builder warranty status for units in newer master-planned communities.",
      "Scale buildup from very hard water, 12-16 grains per gallon, on tanks and tankless heat exchangers.",
      "Tank age and condition in established central Rockwall homes.",
      "Venting and ignition condition appropriate to the unit type.",
    ],
    safetyTitle: "Water heater safety in Rockwall",
    safetyItems: [
      "Shut off gas or electric supply if you smell gas or see sparking.",
      "Don't attempt to relight a tankless unit's ignition system yourself.",
      "Watch for scalding water from a malfunctioning thermostat.",
      "Scorch marks or a melted vent pipe mean the unit should not be restarted.",
    ],
    preventionTitle: "Making a Rockwall water heater last",
    preventionItems: [
      "Descale a tankless unit on schedule -- at 12-16 grains per gallon, scale is what fails Rockwall units first.",
      "Flush sediment from a tank heater regularly, and check the anode rod on an older tank.",
      "Keep the builder warranty paperwork with the heater's manual in a newer community, so a warranty check takes minutes, not days.",
    ],
    extraFaqs: [
      {
        question: "Does builder warranty cover tankless water heater repair in a new Rockwall community?",
        answer:
          "It can, and that is why it is worth checking before booking a standard repair. In Rockwall's newer master-planned communities near Lake Ray Hubbard, a tankless unit that is still inside its builder warranty period may be the builder's responsibility, not yours. Have the closing paperwork or warranty booklet ready when you call, and tell the dispatcher the community name and the unit's install date if you know it.",
      },
      {
        question: "Rockwall's water is 12-16 grains per gallon. What does that do to a water heater?",
        answer:
          "At 12-16 grains per gallon Rockwall water is classed very hard, and that hardness lays mineral scale inside every water heater in the city. In a tank it settles as sediment that cuts hot water output and makes the unit pop and rumble. In a tankless unit it coats the heat exchanger until the unit cuts out mid-shower or throws an error code. Regular flushing for tanks and descaling for tankless units is what keeps that scale from deciding the heater's lifespan.",
      },
      {
        question: "My central Rockwall home's tank is leaking from the bottom. Can it be repaired?",
        answer:
          "No -- water coming from the tank body itself means the tank has corroded through and cannot be patched. That is a replacement, and the question becomes tank or tankless, sized to the home. Mention the home's age and whether the unit is original when you call, and shut off the water supply to the tank first so the leak cannot keep feeding the floor.",
      },
    ],
    extraLinks: [
      { label: "Water heater repair-or-replace calculator", href: "/tools/water-heater-repair-or-replace-calculator" },
      { label: "Water hardness by city: what it does to your water heater", href: "/blog/dfw-water-hardness-by-city-what-it-does-to-your-water-heater" },
      { label: "24-hour emergency plumber in Rockwall", href: "/cities/rockwall/24-hour-emergency-plumber" },
    ],
  },

  "mesquite/water-heater-emergency": {
    decisionTitle: "Electrical water heater repair in Mesquite: breaker, element, or polybutylene?",
    decisionIntro:
      "Mesquite's water heater calls are shaped by one construction window: homes built between 1978 and 1995, the exact years when polybutylene supply pipe was in heavy use. The supply fittings near the water heater in a home from that window are worth checking alongside the unit itself, because Mesquite's chlorinated municipal water degrades polybutylene from the inside out over time, and it often fails with little warning -- the fittings are almost always gray, distinct from red, blue, or white PEX. For an electric tank unit, there is a separate failure chain to separate out: a tripped breaker, a burned-out heating element, or a failed thermostat, any of which leaves a sound tank full of cold water. And across all home ages, the city's moderate NTMWD water hardness lays down mineral scale that shortens tank lifespan and coats heating elements until they burn out. Older neighborhoods like Town East Estates, developed from the 1960s onward, are old enough that the tank's age is the first question there too.",
    decisionItems: [
      "Homes from 1978-1995 should have supply fittings near the water heater checked for polybutylene material -- almost always gray.",
      "For an electric unit with no hot water, check the breaker first, then mention whether the tank is silent or humming.",
      "Moderate water hardness contributes to scale buildup regardless of home age, and scale is what burns out heating elements.",
      "Mention your home's approximate build year when requesting service.",
    ],
    providerTitle: "What a Mesquite plumber checks first",
    providerItems: [
      "Polybutylene-era supply fitting condition near the water heater.",
      "Heating elements, thermostats, and breaker condition on electric units.",
      "Mineral scale buildup from NTMWD's moderate water hardness.",
      "Tank age and corrosion in older homes.",
    ],
    safetyTitle: "Water heater safety in Mesquite",
    safetyItems: [
      "Shut off gas or electric supply if you smell gas or see sparking.",
      "Don't attempt to relight a tankless unit's ignition system yourself.",
      "Watch for scalding water from a malfunctioning thermostat.",
      "Do not open the access panels on an electric unit yourself -- the wiring inside stays live even when the water is cold.",
    ],
    preventionTitle: "Making a Mesquite water heater last",
    preventionItems: [
      "Flush sediment from the tank regularly; scale on a heating element is what burns it out.",
      "Learn whether your 1978-1995 home has gray polybutylene fittings near the heater, so a failure there is not a surprise.",
      "Check the anode rod on an older tank: once it is gone, the tank itself starts corroding.",
    ],
    extraFaqs: [
      {
        question: "My Mesquite electric water heater has no hot water. Is it the breaker, the element, or the tank?",
        answer:
          "Check the breaker first -- a tripped breaker is the quickest fix in electrical water heater repair, and it costs nothing to check. If the breaker is fine and the tank is silent, a burned-out heating element or a failed thermostat is the usual cause, often after years of scale buildup from the area's moderate water hardness. If water is leaking from the tank body, the tank has corroded through and needs replacement. Tell the dispatcher what you found at the breaker, because it decides what comes on the truck.",
      },
      {
        question: "How do I tell if the fittings by my Mesquite water heater are polybutylene?",
        answer:
          "Look at the color and the era. Polybutylene in DFW-area homes is almost always gray, distinct from PEX, which is typically red, blue, or white -- and if your Mesquite home was built between 1978 and 1995, that is the exact window when polybutylene was in heavy use. Mesquite's chlorinated municipal water degrades it from the inside out, often with little warning, so a gray fitting near the heater is worth mentioning on every water heater call.",
      },
      {
        question: "Why is my Mesquite water heater making popping noises?",
        answer:
          "Popping or rumbling from a tank usually means sediment has settled at the bottom -- mineral scale from the area's moderate water hardness, baked onto the tank floor and the heating elements. The unit is not necessarily dead, but the sediment is what shortens its life and burns out elements. A flush helps; if the popping returns quickly after a flush, the sediment layer is thick and the tank is near the end of its service life.",
      },
    ],
    extraLinks: [
      { label: "Water heater repair-or-replace calculator", href: "/tools/water-heater-repair-or-replace-calculator" },
      { label: "Water hardness by city: what it does to your water heater", href: "/blog/dfw-water-hardness-by-city-what-it-does-to-your-water-heater" },
      { label: "24-hour emergency plumber in Mesquite", href: "/cities/mesquite/24-hour-emergency-plumber" },
    ],
  },

  "grapevine/water-heater-emergency": {
    decisionTitle: "Tankless hot water heater repair in Grapevine: hard water scale across three eras",
    decisionIntro:
      "Grapevine's hard municipal water, around 246 ppm total dissolved solids, accelerates mineral scale buildup inside water heaters across all three of the city's construction eras, and that one fact decides most repair calls here. In historic downtown homes, often pre-1980 with galvanized pipe and pier-and-beam construction, the emergency is usually a unit nearing the end of its service life, with access underneath the house rather than through a slab. In lake-area neighborhoods like Silver Lake and Dove Creek, built in the 1980s-90s with copper supply lines, the combination of higher humidity near Lake Grapevine and hard water speeds up copper pinhole leaks, including at the heater's own connections. In newer post-2000 developments with PEX supply lines, the unit is more often tankless, and the failure is scale on the heat exchanger: the unit cuts out mid-shower or throws an error code. Properties near Lake Grapevine or its feeder creeks can also see elevated groundwater pressure during heavy rain, worth mentioning on the call.",
    decisionItems: [
      "Reduced hot water output often points to mineral scale buildup from Grapevine's hard water, around 246 ppm total dissolved solids.",
      "Historic downtown homes should consider the water heater's overall age as a factor, and whether access is pier-and-beam.",
      "Lake-area homes should mention copper pinhole leak signs near the heater's connections.",
      "Mention your home's era (historic, lake-area, or newer) when requesting service.",
    ],
    providerTitle: "What a Grapevine plumber checks first",
    providerItems: [
      "Mineral scale buildup from the city's hard municipal water, on tanks and tankless heat exchangers.",
      "Copper pinhole leak risk at heater connections in lake-area homes.",
      "Tank age and corrosion in historic downtown-era homes.",
      "Whether a water softener recommendation is appropriate.",
    ],
    safetyTitle: "Water heater safety in Grapevine",
    safetyItems: [
      "Shut off gas or electric supply if you smell gas or see sparking.",
      "Don't attempt to relight a tankless unit's ignition system yourself.",
      "Watch for scalding water from a malfunctioning thermostat.",
      "Water pooling under a tank in a pier-and-beam crawlspace should be checked before anyone crawls under the house.",
    ],
    preventionTitle: "Making a Grapevine water heater last",
    preventionItems: [
      "Descale a tankless unit on schedule -- at around 246 ppm, scale is the first failure on a Grapevine tankless heater.",
      "A water softener can reduce future scale-related failures across any construction era.",
      "Flush sediment from a tank heater regularly, and check the anode rod on an older tank.",
    ],
    extraFaqs: [
      {
        question: "Why does my Grapevine tankless unit keep losing hot water mid-shower?",
        answer:
          "Scale, almost certainly. Grapevine's municipal water runs around 246 ppm total dissolved solids, and on a tankless unit that hardness coats the heat exchanger until the unit overheats and cuts out or throws an error code. Tankless hot water heater repair in Grapevine usually starts with descaling, and a water softener is what keeps the scale from coming back as fast. Note the error code before you call -- it separates a scale problem from an ignition fault.",
      },
      {
        question: "Would a water softener help my Grapevine water heater last longer?",
        answer:
          "Yes, for both tank and tankless units. A softener takes the hardness out before it reaches the heater, so less scale settles in a tank and less coats a tankless heat exchanger. It is the one prevention step the city's own water chemistry points to, whatever era your Grapevine home is from -- historic downtown, lake-area, or post-2000. Mention it when you call if you already have one, so the plumber knows the water feeding the unit.",
      },
      {
        question: "My historic downtown Grapevine home has a tank under the house. What changes?",
        answer:
          "Access. Historic downtown homes are often pier-and-beam, so the heater may sit in a crawlspace rather than a garage or utility closet, and a leaking tank there is harder to spot until water shows elsewhere. Tell the dispatcher the home is pier-and-beam and roughly where the unit sits, so the visit is planned with the right access in mind. And if the tank is as old as the house, its age is the first thing to mention.",
      },
    ],
    extraLinks: [
      { label: "Water heater repair-or-replace calculator", href: "/tools/water-heater-repair-or-replace-calculator" },
      { label: "Water hardness by city: what it does to your water heater", href: "/blog/dfw-water-hardness-by-city-what-it-does-to-your-water-heater" },
      { label: "24-hour emergency plumber in Grapevine", href: "/cities/grapevine/24-hour-emergency-plumber" },
    ],
  },

  "grand-prairie/water-heater-emergency": {
    decisionTitle: "Water heater repair service in Grand Prairie: which era is your home?",
    decisionIntro:
      "Grand Prairie's rapid growth spans several distinct plumbing-material generations, so water heater age and expected failure patterns vary significantly by neighborhood era, and the first job on any call is placing the home in the right one. Older 1950s-1970s homes more often have an aging tank near the end of its service life, with sediment buildup common in units from those neighborhoods and original cast-iron drain lines of the same era. Newer construction more often has a tankless unit, where the failure is an error code, an ignition fault, or scale on the heat exchanger. Under both, Blackland Prairie clay soil shifts with wet and dry spells and stresses slabs and the lines under them. Parts of the city also sit in or near the Trinity River and Johnson Creek floodplains, where heavy storms raise groundwater pressure -- worth mentioning when you call, because it changes what the plumber checks first. Grand Prairie straddles Dallas, Tarrant, and Ellis counties, between Dallas and Arlington, so give your exact address and cross street up front.",
    decisionItems: [
      "Mention your home's approximate construction era when requesting service -- 1950s-1970s and newer construction fail differently.",
      "Older 1950s-1970s homes should consider the water heater's overall age first.",
      "Newer construction homes should check for tankless error codes if applicable, and note the code exactly.",
      "Reduced hot water output or inconsistent temperature often points to an aging tank or sediment buildup.",
    ],
    providerTitle: "What a Grand Prairie plumber checks first",
    providerItems: [
      "Tank age and corrosion appropriate to the home's construction era.",
      "Sediment buildup common in aging tank units from older neighborhoods.",
      "Tankless error codes in newer construction where applicable.",
      "Venting and ignition condition appropriate to the unit type.",
    ],
    safetyTitle: "Water heater safety in Grand Prairie",
    safetyItems: [
      "Shut off gas or electric supply if you smell gas or see sparking.",
      "Don't attempt to relight a tankless unit's ignition system yourself.",
      "Watch for scalding water from a malfunctioning thermostat.",
      "If water is pooling under the tank, turn off the water supply to the tank before mopping up, so the leak cannot keep feeding the floor.",
    ],
    preventionTitle: "Making a Grand Prairie water heater last",
    preventionItems: [
      "Flush sediment from an older tank regularly -- sediment is what cuts Grand Prairie's 1950s-1970s tanks short.",
      "Descale a tankless unit on schedule in newer construction; a mid-shower cutout is most often scale.",
      "Check the anode rod on an older tank: once it is gone, the tank itself starts corroding.",
    ],
    extraFaqs: [
      {
        question: "What does a water heater repair service check first in a Grand Prairie home?",
        answer:
          "The home's era first, then the unit type. In a 1950s-1970s Grand Prairie home the plumber checks tank age, corrosion, and sediment buildup, since those are the common failures for that generation. In newer construction the first checks are tankless error codes and scale on the heat exchanger. Either way, mention whether the home sits near the Trinity River or Johnson Creek floodplain and whether the problem started during heavy rain, because groundwater pressure changes the diagnosis.",
      },
      {
        question: "My 1960s Grand Prairie home's water heater is original to the house. Repair or replace?",
        answer:
          "A tank that old is past the point where repair buys much time, especially with the sediment buildup common in aging Grand Prairie tanks and the original cast-iron drain lines of the same era. If the tank body is leaking it cannot be patched and needs replacement. If it still holds water but runs out fast or heats unevenly, a flush may buy time -- the repair-or-replace calculator linked below walks through the same decision with the unit's age and symptoms.",
      },
      {
        question: "Does it matter which county side of Grand Prairie I am on -- Dallas, Tarrant, or Ellis?",
        answer:
          "For routing, give your exact address and cross street up front -- requests from Grand Prairie are taken at any hour on both the Dallas County and Tarrant County sides of the city. What matters more for the repair is the home's construction era: a 1950s-1970s home and a newer-construction home fail in different ways, so mention the era and the unit type when you call.",
      },
    ],
    extraLinks: [
      { label: "Water heater repair-or-replace calculator", href: "/tools/water-heater-repair-or-replace-calculator" },
      { label: "Water hardness by city: what it does to your water heater", href: "/blog/dfw-water-hardness-by-city-what-it-does-to-your-water-heater" },
      { label: "24-hour emergency plumber in Grand Prairie", href: "/cities/grand-prairie/24-hour-emergency-plumber" },
    ],
  },
};
