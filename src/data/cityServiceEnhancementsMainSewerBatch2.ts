import type { PageEnhancement } from "./pageEnhancements";

// Main-sewer-line-clog content-depth expansion, Batch 2 (H-3 / H-4).
// Deepens the 5 thinnest REMAINING main-sewer-line-clog combos from the
// 2 Dec 2026 sweep (body words = <main> text before "Frequently asked
// questions" or literal "Official resources", Method B). Each entry below
// is COMPLETE (all fields), so on wiring it replaces the thinner Batch 9 /
// 11 / 16 / 20 / 31 entry for the same key.
// Combos covered (current body words in brackets; old entry words in
// parentheses, counted on the same basis as the new entries below):
// - san-antonio/main-sewer-line-clog [502] (old 190)
// - grand-prairie/main-sewer-line-clog [542] (old 152)
// - bedford/main-sewer-line-clog [543] (old 162)
// - desoto/main-sewer-line-clog [545] (old 164)
// - euless/main-sewer-line-clog [546] (old 167)
// Keywords woven in naturally (Semrush Classic, US, KD 0-15%, I/C/T only,
// ~/workspace/plumbinghands/semrush-classic-final-2026-11-27.md). This
// service is the carrier for FOUR keyword families (no slab-leak, gas-leak
// or repipe combo pages exist -- those families map here):
// - sewer line repair -- 90,500/mo, KD 12%, C (HEADLINE -- biggest volume
//   in the whole set; leads every combo below)
// - slab leak detection -- 6,600/mo, KD 14%, C (san-antonio, bedford)
// - plumbing leak in slab -- 2,400/mo, KD 3%, I (san-antonio, bedford)
// - home repiping -- 2,900/mo, KD 14%, C (desoto, euless)
// - repiping services -- 2,900/mo, KD 13%, C (desoto, euless)
// - whole house repiping -- 1,900/mo, KD 12%, C (desoto)
// - hydro jetting services -- 6,600/mo, KD 14%, C (grand-prairie, bedford,
//   euless; emergency-drain-cleaning has no remaining under-600 combos, so
//   hydro jetting's primary carrier is this service)
// - hydro jet plumbing -- 5,400/mo, KD 13%, C (grand-prairie)
// - hydro jetting cost -- 1,900/mo, KD 13%, I (grand-prairie FAQ; answered
//   qualitatively -- no hydro-jetting price exists in the repo, none stated)
// No location-intent phrasing anywhere. No navigational or explicit/adult
// keywords. No invented prices: the only dollar figures below are the
// verified Angi ranges already cited in the repo (sewer digging $50-$250
// per foot; slab leak detection $150-$400; slab leak repair $630-$4,400,
// average $2,280 -- see ~/workspace/audit-fixes/batch-c/status.md "Price
// figures"). No repipe or hydro-jetting prices anywhere: none are verified
// in the repo. The Dallas drain-cleaning answer's hydro-jetting prices
// ($350-$1,500) are UNCITED in the repo and were NOT reused here.
// Facts used below are grounded in the repo's own data only -- nothing
// invented, no statistics, no addresses, no permit fees, no water-provider
// names (the repo names no municipal water provider for any of these five
// cities, so none is named below):
// - src/data/cities.ts (master): San Antonio, Bexar County, "South Central
//   Texas, including Bexar, Comal, and Guadalupe counties"; Grand Prairie,
//   Dallas, Tarrant, and Ellis counties, "Grand Prairie neighborhoods
//   between Dallas and Arlington"; Bedford, Tarrant County, "Bedford and
//   nearby HEB mid-cities areas"; DeSoto, Dallas County, "DeSoto and nearby
//   Best Southwest communities"; Euless, Tarrant County, "Euless and
//   mid-cities neighborhoods".
// - src/data/cityServiceEnhancementsSanAntonioExpansion.ts (Batch 11,
//   master): historic homes versus expanding newer suburbs; limestone soil
//   causing foundations to shift and stressing pipes; an aging sewer system
//   and heavy rainfall contributing to backups.
// - src/data/citySearchAnswers.ts (master): SAWS (San Antonio Water
//   System) takes water and sewer emergency calls 24 hours a day but cannot
//   repair plumbing on private property; its advice for a suspected leak is
//   to shut off the water at the meter and then call a plumber; water
//   running in the street is a call to SAWS; SAWS leak repair reimbursement
//   requests need receipts within 60 days after the repair, customers are
//   eligible for one adjustment in a 12-month period, and the amount depends
//   on the type of leak -- it is not guaranteed.
// - src/data/cityServiceEnhancementsGrandPrairieExpansion.ts (Batch 16,
//   master): parts of the city in or near the Trinity River and Johnson
//   Creek floodplains, so heavy-storm groundwater pressure is a genuine
//   factor; rapid growth spanning several distinct plumbing-material
//   generations; Blackland Prairie clay soil contributing to slab leak risk;
//   cast-iron drain lines from the 1950s-1970s era common in older sections.
// - src/data/citySearchAnswers.ts (master, Grand Prairie): homes near the
//   Trinity River and Johnson Creek floodplains can see higher groundwater
//   during big storms, and that water can seep into cracked or older sewer
//   lines and overload them; requests are routed at any hour on both the
//   Dallas County and Tarrant County sides of the city.
// - src/data/cityServiceEnhancementsBedfordExpansion.ts (Batch 20,
//   master): municipal water around 107 PPM (6.3 grains per gallon)
//   hardness; HEB tri-city area with an established 1960s-70s core and
//   1980s neighborhoods like Mayfair Hills; tree-heavy lot areas with root
//   intrusion into sewer lines in mature neighborhoods; cast-iron sewer
//   lines and galvanized water lines prone to corrosion and root intrusion;
//   Blackland Prairie clay soil contributing to slab leak risk.
// - src/data/citySearchAnswers.ts (master, Bedford): roots are drawn to the
//   moisture in sewer lines and work into the joints of older cast iron
//   pipe, then catch paper and grease until the line backs up.
// - src/data/cityServiceEnhancementsDeSotoExpansion.ts (Batch 31, master):
//   housing stock concentrated in the 1970s-1999 era; original copper or
//   galvanized supply lines now reaching pinhole-leak and corrosion age;
//   expansive clay soil and regional hard water across southern Dallas
//   County; discoloration or water-quality changes as a corrosion warning
//   sign; original cast iron sewer lines in older neighborhoods prone to
//   root intrusion from mature trees.
// - src/data/citySearchAnswers.ts (master, DeSoto): one pinhole leak in
//   40-year-old copper is usually a patch, but it is a warning; two or three
//   leaks in a year, or galvanized pipe with brown water, means asking the
//   plumber to price a partial or whole-house repipe alongside the repair.
// - src/data/cityServiceEnhancementsEulessExpansion.ts (Batch 9, master):
//   Euless at the geographic center of the Metroplex within the HEB
//   (Hurst-Euless-Bedford) tri-city area; established neighborhoods like
//   Bear Creek with 1960s-70s galvanized piping, newer developments like
//   Dominion at Bear Creek with PEX; highly expansive Blackland Prairie
//   clay soil; a concentration of 1980s-era multi-family and apartment
//   properties like Enclave at Bear Creek, so shared-line drain issues
//   affecting multiple units are genuinely relevant.
// - src/data/citySearchAnswers.ts (master, Euless): galvanized steel rusts
//   from the inside, so water pressure drops, water can run brown after it
//   sits, and leaks start at threaded joints; 1960s-70s homes are past the
//   usual life of that pipe; in older apartment complexes, units often share
//   drain lines, so a backup in one unit can come from a clog serving
//   several, and the property usually has a plumber it uses -- tell the
//   manager first and say whether neighbors are affected.
// - src/data/waterHardness.ts (master) contains NO hardness figure for San
//   Antonio, Grand Prairie, DeSoto, or Euless (it covers eight DFW cities
//   only), so no grains-per-gallon number is stated for those four cities
//   anywhere below; Bedford's 6.3 gpg comes from its own expansion entry.
// - Texas law requires calling 811 before excavation (already stated in the
//   repo's Houston, Austin, and San Marcos main-sewer-line-clog entries).
// GAPS (no fact invented to fill them): no permit rule or fee exists in the
// repo for any of these five cities, so no permit claim is made. No
// municipal water-provider name exists in the repo for any of them. No
// verified repipe or hydro-jetting prices exist in the repo, so none are
// stated -- the hydro jetting cost FAQ answers qualitatively only. No slab
// leak detection price beyond the cited Angi range is stated.
// WIRING (post-Sprint-2): in src/data/pageEnhancements.ts, import
// mainSewerBatch2CityServiceEnhancements from this file and spread it into
// cityServiceEnhancements AFTER the existing San Antonio, Grand Prairie,
// Bedford, DeSoto, and Euless expansion imports, so these entries win for
// their keys.

