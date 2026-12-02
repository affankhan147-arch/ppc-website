import type { PageEnhancement } from "./pageEnhancements";

// Houston H-3 / H-4 content-depth expansion (Batch C follow-on, PH H-3/H-4).
// SCOPE CORRECTION: the assignment asked for the "10 weakest REMAINING
// Houston combos", but Houston has exactly 10 combos and Batch C already
// deepened 2 of them (same-day-plumber-connection, sewer-backup-help).
// Only 8 remain, and all 8 are covered here. The 5 named in the assignment
// (toilet-overflow-emergency, water-heater-emergency,
// sink-and-shower-drain-backup, commercial-emergency-plumbing,
// main-sewer-line-clog) plus the only 3 left after them (burst-pipe-emergency,
// 24-hour-emergency-plumber, emergency-drain-cleaning).
// The last two already clear 600 body words (722 / 857) and already carry
// complete entries in cityServiceEnhancementsTexas.ts; their replacements
// below keep every fact from those entries and add the H-3 depth and the
// H-4 local FAQs. The other six replace the short Batch 9 entries in
// cityServiceEnhancementsHoustonExpansion.ts (master 2521c223).
// Facts used below are grounded, not invented — repo data only:
// - src/data/cities.ts (master): Houston, Harris County; Greater Houston
//   area including Harris, Fort Bend, and Montgomery counties.
// - src/data/cityServiceEnhancementsHoustonExpansion.ts (Batch 9, master):
//   Houston sits on expansive Gulf Coast clay/gumbo soil that shifts with
//   moisture, causing foundation movement that stresses slab-based supply
//   and drain lines; older inner-loop neighbourhoods (The Heights, Montrose,
//   Oak Forest, and similar early-to-mid-20th-century areas) have original
//   cast-iron drain pipes and clay sewer laterals prone to corrosion /
//   tuberculation and root intrusion; flat terrain and heavy rainfall /
//   hurricane exposure can overload the sewer system and cause backups and
//   backflow during major rain events; newer suburbs (Katy, Cypress, Sugar
//   Land, The Woodlands area), built from the 1990s-2020s, commonly have PEX
//   plumbing and slab-on-grade construction; Winter Storm Uri (February 2021)
//   caused widespread burst-pipe damage across the Houston area.
// - src/data/cityServiceEnhancementsTexas.ts (master, Houston entries):
//   heavy clay soil, frequent heavy rains, aging infrastructure, backwater
//   valves; City of Houston 311 takes water leak reports 24 hours a day
//   and water coming up in the street or at the city meter is a City repair;
//   an overflowing outdoor cleanout points to a blocked main line; cable
//   snake for most clogs, hydro jetting for grease or roots; camera
//   inspection when the same drain keeps clogging.
// - src/data/citySearchAnswers.ts (master, Houston set): 311 takes water
//   leak reports 24 hours a day; leaks inside the home or in the home's own
//   pipes are a plumber's job; backups often show up during or after heavy
//   rain; an overflowing outdoor cleanout points to a blocked main line.
// - Batch C staged file (same-day entry): whether a home sits on a slab or
//   pier-and-beam foundation changes access and the likely failure point;
//   scale buildup is relevant on Houston water heater / fixture calls.
// - "Texas law requires calling 811 before excavation" is the wording
//   already used in the staged San Marcos main-sewer-line-clog entry.
// GAPS (no fact invented to fill them): src/data/waterHardness.ts has NO
// Houston entry, so no hardness figure in grains per gallon is stated for
// Houston anywhere below (scale is mentioned only generically). No Houston
// permit rule or fee exists in the repo, so no permit claim is made. No
// prices, statistics, addresses, testimonials, or named experts anywhere.
// WIRING (post-Sprint-2): in src/data/pageEnhancements.ts, import
// houstonH1H7CityServiceEnhancements from this file and spread it into
// cityServiceEnhancements AFTER the existing Houston expansion import, so
// these entries win for their keys. NOTE: spread it AFTER the
// ...texasCityServiceEnhancements spread as well — the Texas spread comes
// last in the current list and currently wins the houston/24-hour-
// emergency-plumber and houston/emergency-drain-cleaning keys, so spreading
// this file before it would leave those two keys on the old Texas entries.