export const mainSewerBatch2CityServiceEnhancements: Record<string, PageEnhancement> = {
  "san-antonio/main-sewer-line-clog": {
    decisionTitle: "Main sewer line clogs in San Antonio: clearing, sewer line repair, or a slab problem?",
    decisionIntro:
      "A main sewer line clog in San Antonio usually comes down to which San Antonio the house sits in. In the historic neighborhoods, the lines are old and the city's aging sewer system is under strain, so root intrusion and pipe deterioration are the usual causes, and a line that has narrowed over decades backs up faster and stays clear for a shorter time after each clearing. In the newer suburbs spreading through Bexar, Comal, and Guadalupe counties, the more common causes are construction debris in a recently built main or a joint pulled apart by foundation shift in the limestone soil. Heavy rain adds a third pattern: an aging system can struggle in a downpour, so a backup that arrives with the storm may be system overload rather than a blockage in the house's own line. Clearing removes a blockage; sewer line repair fixes the pipe itself -- a cracked lateral, a separated joint, a collapsed section -- and a camera inspection tells which one the house needs before anyone proposes digging. Texas law requires calling 811 before excavation.",
    decisionItems: [
      "Mention whether your home is in a historic neighborhood or a newer suburb -- the likely cause changes completely.",
      "A backup that arrives with heavy rain may be the aging sewer system overloading, not a blockage in your line.",
      "Historic-area homes should consider root intrusion or aging pipe deterioration first.",
      "Newer suburban homes should consider construction debris or a foundation-shift joint issue in limestone soil.",
    ],
    providerTitle: "What a San Antonio plumber checks first",
    providerItems: [
      "Root intrusion and deterioration in older historic-area lines.",
      "Construction debris or joint misalignment in newer suburban mains.",
      "Foundation shift effects from limestone soil on underground line position.",
      "Camera inspection findings before recommending sewer line repair, and whether the problem sits in the slab lines.",
    ],
    safetyTitle: "Sewage backup safety in San Antonio",
    safetyItems: [
      "Stop using water in the home until the line is cleared.",
      "Avoid contact with backed-up wastewater.",
      "Ventilate the area if sewer gas odor is present.",
      "Keep children and pets away from any sewage that has reached floors or the yard.",
    ],
    preventionTitle: "Reducing repeat main-line clogs in San Antonio",
    preventionItems: [
      "Do not flush wipes, even ones labelled flushable -- they catch on older joints and roots.",
      "Have the line camera-inspected after a second backup in a year, rather than paying for a third clearing.",
      "Note any foundation movement when you call: limestone-soil shift stresses both sewer laterals and slab lines.",
    ],
    extraFaqs: [
      {
        question: "When does a San Antonio main sewer line clog need sewer line repair instead of just a clearing?",
        answer:
          "When the camera shows the pipe itself is damaged -- a cracked lateral, a separated joint, or a collapsed section -- clearing only buys time, because the blockage will form again at the same damaged spot. Repeated backups a few weeks apart point the same way. Angi's sewer line repair guide lists digging at $50-$250 per foot, so confirm the current range with the provider before any digging is agreed.",
      },
      {
        question: "What are the signs of a plumbing leak in a slab in San Antonio, and what does slab leak detection involve?",
        answer:
          "The usual signs are a warm patch on the floor, a water bill rising with no visible leak, or the sound of running water when every fixture is off -- and in San Antonio, limestone-soil foundation shift is a reason a slab line can start leaking. Slab leak detection is testing first: listening, pressure checks, and locating the leak before any floor is opened, not cutting into the slab at random. Angi lists detection at $150-$400.",
      },
      {
        question: "Who fixes a sewer backup in San Antonio -- SAWS or a plumber?",
        answer:
          "It depends on which side of the line the problem is on. SAWS, the San Antonio Water System, takes water and sewer emergency calls 24 hours a day, but it cannot repair plumbing on private property -- a backup inside the home or in the home's own lateral is a plumber's job. Water running in the street is a call to SAWS instead. SAWS's own advice for a suspected leak at home is to shut off the water at the meter and then call a plumber, and keep the plumber's dated receipt: reimbursement requests need receipts within 60 days after the repair, customers are eligible for one adjustment in a 12-month period, and the amount depends on the type of leak, so it is not guaranteed.",
      },
    ],
    extraLinks: [
      { label: "Sewer backup help in San Antonio", href: "/cities/san-antonio/sewer-backup-help" },
      { label: "Sewer line repair cost calculator", href: "/tools/sewer-line-repair-cost-calculator" },
      { label: "24-hour emergency plumber in San Antonio", href: "/cities/san-antonio/24-hour-emergency-plumber" },
    ],
  },

  "grand-prairie/main-sewer-line-clog": {
    decisionTitle: "Main sewer line clogs in Grand Prairie: floodplain water, old cast iron, or new construction?",
    decisionIntro:
      "A main sewer line clog in Grand Prairie has three usual causes, and which one applies depends mostly on where the property sits and when it was built. Parts of the city sit in or near the Trinity River and Johnson Creek floodplains, on the same expansive clay found across DFW, so during a big storm groundwater can seep into a cracked or older sewer line and overload it -- a backup that only appears when it pours points here first. In the older 1950s-1970s neighborhoods, the lines are often original cast iron, narrowed by decades of corrosion, and roots find the joints. In the newer growth areas, where the city's rapid growth spans several distinct plumbing-material generations rather than one dominant era, construction debris or a joint problem in a recently built main is more common. Clearing removes a blockage; sewer line repair fixes the pipe itself, and a camera inspection tells which one the property needs. For grease or roots that a cable snake only punches through, hydro jetting services use high-pressure water to scour the line, and a plumber may suggest hydro jet plumbing when the same line keeps clogging. Texas law requires calling 811 before excavation.",
    decisionItems: [
      "Mention whether your property is near the Trinity River or Johnson Creek floodplain, and whether the backup arrived with heavy rain.",
      "A backup that only appears when it pours may be groundwater infiltration, not a new clog in your line.",
      "Older 1950s-1970s neighborhoods should consider cast-iron pipe deterioration and root intrusion first.",
      "Newer growth areas should consider construction debris or a joint problem in a recently built main.",
    ],
    providerTitle: "What a Grand Prairie plumber checks first",
    providerItems: [
      "Groundwater infiltration likelihood given floodplain proximity and recent storm timing.",
      "Cast-iron drain line condition in older 1950s-1970s neighborhoods.",
      "Construction-era-appropriate pipe material, given the city's varied growth pattern.",
      "Camera inspection findings before recommending sewer line repair, and whether hydro jetting suits grease or root buildup.",
    ],
    safetyTitle: "Sewage backup safety in Grand Prairie",
    safetyItems: [
      "Stop using water in the home until the line is cleared.",
      "Avoid contact with backed-up wastewater.",
      "Ventilate the area if sewer gas odor is present.",
      "Keep children and pets away from any sewage that has reached floors or the yard.",
    ],
    preventionTitle: "Reducing repeat main-line clogs in Grand Prairie",
    preventionItems: [
      "Do not flush wipes, even ones labelled flushable -- they catch on older joints and roots.",
      "After a storm-timed backup, ask for a camera inspection once the line is clear, so you know whether the pipe itself is letting water in.",
      "Have the line camera-inspected after a second backup in a year, rather than paying for a third clearing.",
    ],
    extraFaqs: [
      {
        question: "Why does my Grand Prairie sewer back up only when it rains hard?",
        answer:
          "Because homes near the Trinity River and Johnson Creek floodplains can see higher groundwater during big storms, and that water seeps into cracked or older sewer lines and overloads them. If your drains back up only when it pours and run fine in dry weather, the pipe itself may be letting water in rather than blocked by anything you flushed. Ask the plumber for a camera inspection once the line is clear, so the cause is known before anyone proposes a repair.",
      },
      {
        question: "What does hydro jetting cost in Grand Prairie?",
        answer:
          "It depends on the job, not on a flat rate: whether the line is reachable through an outdoor cleanout, how long the run is, and whether the blockage is grease, roots, or scale. Hydro jetting services and hydro jet plumbing describe the same high-pressure-water method, which scours the inside of the pipe rather than just punching a hole through the clog the way a cable snake does. Ask the provider for a quote before work starts, and say what the camera found so the quote matches the actual blockage.",
      },
      {
        question: "My Grand Prairie home has a 1950s-1970s cast-iron sewer line. Is that a repair or a replacement?",
        answer:
          "A camera inspection decides it. A single cracked or root-damaged section can often be repaired, while a line that is corroded along its length or collapsing in several places usually needs a larger sewer line repair or replacement. Angi's sewer line repair guide lists digging at $50-$250 per foot, so confirm the current range with the provider before any digging is agreed, and remember Texas law requires calling 811 before excavation so buried utilities are marked first.",
      },
    ],
    extraLinks: [
      { label: "Sewer backup help in Grand Prairie", href: "/cities/grand-prairie/sewer-backup-help" },
      { label: "Sewer line repair cost calculator", href: "/tools/sewer-line-repair-cost-calculator" },
      { label: "Emergency drain cleaning in Grand Prairie", href: "/cities/grand-prairie/emergency-drain-cleaning" },
    ],
  },

  "bedford/main-sewer-line-clog": {
    decisionTitle: "Main sewer line clogs in Bedford: tree roots, clay soil, or a slab leak?",
    decisionIntro:
      "A main sewer line clog in Bedford usually starts with the trees. Bedford's mature, tree-heavy neighborhoods -- 1980s-era areas like Mayfair Hills among them -- sit over cast-iron sewer lines, and roots are drawn to the moisture in those lines, working into the joints and then catching paper and grease until the line backs up. The HEB area's expansive Blackland Prairie clay soil adds a second cause that applies regardless of neighborhood: as the clay swells and shrinks, it shifts buried lines and pulls joints apart, so a partly blocked line backs up faster. The city's water, around 107 PPM or 6.3 grains per gallon, is moderately hard, and scale buildup narrows older lines over time, giving roots something else to catch on. And because that same clay soil contributes to slab leak risk, a Bedford sewer problem sometimes turns out to be a plumbing leak in a slab instead -- a warm patch on the floor or a rising water bill with no visible leak points that way, and slab leak detection finds it by testing before any floor is opened. Clearing removes a blockage; sewer line repair fixes the pipe itself, and a camera inspection tells which one the house needs. Texas law requires calling 811 before excavation.",
    decisionItems: [
      "Mention whether your property is in a tree-heavy neighborhood -- in Bedford, that is the first question that matters.",
      "Homes in areas like Mayfair Hills should consider root intrusion into cast-iron lines first.",
      "A warm patch on the floor or a rising water bill with no visible leak may be a slab leak, not a sewer clog.",
      "Mention your home's construction era, since Bedford spans a 1960s-70s core through 1980s neighborhoods and newer areas.",
    ],
    providerTitle: "What a Bedford plumber checks first",
    providerItems: [
      "Root intrusion likelihood given Bedford's documented tree-heavy-lot pattern.",
      "Cast-iron sewer line condition typical of the 1960s-80s construction eras.",
      "Clay-soil-related line shift regardless of neighborhood, and scale narrowing from moderately hard water.",
      "Camera inspection findings before recommending sewer line repair, and slab leak detection when the signs point under the slab.",
    ],
    safetyTitle: "Sewage backup safety in Bedford",
    safetyItems: [
      "Stop using water in the home until the line is cleared.",
      "Avoid contact with backed-up wastewater.",
      "Ventilate the area if sewer gas odor is present.",
      "Keep children and pets away from any sewage that has reached floors or the yard.",
    ],
    preventionTitle: "Reducing repeat main-line clogs in Bedford",
    preventionItems: [
      "Do not flush wipes, even ones labelled flushable -- they catch on older joints and roots.",
      "Have the line camera-inspected after a second backup in a year, rather than paying for a third clearing.",
      "If drains clog every few months, ask whether hydro jetting services suit the line: high-pressure water scours roots and grease that a snake only punches through.",
    ],
    extraFaqs: [
      {
        question: "Why do tree-heavy Bedford neighborhoods get more sewer problems?",
        answer:
          "Roots are drawn to the moisture in sewer lines and work into the joints of older cast iron pipe, then catch paper and grease until the line backs up -- and Bedford's mature, tree-heavy neighborhoods, including 1980s-era areas like Mayfair Hills, have plenty of both old pipe and mature trees. If your drains clog every few months, a camera inspection will show whether roots are the cause and where, and hydro jetting services can scour the roots and grease out of the line rather than just punching a hole through them.",
      },
      {
        question: "What does slab leak detection cost, and what are the signs of a plumbing leak in a slab?",
        answer:
          "The signs are a warm patch on the floor, a water bill rising with no visible leak, or the sound of running water when every fixture is off. In Bedford, the expansive Blackland Prairie clay soil that shifts buried sewer lines also stresses the lines under the slab, which is why a sewer complaint sometimes turns out to be a slab leak. Slab leak detection is testing first -- listening and pressure checks to locate the leak before any floor is opened. Angi lists detection at $150-$400, and slab leak repair at $630-$4,400 with an average of $2,280.",
      },
      {
        question: "Does Bedford's water hardness affect sewer lines?",
        answer:
          "It can, indirectly. Bedford's water measures around 107 PPM, about 6.3 grains per gallon, which is moderately hard, and scale buildup narrows older lines over time -- and a narrowed line gives roots and grease more to catch on. Hardness alone rarely causes a sewer clog, but in a home with cast-iron lines from the 1960s-80s it is one more reason a drain that was cleared a few months ago slows down again sooner than it should.",
      },
    ],
    extraLinks: [
      { label: "Sewer backup help in Bedford", href: "/cities/bedford/sewer-backup-help" },
      { label: "Slab leak repair cost calculator", href: "/tools/slab-leak-repair-cost-calculator" },
      { label: "24-hour emergency plumber in Bedford", href: "/cities/bedford/24-hour-emergency-plumber" },
    ],
  },

  "desoto/main-sewer-line-clog": {
    decisionTitle: "Main sewer line clogs in DeSoto: roots in old cast iron, or supply lines the same age?",
    decisionIntro:
      "A main sewer line clog in DeSoto's established neighborhoods usually starts with the era the house was built in. Most DeSoto homes were built between the 1970s and 1999, and the older neighborhoods still run original cast iron sewer lines, which corrode from the inside and let mature-tree roots into the joints -- a line that clogs again weeks after a clearing usually has a cause the clearing did not remove. The area's expansive clay soil, common across southern Dallas County, adds line shift on top of the roots. And the supply lines in these same houses deserve a mention on a sewer call: original copper or galvanized supply lines from the 1970s-1999 era are now reaching the age where pinhole leaks and corrosion become more common, and discoloration or a change in water quality can be the first warning. One pinhole leak is usually a patch, but two or three leaks in a year -- or galvanized pipe with brown water -- is the point to ask the plumber about home repiping, and to price repiping services or a whole house repiping alongside the sewer work instead of paying for the same walls to be opened twice. Clearing removes a blockage; sewer line repair fixes the pipe itself, and a camera inspection tells which one the house needs. Texas law requires calling 811 before excavation.",
    decisionItems: [
      "Mention your home's approximate construction era, since DeSoto's housing stock is concentrated in the 1970s-1999 era.",
      "Established neighborhoods should consider root intrusion into cast iron sewer lines first.",
      "Clay-soil-related line shift is a relevant factor common to southern Dallas County.",
      "Mention any pinhole leaks, brown water, or discoloration too -- the supply lines are often the same age as the sewer line.",
    ],
    providerTitle: "What a DeSoto plumber checks first",
    providerItems: [
      "Root intrusion likelihood given mature tree growth in established neighborhoods.",
      "Cast iron sewer line condition typical of 1970s-90s construction.",
      "Clay-soil-related line shift common to southern Dallas County.",
      "Supply-line condition alongside the sewer line: pinhole leaks and corrosion in original copper or galvanized pipe, and whether repiping services suit the house.",
    ],
    safetyTitle: "Sewage backup safety in DeSoto",
    safetyItems: [
      "Stop using water in the home until the line is cleared.",
      "Avoid contact with backed-up wastewater.",
      "Ventilate the area if sewer gas odor is present.",
      "Keep children and pets away from any sewage that has reached floors or the yard.",
    ],
    preventionTitle: "Reducing repeat main-line clogs in DeSoto",
    preventionItems: [
      "Do not flush wipes, even ones labelled flushable -- they catch on older joints and roots.",
      "Have the line camera-inspected after a second backup in a year, rather than paying for a third clearing.",
      "Do not ignore brown water or discoloration: it can signal pipe corrosion, and a corroding supply line deserves a look while the plumber is already at the house.",
    ],
    extraFaqs: [
      {
        question: "Pinhole leak in a DeSoto home: patch it or repipe?",
        answer:
          "One pinhole leak in 40-year-old copper is usually a patch, but it is a warning: the same water and age affect the rest of the pipe. If you have had two or three leaks in a year, or the pipe is galvanized and the water runs brown, ask the plumber to price a partial or whole-house repipe alongside the repair. That is the point where home repiping stops being a future project and starts being the cheaper way to stop the leaks coming one at a time.",
      },
      {
        question: "What do home repiping and repiping services actually involve?",
        answer:
          "Repiping services replace the aging supply lines in a house -- the original copper or galvanized pipe that has reached pinhole-leak and corrosion age -- with new pipe, run in sections so the house is not left without water any longer than needed. A whole house repiping replaces all of the supply lines rather than one run, which suits a 1970s-1999 DeSoto home where the pipe is the same age throughout. It is priced per house, so ask for the repipe price alongside the sewer line repair price while the plumber is already measuring the job.",
      },
      {
        question: "When is a DeSoto sewer clog a sewer line repair, not a clearing?",
        answer:
          "When the camera shows the pipe itself is damaged -- roots grown through a joint, a section corroded thin, or a line shifted by clay soil -- clearing only buys time, because the blockage will form again at the same damaged spot. Repeated backups a few weeks apart point the same way. Angi's sewer line repair guide lists digging at $50-$250 per foot, so confirm the current range with the provider before any digging is agreed, and remember Texas law requires calling 811 before excavation so buried utilities are marked first.",
      },
    ],
    extraLinks: [
      { label: "Whole-house repipe cost calculator", href: "/tools/repipe-cost-calculator" },
      { label: "Sewer line repair cost calculator", href: "/tools/sewer-line-repair-cost-calculator" },
      { label: "Sewer backup help in DeSoto", href: "/cities/desoto/sewer-backup-help" },
    ],
  },

  "euless/main-sewer-line-clog": {
    decisionTitle: "Main sewer line clogs in Euless: galvanized pipe, shared lines, or clay soil?",
    decisionIntro:
      "A main sewer line clog in Euless depends on which part of the city the property sits in, because Euless holds several plumbing eras within a few miles of each other. Euless sits at the geographic center of the Metroplex, in the HEB tri-city area, and its established neighborhoods like Bear Creek still run 1960s-70s galvanized piping, while newer developments like Dominion at Bear Creek were built with PEX. The highly expansive Blackland Prairie clay soil across the HEB area shifts buried lines and pulls joints apart, and it also stresses the lines under the slab, so a sewer complaint here is sometimes a slab leak instead -- slab leak detection finds that by testing before any floor is opened. Then there is the pattern that belongs to Euless alone: a concentration of 1980s-era multi-family and apartment properties like Enclave at Bear Creek, where units share drain lines, so a backup in one unit can come from a clog serving several. Clearing removes a blockage; sewer line repair fixes the pipe itself, and a camera inspection tells which one the property needs. For grease or roots in a shared line, hydro jetting services use high-pressure water to scour the full diameter rather than just punching a hole through the clog. Texas law requires calling 811 before excavation.",
    decisionItems: [
      "Mention whether your property is an established single-family home, a 1980s-era multi-family building, or a newer development -- the likely cause changes with it.",
      "In a multi-family building, say whether other units are affected: a shared line points to a different fix.",
      "Established neighborhood homes should consider aging galvanized or cast-iron pipe first.",
      "A warm patch on the floor or a rising water bill may be a slab leak, not a sewer clog -- mention it when you call.",
    ],
    providerTitle: "What a Euless plumber checks first",
    providerItems: [
      "Whether the backup is in one unit's fixtures or a shared line serving several units.",
      "Aging galvanized pipe condition in established neighborhoods like Bear Creek, and PEX in newer developments like Dominion at Bear Creek.",
      "Clay-soil-related line shift across the HEB area, and whether the signs point to a slab leak.",
      "Camera inspection findings before recommending sewer line repair, and whether hydro jetting suits a shared-line grease or root buildup.",
    ],
    safetyTitle: "Sewage backup safety in Euless",
    safetyItems: [
      "Stop using water in the home until the line is cleared.",
      "Avoid contact with backed-up wastewater.",
      "Ventilate the area if sewer gas odor is present.",
      "Keep children and pets away from any sewage that has reached floors or the yard.",
    ],
    preventionTitle: "Reducing repeat main-line clogs in Euless",
    preventionItems: [
      "Do not flush wipes, even ones labelled flushable -- they catch on older joints and roots.",
      "Have the line camera-inspected after a second backup in a year, rather than paying for a third clearing.",
      "In a multi-family building, keep the property manager's number with the plumber's: a shared-line clog is the manager's call as well as yours.",
    ],
    extraFaqs: [
      {
        question: "Drain backing up in a Euless apartment: who do I call?",
        answer:
          "Tell the manager first, and say whether neighbors are affected. In older apartment complexes, units often share drain lines, so a backup in one unit can come from a clog serving several, and the property usually has a plumber it uses. If sewage is spreading and no one answers, stop using water and call for emergency help -- and mention it is a shared line, since that changes what the plumber brings.",
      },
      {
        question: "My Euless home still has galvanized pipe. Is it time for repiping services?",
        answer:
          "Galvanized steel rusts from the inside, so water pressure drops, water can run brown after it sits, and leaks start at threaded joints -- and homes from the 1960s-70s in areas like Bear Creek are past the usual life of that pipe. When one section fails, ask the plumber about the condition of the rest: that is the point where home repiping, replacing the aging supply lines with new pipe, is worth pricing alongside the sewer work instead of patching one joint at a time.",
      },
      {
        question: "Can hydro jetting clear a shared drain line in a Euless apartment building?",
        answer:
          "It is often the right tool for one. Hydro jetting services use high-pressure water to scour the inside of the pipe, which clears grease and roots across the full diameter of a shared line -- a cable snake tends to punch a hole through the clog and leave the rest behind, so the backup returns sooner. The building manager and the plumber coordinate access, since the cleanout for a shared line may not be inside your unit.",
      },
    ],
    extraLinks: [
      { label: "Sewer backup help in Euless", href: "/cities/euless/sewer-backup-help" },
      { label: "Whole-house repipe cost calculator", href: "/tools/repipe-cost-calculator" },
      { label: "Emergency drain cleaning in Euless", href: "/cities/euless/emergency-drain-cleaning" },
    ],
  },
};