export const houstonH1H7CityServiceEnhancements: Record<string, PageEnhancement> = {
  "houston/toilet-overflow-emergency": {
    decisionTitle: "Toilet overflows in Houston: clog, main line, or storm backpressure?",
    decisionIntro:
      "Houston toilet overflows split into two very different situations, and telling them apart saves a wasted call. The first is the ordinary one: a single toilet clogged by paper, wipes, or something that should never have been flushed, in a house where every other fixture drains normally. The second is the Houston one. This city is flat, its soil is expansive Gulf Coast clay that swells and shrinks with wet and dry spells, and its sewers can overload during the heavy downpours the Gulf Coast is known for, so a toilet that overflows on its own during or just after heavy rain, or fills while the shower or tub is draining, may be showing backpressure from a loaded sewer or a blocked main line rather than a clog in the bowl. Older inner-loop homes in The Heights, Montrose, and Oak Forest add another wrinkle: original cast-iron drains and clay sewer laterals narrowed by corrosion and root intrusion, so a toilet that used to clear with a plunger now overflows again within days. Newer homes in Katy, Cypress, Sugar Land, and The Woodlands area more often see a straightforward fixture clog or construction debris in a recently built line.",
    decisionItems: [
      "Turn the oval valve on the wall behind the toilet clockwise until it stops -- if the bowl stops rising, it is a single clog.",
      "An overflow that starts during or just after heavy rain, with no clog in the bowl, may be backpressure from an overloaded sewer rather than a fixture problem.",
      "When the tub or shower fills at the same time as the toilet, the blockage is in a shared line or the main, not the toilet trap.",
      "Mention the home's era when you call: original cast iron in the inner loop behaves differently from PEX in the newer suburbs.",
    ],
    providerTitle: "What a Houston plumber checks first",
    providerItems: [
      "Whether the blockage is in the toilet trap, the branch line, or the main sewer line.",
      "Whether the overflow lines up with heavy rainfall and municipal sewer load.",
      "Corrosion and root narrowing in older inner-loop cast-iron and clay lines when overflows recur.",
      "Whether the shutoff valve behind the toilet still closes -- older valves often seize.",
    ],
    safetyTitle: "Toilet overflow safety in Houston",
    safetyItems: [
      "Stop using all water in the home if the overflow is sewage rather than clean tank water.",
      "Keep people and pets out of water that has reached the floor.",
      "Do not keep plunging if another fixture rises -- that pushes the blockage further down the line.",
      "Mop up with disinfectant once the water is stopped; sewage water is not clean water.",
    ],
    preventionTitle: "Avoiding the next Houston toilet overflow",
    preventionItems: [
      "Only toilet paper goes down a toilet -- wipes catch on older joints and roots even when the packet says flushable.",
      "Test the shutoff valve behind each toilet once a year so it turns when you need it.",
      "If the toilet overflows again within days of a plunging, ask for a camera check of the line instead of a third plunge.",
    ],
    extraFaqs: [
      {
        question: "My Houston toilet overflowed during a heavy downpour. Is that a clog or the city sewer?",
        answer:
          "It may be neither a clog in the bowl nor a fault in your own line. Houston is flat, and during a heavy Gulf Coast downpour the municipal sewer can overload and push water back up through the lowest fixtures, often a ground-floor toilet. If the bowl drained normally before the rain, stop using water and call for help; a plumber can check whether the main line is blocked or the backup came from the overloaded sewer. Water running in the street is a City of Houston matter -- report it through 311.",
      },
      {
        question: "Where is the shutoff valve for a toilet in an older Houston home, and what if it will not turn?",
        answer:
          "It is the oval valve on the wall or floor behind the toilet -- turn it clockwise until it stops. In older inner-loop homes in The Heights, Montrose, and Oak Forest, that valve may not have been turned in decades and can seize. Do not force it hard enough to snap it; shut off the main valve instead and mention the seized valve when you call, so the plumber brings a replacement.",
      },
      {
        question: "Why does my Houston toilet keep overflowing a few days after a plunger fixes it?",
        answer:
          "Because the blockage the plunger moved is further down than the trap -- usually corrosion narrowing an older cast-iron line, roots in a clay lateral, or a partial blockage in the shared line. Each plunge clears enough for a few days and then it builds up again. A camera inspection shows where the narrowing sits before anyone proposes a bigger repair.",
      },
    ],
    extraLinks: [
      { label: "Emergency drain cleaning in Houston", href: "/cities/houston/emergency-drain-cleaning" },
      { label: "Sewer backup help in Houston", href: "/cities/houston/sewer-backup-help" },
      { label: "24-hour emergency plumber in Houston", href: "/cities/houston/24-hour-emergency-plumber" },
    ],
  },

  "houston/water-heater-emergency": {
    decisionTitle: "Water heater emergencies in Houston",
    decisionIntro:
      "Houston is hard on water heaters in ways that have little to do with the heater itself. The city's humid air and high water table speed up corrosion on an older tank, especially one sitting in a garage or utility closet that never fully dries out, while the expansive clay soil underneath the slab shifts with wet and dry spells and can stress the lines feeding the unit. In older inner-loop homes in The Heights, Montrose, and Oak Forest, the emergency is usually an aging tank near the end of its life, with sediment settled at the bottom and a relief valve that has not been tested in years. In newer suburbs such as Katy, Cypress, Sugar Land, and The Woodlands area, tankless units are far more common, and they tend to fail differently, on scale buildup, an ignition fault, or an error code rather than a rusted tank. Hurricane-season outages add a third pattern: a heater that is fine mechanically but has no power or gas to run on, which looks like a breakdown until the supply is checked. Mention the unit's type, its approximate age, and whether the problem started during or after a storm when you call, because a tank problem, a tankless problem, and a supply problem go to different fixes.",
    decisionItems: [
      "No hot water plus a popping or rumbling tank usually means sediment at the bottom, not a dead heater.",
      "Water coming from the tank body itself means a corroded tank that cannot be patched -- replacement, not repair.",
      "A tankless unit showing an error code after a storm may have lost power or gas rather than broken down.",
      "Mention the unit's type and approximate age when you call: tank and tankless failures go to different fixes.",
    ],
    providerTitle: "What a Houston plumber checks first",
    providerItems: [
      "Tank age and corrosion, worst where a garage or utility closet stays damp in Houston humidity.",
      "Sediment depth in the tank, and whether the relief valve has been tested recently.",
      "Tankless error codes and scale buildup on the heat exchanger in newer suburban installs.",
      "Whether power or gas supply was interrupted during a storm before assuming the unit itself failed.",
    ],
    safetyTitle: "Water heater safety in Houston",
    safetyItems: [
      "Water pooling under the tank plus a gas smell: leave the area and do not touch switches or appliances.",
      "A relief valve discharging steadily is not normal -- shut the unit down and call for help.",
      "Scorch marks or a melted vent pipe mean the unit should not be restarted.",
      "Turn off the water supply to a leaking tank before mopping up, so the leak cannot keep feeding the floor.",
    ],
    preventionTitle: "Making a Houston water heater last",
    preventionItems: [
      "Flush sediment from a tank heater regularly -- sediment and scale are what kill Houston tanks early.",
      "Descale a tankless unit on schedule; a tankless heater cutting out mid-shower here is most often scale on the heat exchanger.",
      "Check the anode rod on an older tank: once it is gone, the tank itself starts corroding.",
    ],
    extraFaqs: [
      {
        question: "Why does my Houston water heater keep failing after storms?",
        answer:
          "Two storm effects hit Houston heaters. First, hurricane-season outages cut power or gas, so a heater that is mechanically fine cannot run -- check the supply before assuming a breakdown. Second, a tank in a damp garage corrodes faster in Houston's humidity, and a storm is often when a weakened tank finally gives way. If the tank itself is leaking, it needs replacement; if it stopped after an outage, it may only need the supply restored and a restart.",
      },
      {
        question: "Tank or tankless -- which one fails more often in a Houston home?",
        answer:
          "They fail differently rather than more or less often. Older tank units in inner-loop homes usually fail on corrosion and sediment after years in a humid garage or closet. Tankless units, common in newer homes in Katy, Cypress, Sugar Land, and The Woodlands area, usually fail on scale buildup on the heat exchanger, an ignition fault, or an error code. The fix and the parts are different, so tell the dispatcher which type you have.",
      },
      {
        question: "My Houston water heater is in the garage and the outside of the tank is rusting. Is that urgent?",
        answer:
          "Surface rust on the jacket is common in a humid Houston garage and is not an emergency by itself. It becomes urgent if water is pooling under the tank, the relief valve is discharging, or the rust is at a fitting or the base of the tank. Check whether the floor under the tank is wet, and if it is, turn off the water supply to the tank and call for help.",
      },
    ],
    extraLinks: [
      { label: "Water heater repair-or-replace calculator", href: "/tools/water-heater-repair-or-replace-calculator" },
      { label: "Water hardness by city: what it does to your water heater", href: "/blog/dfw-water-hardness-by-city-what-it-does-to-your-water-heater" },
      { label: "24-hour emergency plumber in Houston", href: "/cities/houston/24-hour-emergency-plumber" },
    ],
  },

  "houston/sink-and-shower-drain-backup": {
    decisionTitle: "Sink and shower drain backups in Houston",
    decisionIntro:
      "A sink or shower backing up in Houston usually starts as a local clog, hair and soap scum in the shower, grease in the kitchen sink, but the city's housing stock decides what happens next. In older inner-loop homes in The Heights, Montrose, and Oak Forest, the fixture drains are often original cast iron that has narrowed with corrosion and tuberculation over decades, so a drain that was cleared a few months ago slows down again sooner than it should, and a plunger only buys a little time. In newer homes in Katy, Cypress, Sugar Land, and The Woodlands area, built from the 1990s onward with PEX plumbing and slab-on-grade construction, the more common causes are construction debris in a recently built line or grease hardening in a PVC main. And Houston's flat terrain and heavy Gulf Coast downpours add a pattern neither kind of house escapes: when several fixtures back up together during or just after heavy rain, or the toilet gurgles while the shower drains, the blockage is past the trap in a line those fixtures share, or the municipal sewer is overloaded, and no amount of plunging at one fixture will clear it.",
    decisionItems: [
      "One slow sink or shower is usually a local clog a plunger or hand snake can clear.",
      "Two fixtures backing up together, or gurgling from another drain as one empties, points to a shared line.",
      "Mention whether the backup started during or after heavy rain -- a storm-timed backup may be sewer overload, not a clog.",
      "If the backup returns weeks after a clearing, say so: corrosion, roots, or a deeper blockage is more likely than a new clog.",
    ],
    providerTitle: "What a Houston plumber checks first",
    providerItems: [
      "Whether the clog is in the fixture trap or further down the shared line.",
      "Corrosion narrowing older cast-iron fixture drains in inner-loop homes.",
      "Grease in kitchen lines and hair and soap buildup in shower drains.",
      "Whether the toilet or tub is affected too, which changes the diagnosis entirely.",
    ],
    safetyTitle: "When a Houston sink or shower backup is urgent",
    safetyItems: [
      "Sewage coming up through the tub, shower, or floor drain means stop using water until the line is cleared.",
      "Standing water that reaches electrical outlets or appliances is a power risk first.",
      "Do not pour chemical drain cleaner into standing water -- it can damage older cast-iron pipes and newer PVC fittings alike.",
      "A backup combined with a strong sewer smell through the house needs the area ventilated and the water off.",
    ],
    preventionTitle: "Keeping Houston sinks and showers draining",
    preventionItems: [
      "Use a hair catcher in the shower -- it is the cheapest fix for the most common Houston shower clog.",
      "Keep grease out of the kitchen sink; it hardens and catches on corrosion and rough joints in older lines.",
      "Run water through guest-bathroom drains that go unused for weeks so the trap seal does not dry out and let sewer gas in.",
    ],
    extraFaqs: [
      {
        question: "Why do my Houston sink and shower back up together after heavy rain?",
        answer:
          "Because the sink and the shower share a drain line, and the blockage, or the overload, sits past the point where the two join. In Houston that often happens during or just after a heavy downpour, when the municipal sewer is loaded and water has nowhere to go except up through the lowest drain. That needs a plumber with a snake or camera, not a stronger plunger. If water is running in the street, report it to the City of Houston through 311.",
      },
      {
        question: "Why does the same Houston drain keep clogging after it was cleared?",
        answer:
          "A drain that clogs again weeks after a clearing usually has a cause the clearing did not remove: corrosion narrowing an older cast-iron line in an inner-loop home, root intrusion in a clay lateral, or a partial blockage further down the shared line. A camera inspection shows which one it is before anyone proposes a bigger repair.",
      },
    ],
    extraLinks: [
      { label: "Emergency drain cleaning in Houston", href: "/cities/houston/emergency-drain-cleaning" },
      { label: "Main sewer line clog in Houston", href: "/cities/houston/main-sewer-line-clog" },
      { label: "Sewer backup help in Houston", href: "/cities/houston/sewer-backup-help" },
    ],
  },

  "houston/commercial-emergency-plumbing": {
    decisionTitle: "Commercial plumbing emergencies in Houston",
    decisionIntro:
      "A commercial plumbing emergency in Houston rarely looks like a residential one, because the buildings do not. Older downtown and inner-loop commercial buildings often still run on original cast-iron and clay infrastructure, so a failure there tends to be an aging-pipe failure, a corroded drain, a joint separated by the same expansive clay soil that moves foundations across the city. Newer retail and office corridors in Katy, Cypress, Sugar Land, and The Woodlands area are built on PEX and slab-on-grade construction from the 1990s onward, where the more common emergency is fixture wear from high daily traffic or a problem still inside a builder warranty. Heavy rain adds urgency that is specific to this city: Houston is flat, its sewers can overload in a Gulf Coast downpour, and a business on a low-lying street can see a backup arrive with the storm rather than with a clog. In a multi-tenant building the shutoff is often in a utility room or a shared riser rather than inside the affected unit, so the first job is finding it before water reaches stock, equipment, or other tenants.",
    decisionItems: [
      "Know where the building shutoff is before an emergency -- in a multi-tenant block it is rarely inside your own unit.",
      "A drain backup that affects more than one unit points to a shared line, and the building owner or manager needs to know at once.",
      "Mention the business type when calling: a restaurant drain backup and an office leak need different equipment on the truck.",
      "Heavy rain changes the triage: a backup that arrives with a storm may be sewer overload on a low-lying street, not a clog in the building.",
    ],
    providerTitle: "What a Houston commercial plumber checks first",
    providerItems: [
      "The building shutoff and riser layout, so water can be stopped without shutting down the whole block.",
      "Whether the problem is in one unit's fixtures or the shared building line.",
      "Aging supply and drain line condition in older downtown and inner-loop commercial buildings.",
      "Grease buildup in restaurant lines, the most common commercial drain cause.",
    ],
    safetyTitle: "Commercial plumbing safety in Houston",
    safetyItems: [
      "Sewage in a food-service area means the area stops serving until it is cleared and cleaned.",
      "Water near electrical panels, servers, or kitchen equipment is a power risk first.",
      "Post a notice and keep customers and staff out of affected areas until the water is stopped.",
      "Do not keep trading through an active leak -- water damage spreads faster than the repair queue.",
    ],
    preventionTitle: "Keeping a Houston business running",
    preventionItems: [
      "Schedule grease-trap and drain maintenance on a routine cycle, not after the first backup.",
      "Test building shutoff valves yearly so they turn when an emergency needs them.",
      "Keep the property manager's emergency number and the plumber's number together at the front desk, not in one person's phone.",
    ],
    extraFaqs: [
      {
        question: "A drain backs up in my Houston restaurant during a storm. What do I do first?",
        answer:
          "Stop using water in the affected area, keep staff and customers away from any sewage, and stop serving from that area until it is cleared and cleaned. Then call for commercial help and tell them it is a restaurant and that the backup arrived with the storm: grease buildup is the most common restaurant cause, and a storm-timed backup on a low-lying Houston street may also be sewer overload. Keep a written record of the outage for insurance and the landlord.",
      },
      {
        question: "Where is the water shutoff in a multi-tenant Houston building?",
        answer:
          "Usually in a utility room or on a shared riser, not inside your own unit, and in a larger building there may be one shutoff per floor or per riser rather than one for the whole block. Find it before an emergency, and keep the property manager's emergency number with it: in a multi-tenant building, access and shutoffs run through the manager.",
      },
      {
        question: "Does a Houston business on a low-lying street need a backwater valve?",
        answer:
          "It is worth asking a plumber. Houston is flat, its sewers can overload in a heavy Gulf Coast downpour, and a backwater valve is designed to stop sewage flowing back into a building when the sewer surcharges. Whether one suits your line depends on where the line runs and how the building connects to the sewer -- a plumber who has seen the layout can say.",
      },
    ],
    extraLinks: [
      { label: "24-hour emergency plumber in Houston", href: "/cities/houston/24-hour-emergency-plumber" },
      { label: "Emergency drain cleaning in Houston", href: "/cities/houston/emergency-drain-cleaning" },
      { label: "Sewer backup help in Houston", href: "/cities/houston/sewer-backup-help" },
    ],
  },

  "houston/main-sewer-line-clog": {
    decisionTitle: "Main sewer line clogs in Houston",
    decisionIntro:
      "A main sewer line clog in Houston has three usual suspects, and which one applies depends mostly on the age of the house and the street it sits on. In older inner-loop neighbourhoods such as The Heights, Montrose, and Oak Forest, the laterals are often original clay, laid when the house was built in the early-to-mid 20th century, and decades of root intrusion from mature trees plus corrosion have narrowed them; the city's expansive Gulf Coast clay makes it worse, because the soil swells and shrinks with wet and dry spells and can pull joints apart so a partly blocked line backs up faster. In newer suburbs, Katy, Cypress, Sugar Land, and The Woodlands area, built from the 1990s onward on slab-on-grade construction with PVC mains, the more common cause is construction debris or a joint problem in a recently built line. The third suspect belongs to the whole city: Houston is flat, its sewers can overload during the heavy downpours the Gulf Coast is known for, and a backup that arrives with a storm may be municipal overload rather than anything wrong with the house's own line. A camera inspection settles which of the three it is before anyone proposes digging, and Texas law requires calling 811 before excavation.",
    decisionItems: [
      "Several drains backing up at once, sewage at the lowest drain, or an overflowing outdoor cleanout usually means the main line, not one fixture.",
      "Mention whether the backup arrived with heavy rain: a storm-timed backup may be municipal overload rather than a blockage in your line.",
      "Older inner-loop homes should consider root intrusion or corrosion in a clay lateral first.",
      "Newer suburban homes should consider construction debris or a joint problem in a recently built PVC main.",
    ],
    providerTitle: "What a Houston plumber checks first",
    providerItems: [
      "Camera inspection of the main line for offset joints where expansive clay soil has shifted the line.",
      "Root intrusion and corrosion in older clay laterals near mature trees.",
      "Construction debris or joint misalignment in newer suburban PVC mains.",
      "Cleanout access appropriate to the property's era, and whether a backwater valve is installed on a low-lying street.",
    ],
    safetyTitle: "Sewage backup safety in Houston",
    safetyItems: [
      "Stop using water in the home until the line is cleared.",
      "Avoid contact with backed-up wastewater.",
      "Ventilate the area if sewer gas odor is present.",
      "Keep children and pets away from any sewage that has reached floors or the yard.",
    ],
    preventionTitle: "Reducing repeat main-line clogs in Houston",
    preventionItems: [
      "Do not flush wipes, even ones labelled flushable -- they catch on older joints and roots.",
      "Have the line camera-inspected after a second backup in a year, rather than paying for a third clearing.",
      "If your street is low-lying, ask the plumber whether a backwater valve suits your line.",
    ],
    extraFaqs: [
      {
        question: "My Houston sewer backs up every time it rains hard. Is that my line or the city's?",
        answer:
          "It can be either, and the timing is the clue. If the backup only appears during or just after a heavy downpour and clears when the rain stops, the municipal sewer may be overloaded -- Houston is flat, and a loaded sewer pushes water back up through the lowest drains. If it also happens in dry weather, or only when you run water inside, the blockage is more likely in your own lateral. A camera inspection shows which it is, and water running in the street should be reported to the City of Houston through 311.",
      },
      {
        question: "Do I need a camera inspection before anyone digs up my Houston sewer line?",
        answer:
          "Yes -- a camera inspection shows the exact cause and location before any digging is proposed: roots, a separated joint where clay soil has shifted the line, corrosion in an older lateral, or debris in a newer main. Without it, a repair can easily dig in the wrong place. Texas law also requires calling 811 before excavation, so the buried utilities are marked first.",
      },
      {
        question: "What does Houston clay soil do to a sewer line?",
        answer:
          "Houston sits on expansive Gulf Coast clay that swells when it rains and shrinks when it dries. That movement pulls on buried lines and can separate joints in older clay laterals, so a partly blocked line backs up faster and a joint that was sound for years starts leaking or catching debris. It is one reason a Houston sewer problem is often a soil problem as well as a pipe problem -- mention any foundation movement when you call.",
      },
    ],
    extraLinks: [
      { label: "Sewer backup help in Houston", href: "/cities/houston/sewer-backup-help" },
      { label: "Sewer line repair cost calculator", href: "/tools/sewer-line-repair-cost-calculator" },
      { label: "24-hour emergency plumber in Houston", href: "/cities/houston/24-hour-emergency-plumber" },
    ],
  },

  "houston/burst-pipe-emergency": {
    decisionTitle: "Burst pipes in Houston: soil stress or freeze?",
    decisionIntro:
      "Burst pipes in Houston most often trace back to two very different causes, and confusing them wastes the first hour. The slow one is the city's expansive Gulf Coast clay: as the soil swells and shrinks with wet and dry spells, it moves foundations and stresses the slab-based supply and drain lines underneath, so a leak can start as an unexplained hot spot on the floor or a rising water bill long before any pipe visibly bursts. The sudden one is a hard freeze. Houston homes were largely built for heat, not cold, many run pipes through attics, garages, and exterior walls that were never meant to sit below freezing, and Winter Storm Uri in February 2021 showed what happens when they do, with burst pipes reported across the Houston area. Older inner-loop homes in The Heights, Montrose, and Oak Forest, with original piping, are more vulnerable to both causes than newer homes in Katy, Cypress, Sugar Land, and The Woodlands area, which were built from the 1990s onward with PEX plumbing that tolerates movement and cold better. Whether the house sits on a slab or on pier-and-beam matters too, since access and the likely failure point differ.",
    decisionItems: [
      "Shut off the main water valve first, not just the valve nearest the burst: a burst pipe can be fed from more than one direction.",
      "A hot spot on the floor or a rising water bill with no visible leak points to slab stress from clay soil, not a freeze.",
      "A sudden burst during or after a hard freeze points to frozen-pipe rupture -- Winter Storm Uri in February 2021 did this across the Houston area.",
      "Mention whether the house sits on a slab or pier-and-beam, and any prior foundation repair, since access and the likely failure point differ.",
    ],
    providerTitle: "What a Houston plumber checks after a burst",
    providerItems: [
      "Whether the pipe split in more than one place -- a frozen pipe often cracks at several points along the same run.",
      "Slab movement history and its relationship to a suspected slab leak.",
      "Pipes in unheated attics, garages, and exterior walls, the most freeze-exposed runs in Houston homes.",
      "Whether the main shutoff valve closes fully, since older valves can seize and fail when you need them most.",
    ],
    safetyTitle: "Burst pipe safety in Houston",
    safetyItems: [
      "Water reaching outlets, the electrical panel, or light fixtures means the power risk comes first.",
      "A ceiling sagging or dripping can come down -- stay out from under it.",
      "Move furniture and electronics away from spreading water only when it is safe to walk through the area.",
      "Take photos of the damage and the shutoff valve position before cleanup begins; this documentation can matter for an insurance claim.",
    ],
    preventionTitle: "Freeze and soil prevention for Houston homes",
    preventionItems: [
      "Before a hard freeze, disconnect hoses, insulate outdoor faucets and exposed pipes, and know where the main shutoff is.",
      "Drip exposed faucets and keep cabinet doors open under sinks on outside walls during a freeze warning.",
      "In an older inner-loop home, note any prior foundation work when you call: clay-soil movement changes what the plumber checks first.",
    ],
    extraFaqs: [
      {
        question: "Where is the main water shutoff in a Houston home?",
        answer:
          "In many Houston homes it is in the garage, a utility closet, or the meter box near the curb. Find it before you need it -- in a burst-pipe emergency you do not want to be hunting for it while water spreads. If the valve will not turn, do not force it hard enough to break it; look for another upstream valve and call for help.",
      },
      {
        question: "How do I protect Houston pipes before the next hard freeze?",
        answer:
          "Disconnect hoses, insulate outdoor faucets and exposed pipes in the attic, the garage, and on outside walls, and know where the main shutoff is. During a freeze warning, drip exposed faucets and keep cabinet doors open under sinks on outside walls. Houston homes were largely built for heat, not cold, and Winter Storm Uri in February 2021 showed how quickly pipes in attics and exterior walls can split when temperatures stay below freezing.",
      },
      {
        question: "A hot spot appeared on my Houston floor with no visible leak. Is that a slab leak?",
        answer:
          "It can be. Houston's expansive clay soil shifts with wet and dry spells and stresses the slab-based lines underneath the house, so a hot-water line leaking under the slab often shows first as a warm patch on the floor, a rising water bill, or the sound of running water when every fixture is off. Note where the warm patch is and call for help -- a slab leak is found by testing, not by cutting into the floor at random.",
      },
    ],
    extraLinks: [
      { label: "Frozen pipes in DFW: prevention before the next freeze", href: "/blog/frozen-pipes-dallas-fort-worth-prevention-before-the-next-freeze" },
      { label: "Burst pipe in Dallas: what to shut off first", href: "/blog/burst-pipe-in-dallas-what-to-shut-off-first" },
      { label: "Slab leak repair cost calculator", href: "/tools/slab-leak-repair-cost-calculator" },
    ],
  },

  "houston/24-hour-emergency-plumber": {
    decisionTitle: "When to call a 24-hour emergency plumber in Houston",
    decisionIntro:
      "Houston's plumbing emergencies follow the city's geography more than its calendar. The ground is expansive Gulf Coast clay, gumbo soil that swells when it rains and shrinks when it dries, and that movement works on foundations and on the slab-based supply and drain lines beneath them all year, so a leak or a sewer backup here is often a soil problem before it is a pipe problem. The city is also flat, and its sewers can overload during the heavy downpours and hurricane-season storms the Gulf Coast is known for. Housing splits the picture further: older inner-loop homes in The Heights, Montrose, and Oak Forest still run original cast-iron drains and clay sewer laterals that corrode and catch roots, while newer homes in Katy, Cypress, Sugar Land, and The Woodlands area, built from the 1990s onward, run PEX plumbing on slab-on-grade construction and more often see construction debris or a single fixture fault. The first decision on any Houston call is the same one the city itself draws: water coming up in the street or at the city's meter is a City of Houston repair, reported through 311, which takes water leak reports 24 hours a day; water inside the home or in the yard line between the meter and the house is a plumber's job.",
    decisionItems: [
      "Water coming up in the street or at the city's meter is a City of Houston repair -- report it through 311, which takes water leak reports 24 hours a day.",
      "Water inside the home or in the yard line between the meter and the house is a plumber's job: close the main shutoff valve first, then call.",
      "Several drains backing up at once, often after heavy rain, points to the main line or an overloaded sewer -- say how many fixtures are affected.",
      "Mention foundation movement or repair history: Houston clay soil means it changes what the plumber checks first.",
    ],
    providerTitle: "What a Houston emergency plumber may check",
    providerItems: [
      "Whether the home sits on a slab or pier-and-beam foundation, since access and the likely failure point differ.",
      "Foundation movement history and its relationship to a suspected slab leak.",
      "Whether the problem is one fixture or the main line, and whether it started during heavy rain.",
      "Cleanout access, so a blocked main line can be reached quickly.",
    ],
    safetyTitle: "Immediate safety steps in Houston before help arrives",
    safetyItems: [
      "Turn off the main water valve if you see flooding.",
      "Avoid using any electrical devices near standing water.",
      "Open windows if you smell gas or sewer fumes.",
      "Never use chemical drain cleaners -- they can corrode older cast-iron pipes and damage newer fittings alike.",
    ],
    preventionTitle: "Preventing plumbing emergencies in Houston",
    preventionItems: [
      "Schedule annual sewer line inspections to catch issues early.",
      "Insulate exposed pipes in attics and garages before a freeze, and test the main shutoff valve once a year so it turns when you need it.",
      "If your street is low-lying, ask a plumber whether a backwater valve suits your sewer line.",
    ],
    extraFaqs: [
      {
        question: "Is there a 24 hour plumber in Houston for a leak tonight?",
        answer:
          "Yes. Calls from Houston are routed to providers who take night and weekend work. Shut off your main water valve first, then call with your address and what is leaking. If the water is coming up in the street or at the city's meter, report it to 311 instead -- that is a City of Houston repair, and 311 takes water leak reports 24 hours a day.",
      },
      {
        question: "Who do I call first for a water emergency in Houston -- 311 or a plumber?",
        answer:
          "It depends on which side of the meter the water is on. Water bubbling up in the street, a sidewalk, or the meter box is the city's side: call the City of Houston through 311. A leak inside the house, under the slab, or in the yard line between the meter and the house is yours: close the main shutoff valve and call a plumber.",
      },
      {
        question: "Why do Houston plumbing emergencies so often happen after heavy rain?",
        answer:
          "Houston is flat, its soil is expansive clay that shifts with moisture, and its sewers can overload during the heavy downpours the Gulf Coast is known for. A storm can push a partly blocked main line over the edge, back water up through the lowest drains, and expose a joint that clay-soil movement had already separated. That is why the first question on a Houston call is often whether the problem started in the rain.",
      },
    ],
    extraLinks: [
      { label: "Emergency drain cleaning in Houston", href: "/cities/houston/emergency-drain-cleaning" },
      { label: "Sewer backup help in Houston", href: "/cities/houston/sewer-backup-help" },
      { label: "Emergency plumber cost in DFW: what changes the price", href: "/guides/dfw-emergency-plumbing-costs" },
    ],
  },

  "houston/emergency-drain-cleaning": {
    decisionTitle: "Emergency drain cleaning in Houston: when to call",
    decisionIntro:
      "Houston drains clog for reasons that change with the house, the street, and the weather, and the fix depends on getting that combination right. A single slow sink or shower is usually a local clog, hair and soap scum in the shower, grease in the kitchen sink, and a plunger or hand snake will often clear it. In older inner-loop homes in The Heights, Montrose, and Oak Forest, the drains are often original cast iron narrowed by decades of corrosion, so a drain cleared months ago slows down again, and the real problem is the pipe rather than the clog. In newer homes in Katy, Cypress, Sugar Land, and The Woodlands area, built from the 1990s onward with PEX plumbing and PVC mains, construction debris or grease is the more common cause. Then there is the pattern that belongs to Houston alone: when several drains back up together during or just after a heavy Gulf Coast downpour, or the toilet bubbles when the washer drains, the blockage may be in the main line, or the municipal sewer may simply be overloaded. Water coming up in the street or at the city's meter is a City of Houston matter, reported through 311; an overflowing outdoor cleanout points to a blocked main line and is the plumber's way in.",
    decisionItems: [
      "Say how many drains are affected and which ones, since one fixture and the main line need different equipment.",
      "Mention if the backup started during or after heavy rain, and whether an outdoor cleanout is overflowing.",
      "Tell the plumber whether chemical drain cleaner has already been used, so they can protect themselves.",
      "Water coming up in the street or at the city's meter is a City of Houston matter: report it through 311, which is open 24 hours a day.",
    ],
    providerTitle: "What a Houston drain plumber may do",
    providerItems: [
      "Clear the main line through an outdoor cleanout when there is one, usually the easiest way in.",
      "Use a cable snake for most clogs, and hydro jetting for grease or roots that a snake only punches through.",
      "Run a camera when the same drain keeps clogging, to see whether the pipe is broken or just blocked.",
      "Check for corrosion narrowing older cast-iron lines in inner-loop homes, and construction debris in newer suburban PVC mains.",
    ],
    safetyTitle: "Before the plumber arrives",
    safetyItems: [
      "Stop running water into the house: no flushing, laundry or dishwasher until the line is cleared.",
      "Keep children and pets away from sewage, and don't clean it up without gloves.",
      "Don't pour chemical drain cleaner into standing water.",
      "If water is spreading toward outlets or the panel, switch that area off at the breaker if you can do it without standing in water.",
    ],
    preventionTitle: "Fewer drain emergencies in Houston",
    preventionItems: [
      "Keep grease, wipes and coffee grounds out of drains; they cause most kitchen and main-line clogs.",
      "If backups keep happening after storms, ask a plumber whether a backwater valve suits your sewer line.",
      "Know where your outdoor cleanout is so a plumber can reach the main line quickly.",
    ],
    extraFaqs: [
      {
        question: "Can a plumber clear a main sewer line clog in Houston at night?",
        answer:
          "Yes. Main line backups are one of the most common after-hours calls. Stop using water until the plumber arrives, and have the cleanout location and the list of affected drains ready. If the backup started during heavy rain, say so -- a storm-timed backup may be sewer overload as well as a blockage, and that changes what the plumber checks first.",
      },
      {
        question: "My Houston drains back up every time it rains hard. Will drain cleaning fix it?",
        answer:
          "Not always. If the backup only appears during or just after a heavy downpour, the municipal sewer may be overloaded -- Houston is flat, and a loaded sewer pushes water back up through the lowest drains no matter how clear your own line is. Drain cleaning fixes a blockage in your line; a recurring storm-only backup needs a camera check and a conversation about a backwater valve.",
      },
      {
        question: "Where is the outdoor cleanout on a Houston house, and why does the plumber ask about it?",
        answer:
          "It is usually a capped pipe near an outside wall, in the yard, or near the curb -- the access point to the main sewer line. A plumber asks because clearing through the cleanout is usually the easiest way into a blocked main, and an overflowing cleanout itself points to a main-line blockage rather than a fixture clog. In older inner-loop homes the cleanout can be buried or paved over, so knowing roughly where it is saves time on the visit.",
      },
    ],
    extraLinks: [
      { label: "24 hour plumber in Houston", href: "/cities/houston/24-hour-emergency-plumber" },
      { label: "Main sewer line clog in Houston", href: "/cities/houston/main-sewer-line-clog" },
      { label: "Drain cleaning cost factors", href: "/cost-guides/drain-cleaning-cost-dfw" },
    ],
  },
};
