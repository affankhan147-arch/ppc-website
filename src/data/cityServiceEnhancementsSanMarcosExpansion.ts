import type { PageEnhancement } from "./pageEnhancements";

// San Marcos content-depth expansion (Batch C, PH-C-F1 / PH-G-L3 / ADS-PH-3).
// San Marcos is the weakest cluster on the site: all 10 combos measured
// 304-369 unique body words in the 26 Nov 2026 audit sweep, and no San Marcos
// expansion file existed, so these combos rendered the bare template only.
// Facts used below are grounded, not invented:
// - City of San Marcos "Who to Call" list (sanmarcostx.gov): water leak,
//   sewer issues and water outage all 512-393-8010; electric and
//   water/wastewater emergency 512-393-8300.
// - Water is very hard: city reporting puts hardness around 15.7 grains per
//   gallon, and Edwards Aquifer well measurements around San Marcos run up to
//   about 18 gpg (Texas State University 2025 report: 315 mg/L, about 18 gpg).
//   The supply moves through Central Texas limestone (Edwards Aquifer /
//   Balcones Fault Zone), the same limestone belt the Austin and San Antonio
//   entries already describe.
// - Housing mix: historic downtown and near-campus homes (Craftsman bungalows,
//   Victorian and mid-century builds, some dating to the late 1800s), a large
//   student-rental apartment stock around Texas State University, newer
//   master-planned subdivisions on the east side toward I-35, and Hill Country
//   custom homes to the west, some on wells or septic systems.
// - Geography (repo src/data/cities.ts): Hays County, along I-35 between
//   Austin and San Antonio, around Texas State University and the San Marcos
//   River; the Blanco River joins the San Marcos River on the east side.
// - February 2021 freeze: National Weather Service Austin/San Antonio office
//   reported 5 to 6 consecutive days of temperature records at its climate
//   sites, February 10-18, 2021 (already cited in the repo's Austin entry).
// WIRING (post-Sprint-2, do NOT apply before the 3-4 Dec push): in
// src/data/pageEnhancements.ts, import sanMarcosExpansionCityServiceEnhancements
// and sanMarcosCityPageEnhancement from this file, spread the first into
// cityServiceEnhancements and add the second as the "san-marcos" entry of
// cityPageEnhancements. This file is staged now; it changes nothing until wired.

export const sanMarcosExpansionCityServiceEnhancements: Record<string, PageEnhancement> = {
  "san-marcos/24-hour-emergency-plumber": {
    decisionTitle: "San Marcos water emergency: city line or plumber?",
    decisionIntro:
      "In San Marcos, the first call depends on which side of the meter the water is on. The City of San Marcos takes water leak, sewer and water outage reports at 512-393-8010, and its electric and water/wastewater emergency line is 512-393-8300. A leak inside the house, in the yard line, or in your own pipes is a job for a licensed plumber. San Marcos sits on I-35 between Austin and San Antonio, and its housing runs from historic homes near downtown and the Texas State campus to newer subdivisions on the east side and Hill Country homes to the west, so the likely pipe material and shutoff location vary a lot by neighborhood.",
    decisionItems: [
      "Water bubbling up in the street, a sidewalk, or the meter box: report it to the City of San Marcos at 512-393-8010.",
      "A leak inside the house, under the slab, or in the yard between the meter and the house: close your main shutoff valve and call a plumber.",
      "Sewage backing up into a tub, shower, or floor drain is a plumbing emergency at any hour; stop using water until the line is cleared.",
      "Mention whether the leak started during or right after a freeze, since a frozen pipe can split in more than one place.",
    ],
    providerTitle: "What a San Marcos plumber may check",
    providerItems: [
      "Pipes in the attic, garage, exterior walls, and outdoor hose bibs, the places most likely to split in a hard freeze.",
      "The private service line between the meter and the house if the yard is soggy or the meter keeps moving with every fixture off.",
      "Water heater connections and the relief line when the leak is near the heater.",
      "Mineral scale from very hard water, which runs about 15 grains per gallon in San Marcos and can narrow older lines over time.",
    ],
    safetyTitle: "When it can't wait until morning in San Marcos",
    safetyItems: [
      "Water you cannot shut off, or water reaching outlets, the electrical panel, or light fixtures.",
      "A ceiling that is sagging or dripping.",
      "Sewage coming up into the house.",
      "Burst pipes after a hard freeze: in the February 10-18, 2021 winter storm, the National Weather Service Austin/San Antonio office reported 5 to 6 consecutive days of temperature records at its climate sites.",
    ],
    preventionTitle: "San Marcos-specific prevention notes",
    preventionItems: [
      "Find your main shutoff valve before you need it: in many San Marcos homes it is in the garage, a utility closet, or the meter box near the curb.",
      "Insulate exposed pipes in the attic, the garage, and on outside walls before a freeze, and disconnect hoses from outdoor faucets.",
      "If you rent near campus, ask the property manager where the building shutoff is -- in a student apartment block it is rarely inside your own unit.",
    ],
    extraFaqs: [
      {
        question: "Who do I call for a water emergency in San Marcos at night?",
        answer:
          "If water is coming up in the street or at the meter, call the City of San Marcos: water leaks and sewer issues go to 512-393-8010, and the electric and water/wastewater emergency line is 512-393-8300. For a leak inside your home or in your own pipes, close the main shutoff valve first and then call a licensed plumber.",
      },
    ],
    extraLinks: [
      { label: "Burst pipe help in San Marcos", href: "/cities/san-marcos/burst-pipe-emergency" },
      { label: "Emergency drain cleaning in San Marcos", href: "/cities/san-marcos/emergency-drain-cleaning" },
      { label: "Emergency plumber cost in DFW: what changes the price", href: "/guides/dfw-emergency-plumbing-costs" },
    ],
  },

  "san-marcos/emergency-drain-cleaning": {
    decisionTitle: "Drain cleaning in San Marcos: what the clog usually is",
    decisionIntro:
      "San Marcos drains clog for different reasons depending on where the home sits. Historic homes near downtown and the Texas State campus often still have older lines that catch grease and scale, while the big student-rental apartment blocks around campus see heavy shared-drain use, and newer east-side subdivisions more often see construction debris or a single fixture clog. Very hard water, about 15 grains per gallon in San Marcos, leaves mineral scale inside older pipes, which narrows them and makes a slow drain come back sooner after a basic clearing.",
    decisionItems: [
      "One slow sink or tub is usually a local clog a plunger or hand snake can clear.",
      "Call for drain cleaning when two or more fixtures back up together, or when you hear gurgling from another drain as one empties.",
      "Mention whether the home is a historic near-campus house, a student apartment, or a newer subdivision, since the likely cause differs.",
      "If the backup returns weeks after a clearing, say so -- a recurring clog points to scale, roots, or a line problem rather than a one-off blockage.",
    ],
    providerTitle: "What a San Marcos plumber checks first",
    providerItems: [
      "Whether the clog is in one fixture trap or further down the shared line.",
      "Mineral scale buildup from San Marcos hard water in older lines.",
      "Root intrusion where mature trees shade older near-campus streets.",
      "Cleanout access, which varies between historic homes, apartment blocks, and newer subdivisions.",
    ],
    safetyTitle: "When a San Marcos drain problem is urgent",
    safetyItems: [
      "Sewage coming up through a tub, shower, or floor drain.",
      "Water you cannot stop from rising in more than one fixture.",
      "A drain backup combined with a sewer smell through the house.",
      "Standing water that reaches electrical outlets or appliances.",
    ],
    preventionTitle: "Keeping San Marcos drains clear",
    preventionItems: [
      "Keep grease out of kitchen drains -- it hardens faster in lines already narrowed by hard-water scale.",
      "Run water through guest-bathroom and floor drains that go unused for weeks, so the trap seal does not dry out.",
      "In a student rental, report a slow shared drain early: a whole-building line affects every unit on it, and waiting turns a clearing into a backup.",
    ],
    extraFaqs: [
      {
        question: "Why does the same San Marcos drain keep clogging?",
        answer:
          "A drain that clogs again weeks after a clearing usually has a cause the clearing did not remove: mineral scale from San Marcos very hard water narrowing an older line, root intrusion, or a partial blockage further down the shared line. A camera inspection shows which one it is before anyone proposes a bigger repair.",
      },
    ],
    extraLinks: [
      { label: "Sewer backup help in San Marcos", href: "/cities/san-marcos/sewer-backup-help" },
      { label: "Main sewer line clog in San Marcos", href: "/cities/san-marcos/main-sewer-line-clog" },
      { label: "24-hour emergency plumber in San Marcos", href: "/cities/san-marcos/24-hour-emergency-plumber" },
    ],
  },

  "san-marcos/main-sewer-line-clog": {
    decisionTitle: "Main sewer line clogs in San Marcos",
    decisionIntro:
      "A main sewer line clog in San Marcos often relates to where the home sits and how old its line is. Historic homes near downtown and the campus commonly have older lines where root intrusion and deterioration are more likely, while newer east-side subdivisions more often see construction debris or joint issues where limestone-soil foundation shift has moved a joint. Homes on the west side toward the Hill Country may be on septic rather than the city sewer, which changes the diagnosis entirely, so the first question is always which system the home is on.",
    decisionItems: [
      "Several drains backing up at once, sewage at the lowest drain, or an overflowing outdoor cleanout usually means the main line, not one fixture.",
      "Mention whether your home is on the city sewer or a septic system -- west-side Hill Country homes may be on septic.",
      "Historic-area homes should consider root intrusion or aging pipe deterioration first.",
      "Newer subdivision homes should consider construction debris or foundation-shift-related joint issues.",
      "A camera inspection confirms the exact cause before any digging is proposed, and Texas law requires calling 811 before excavation.",
    ],
    providerTitle: "What a San Marcos plumber checks first",
    providerItems: [
      "Root intrusion and deterioration in older historic-area lines.",
      "Construction debris or joint misalignment in newer subdivision mains.",
      "Whether the property is on city sewer or septic, and where the line runs.",
      "Foundation shift effects on underground line position in limestone soil.",
      "Camera inspection findings before recommending repair.",
    ],
    safetyTitle: "Sewage backup safety",
    safetyItems: [
      "Stop using water in the home until the line is cleared.",
      "Avoid contact with backed-up wastewater.",
      "Ventilate the area if sewer gas odor is present.",
      "Keep children and pets away from any sewage that has reached floors or the yard.",
    ],
    preventionTitle: "Reducing repeat main-line clogs in San Marcos",
    preventionItems: [
      "Do not flush wipes, even ones labelled flushable -- they catch on older joints and roots.",
      "Have mature trees near the line checked for root intrusion if backups recur.",
      "After a repair, keep the camera report: it shows where the line runs and what condition it is in for the next call.",
    ],
    extraFaqs: [
      {
        question: "How do I know if a San Marcos sewer backup is in the city main or my line?",
        answer:
          "If the backup only shows up when you run water inside the home, it is likely in your private lateral. If sewage is coming up while you are not using any water, or water is running in the street, report it to the City of San Marcos at 512-393-8010 -- city crews handle the mains. A plumber's camera inspection can also show exactly where the blockage sits.",
      },
    ],
    extraLinks: [
      { label: "Sewer backup help in San Marcos", href: "/cities/san-marcos/sewer-backup-help" },
      { label: "Sewer line repair cost calculator", href: "/tools/sewer-line-repair-cost-calculator" },
      { label: "24-hour emergency plumber in San Marcos", href: "/cities/san-marcos/24-hour-emergency-plumber" },
    ],
  },

  "san-marcos/water-heater-emergency": {
    decisionTitle: "Water heater emergencies in San Marcos",
    decisionIntro:
      "San Marcos water is very hard, about 15 grains per gallon in city reporting and up to about 18 in Edwards Aquifer well measurements, so scale is the first suspect in most water heater trouble here. In historic near-campus homes the emergency is usually an aging tank nearing the end of its life, while newer east-side subdivisions more commonly run modern tankless or high-efficiency units that fail on scale, an igniter, or a sensor. Student-rental water heaters also work harder than most, with more showers per day across more occupants.",
    decisionItems: [
      "Older historic-area homes should consider the water heater's overall age first.",
      "Newer subdivision homes with tankless units should check for error codes before assuming a major failure.",
      "No hot water plus a popping or rumbling tank usually means sediment from hard water, not a dead heater.",
      "Water coming from the tank body itself means a corroded tank that cannot be patched -- replacement, not repair.",
      "Mention your home's approximate age and whether the unit is tank or tankless when requesting service.",
    ],
    providerTitle: "What a San Marcos plumber checks first",
    providerItems: [
      "Tank age and corrosion in historic-area homes.",
      "Tankless error codes and scale buildup in newer subdivision installs.",
      "Sediment depth in the tank, which hard water builds up faster here than in soft-water cities.",
      "Supply line connection integrity and venting appropriate to the unit type.",
    ],
    safetyTitle: "Water heater safety",
    safetyItems: [
      "Water pooling under the tank plus a gas smell: leave the area and do not touch switches or appliances.",
      "A relief valve discharging steadily is not normal -- shut the unit down and call for help.",
      "Scorch marks or a melted vent pipe mean the unit should not be restarted.",
      "Turn off the water supply to a leaking tank before mopping up, so the leak cannot keep feeding the floor.",
    ],
    preventionTitle: "Making a San Marcos water heater last",
    preventionItems: [
      "Flush sediment from a tank heater regularly -- San Marcos hard water builds scale faster than soft water, and scale is what kills tanks early.",
      "Descale a tankless unit on schedule; a tankless heater cutting out mid-shower here is most often scale on the heat exchanger.",
      "Check the anode rod on an older tank: once it is gone, the tank itself starts corroding.",
    ],
    extraFaqs: [
      {
        question: "Why does San Marcos hard water matter for my water heater?",
        answer:
          "San Marcos water runs about 15 grains per gallon in city reporting, and higher in Edwards Aquifer well measurements -- firmly in the very hard range. That mineral load settles as scale inside a tank heater and on a tankless heat exchanger, cutting efficiency and shortening the unit's life. Regular flushing for tanks and descaling for tankless units matters more here than in a soft-water city.",
      },
    ],
    extraLinks: [
      { label: "Water hardness by city: what it does to your water heater", href: "/blog/dfw-water-hardness-by-city-what-it-does-to-your-water-heater" },
      { label: "24-hour emergency plumber in San Marcos", href: "/cities/san-marcos/24-hour-emergency-plumber" },
      { label: "Water heater repair-or-replace calculator", href: "/tools/water-heater-repair-or-replace-calculator" },
    ],
  },

  "san-marcos/toilet-overflow-emergency": {
    decisionTitle: "Toilet overflows in San Marcos",
    decisionIntro:
      "A toilet overflowing in San Marcos is usually a local clog, but in this city the context matters: a single toilet in a student apartment can back up from heavy shared-drain use, while an overflow that comes with a tub or shower filling at the same time points to the main line. Historic near-campus homes with older lines are more likely to have the main-line version, and a toilet that overflows again days after a plunging often means the blockage sits further down than a plunger can reach.",
    decisionItems: [
      "Turn the oval valve on the wall behind the toilet clockwise until it stops -- if the bowl stops rising, it is a single clog.",
      "It becomes an emergency when water keeps coming after the valve is shut, or when the tub or shower fills at the same time.",
      "Water that is sewage rather than clean tank water should be treated as an emergency at any hour.",
      "Mention whether other fixtures are affected, and whether the home is a historic house, an apartment, or a newer subdivision.",
    ],
    providerTitle: "What a San Marcos plumber checks first",
    providerItems: [
      "Whether the blockage is in the toilet trap, the branch line, or the main line.",
      "Whether other fixtures back up with the toilet, which points to the main line.",
      "Scale or root narrowing in older near-campus lines when overflows recur.",
      "Whether the shutoff valve behind the toilet actually closes -- older valves often seize.",
    ],
    safetyTitle: "Toilet overflow safety",
    safetyItems: [
      "Stop using all water in the home if the overflow is sewage.",
      "Keep people and pets out of water that has reached the floor.",
      "Do not keep plunging if another fixture rises -- that pushes the blockage further down.",
      "Mop up with disinfectant once the water is stopped; sewage water is not clean water.",
    ],
    preventionTitle: "Avoiding the next San Marcos toilet overflow",
    preventionItems: [
      "Only toilet paper goes down a toilet -- wipes catch on older joints even when the packet says flushable.",
      "Test the shutoff valve behind each toilet once a year so it turns when you need it.",
      "In a rental, report a toilet that keeps refilling slowly: a running toilet wastes water and can mask a developing clog.",
    ],
    extraFaqs: [
      {
        question: "My San Marcos toilet overflows but the plunger fixed it. Do I still need a plumber?",
        answer:
          "If it was a single overflow, the bowl stopped rising when you closed the valve, and no other fixture is affected, it was most likely a local clog and you can watch it. Call for help if it overflows again within days, if the tub or shower fills at the same time, or if the water is sewage -- those point to a blockage further down the line.",
      },
    ],
    extraLinks: [
      { label: "Emergency drain cleaning in San Marcos", href: "/cities/san-marcos/emergency-drain-cleaning" },
      { label: "Sewer backup help in San Marcos", href: "/cities/san-marcos/sewer-backup-help" },
      { label: "24-hour emergency plumber in San Marcos", href: "/cities/san-marcos/24-hour-emergency-plumber" },
    ],
  },

  "san-marcos/burst-pipe-emergency": {
    decisionTitle: "Burst pipes in San Marcos: what to shut off first",
    decisionIntro:
      "San Marcos pipes burst most often in a hard freeze, and this city is more exposed than it looks: many homes run pipes through attics, garages, and exterior walls that were never built for extended sub-freezing temperatures. The February 10-18, 2021 winter storm set 5 to 6 consecutive days of temperature records at National Weather Service Austin/San Antonio climate sites, and burst pipes followed across the region. The first move is always the same -- shut off the main water valve before anything else -- and in San Marcos that valve is usually in the garage, a utility closet, or the meter box near the curb.",
    decisionItems: [
      "Shut off the main water valve first, not just the valve nearest the burst: a burst pipe can be fed from more than one direction.",
      "If the burst is near an outlet, panel, or fixture, turn off power to that area at the breaker if it is safe to reach -- never touch a wet outlet or switch directly.",
      "Open a low faucet after shutting off the main valve to relieve remaining pressure and slow continued dripping.",
      "If the burst is inside a wall or ceiling, do not cut into it yourself -- note the approximate location and let the technician assess it.",
    ],
    providerTitle: "What a San Marcos plumber checks after a burst",
    providerItems: [
      "Whether the pipe split in more than one place -- a frozen pipe often cracks at several points along the same run.",
      "Pipes in unheated attics, garages, and exterior walls, the most freeze-exposed runs in San Marcos homes.",
      "Whether the main shutoff valve closes fully, since older valves can seize and fail when you need them most.",
      "Water damage to drywall, flooring, and cabinetry, and whether restoration is a separate scope from the pipe repair.",
    ],
    safetyTitle: "Burst pipe safety in San Marcos",
    safetyItems: [
      "Water reaching outlets, the electrical panel, or light fixtures means the power risk comes first.",
      "A ceiling sagging or dripping can come down -- stay out from under it.",
      "Move furniture and electronics away from spreading water only when it is safe to walk through the area.",
      "Take photos of the damage and the shutoff valve position before cleanup begins; this documentation can matter for an insurance claim.",
    ],
    preventionTitle: "Freeze prevention for San Marcos homes",
    preventionItems: [
      "Before a hard freeze, disconnect hoses, insulate outdoor faucets and exposed pipes, and know where the main shutoff is.",
      "Drip exposed faucets and keep cabinet doors open under sinks on outside walls during a freeze warning.",
      "In a student rental, confirm with the property manager who shuts off the water for the building -- do not assume it is your call to make.",
    ],
    extraFaqs: [
      {
        question: "Where is the main water shutoff in a San Marcos home?",
        answer:
          "In many San Marcos homes it is in the garage, a utility closet, or the meter box near the curb. Find it before you need it -- in a burst-pipe emergency you do not want to be hunting for it while water spreads. If the valve will not turn, do not force it hard enough to break it; look for another upstream valve and call for help.",
      },
    ],
    extraLinks: [
      { label: "Burst pipe in Dallas: what to shut off first", href: "/blog/burst-pipe-in-dallas-what-to-shut-off-first" },
      { label: "24-hour emergency plumber in San Marcos", href: "/cities/san-marcos/24-hour-emergency-plumber" },
      { label: "Frozen pipes in DFW: prevention before the next freeze", href: "/blog/frozen-pipes-dallas-fort-worth-prevention-before-the-next-freeze" },
    ],
  },

  "san-marcos/sewer-backup-help": {
    decisionTitle: "Sewer backup help in San Marcos",
    decisionIntro:
      "Sewer backups in San Marcos can come from root intrusion into older lines in historic near-campus neighborhoods, from heavy rain overwhelming low-lying sections near the San Marcos and Blanco rivers, or from construction debris and fixture-level clogs in newer east-side subdivisions. The city takes sewer issue reports at 512-393-8010, which is the right call when sewage is running in the street or coming up while no water is being used inside. When the backup only appears while you run water, the blockage is usually in your own lateral, and a plumber clears it.",
    decisionItems: [
      "Recurring backups in older homes should consider root intrusion or pipe corrosion first.",
      "Backups appearing during or after heavy rainfall may point to municipal system overload or a low-lying line.",
      "Backups appearing soon after move-in in new construction point to construction debris.",
      "A camera inspection identifies the exact cause before repairs are proposed.",
    ],
    providerTitle: "What a San Marcos plumber checks first",
    providerItems: [
      "Root intrusion and corrosion in older lines near downtown and campus.",
      "Timing relative to recent heavy rainfall or river levels.",
      "Construction debris in newer subdivision lines.",
      "Cleanout access appropriate to the property's era, and whether the home is on city sewer or septic.",
    ],
    safetyTitle: "Sewage backup safety",
    safetyItems: [
      "Avoid using water in the home until the line is cleared.",
      "Avoid contact with backed-up wastewater, and keep children and pets out of affected rooms.",
      "Ventilate the area if sewer gas odor is present.",
      "Do not run the washing machine or dishwasher during a backup -- both push more water into the line.",
    ],
    preventionTitle: "Reducing sewer backups in San Marcos",
    preventionItems: [
      "Have the line camera-inspected after a second backup in a year, rather than paying for a third clearing.",
      "Keep grease out of drains and wipes out of toilets -- both catch on older joints and roots.",
      "If your home sits low near the river, ask the plumber whether a backwater valve is appropriate for your line.",
    ],
    extraFaqs: [
      {
        question: "Who do I call for a sewer backup in San Marcos?",
        answer:
          "If sewage is coming up while you are not using any water, or it is running in the street, call the City of San Marcos at 512-393-8010 -- city crews handle the mains. If the backup only appears when you run water inside the home, it is likely in your private lateral: stop using water and call a plumber, who can clear the line and camera-inspect it afterwards.",
      },
    ],
    extraLinks: [
      { label: "Main sewer line clog in San Marcos", href: "/cities/san-marcos/main-sewer-line-clog" },
      { label: "Emergency drain cleaning in San Marcos", href: "/cities/san-marcos/emergency-drain-cleaning" },
      { label: "Sewer line repair cost calculator", href: "/tools/sewer-line-repair-cost-calculator" },
    ],
  },

  "san-marcos/commercial-emergency-plumbing": {
    decisionTitle: "Commercial plumbing emergencies in San Marcos",
    decisionIntro:
      "A commercial plumbing emergency in San Marcos usually means a restaurant, shop, or student-housing block that cannot operate with its water off or its drains backing up. The city's mix shapes the calls: restaurants and bars around downtown and the square, retail along I-35, and large apartment blocks housing Texas State students, where one failed line can affect dozens of units. In a commercial building the shutoff is often in a utility room or a shared riser, not inside the affected unit, and the first job is finding it before water reaches stock, equipment, or other tenants.",
    decisionItems: [
      "Know where the building shutoff is before an emergency -- in a multi-unit block it is rarely inside your own unit.",
      "A drain backup that affects more than one unit points to a shared line, and the building owner or manager needs to know at once.",
      "Mention the business type when calling: a restaurant drain backup and an office leak need different equipment on the truck.",
      "Keep a written record of the outage and the repair -- for a business, the paper trail matters for insurance and for the landlord.",
    ],
    providerTitle: "What a San Marcos commercial plumber checks first",
    providerItems: [
      "The building shutoff and riser layout, so water can be stopped without shutting down the whole block.",
      "Whether the problem is in one unit's fixtures or the shared building line.",
      "Grease buildup in restaurant lines, the most common commercial drain cause.",
      "Backflow prevention where the business type requires it, and who holds the testing records.",
    ],
    safetyTitle: "Commercial plumbing safety",
    safetyItems: [
      "Sewage in a food-service area means the area stops serving until it is cleared and cleaned.",
      "Water near electrical panels, servers, or kitchen equipment is a power risk first.",
      "Post a notice and keep customers and staff out of affected areas until the water is stopped.",
      "Do not keep trading through an active leak -- water damage spreads faster than the repair queue.",
    ],
    preventionTitle: "Keeping a San Marcos business running",
    preventionItems: [
      "Schedule grease-trap and drain maintenance before the busy student calendar peaks, not after the first backup.",
      "Test building shutoff valves yearly so they turn when an emergency needs them.",
      "Keep the property manager's emergency number and the plumber's number together at the front desk, not in one person's phone.",
    ],
    extraFaqs: [
      {
        question: "A drain backs up in my San Marcos restaurant. What do I do first?",
        answer:
          "Stop using water in the affected area, keep staff and customers away from any sewage, and find the building shutoff if water is still rising. Then call for commercial help and tell them it is a restaurant: grease buildup is the most common cause, and the crew needs to know the business type before they arrive. Keep a written record of the outage for insurance and the landlord.",
      },
    ],
    extraLinks: [
      { label: "24-hour emergency plumber in San Marcos", href: "/cities/san-marcos/24-hour-emergency-plumber" },
      { label: "Emergency drain cleaning in San Marcos", href: "/cities/san-marcos/emergency-drain-cleaning" },
      { label: "Sewer backup help in San Marcos", href: "/cities/san-marcos/sewer-backup-help" },
    ],
  },

  "san-marcos/same-day-plumber-connection": {
    decisionTitle: "Same-day plumber connection for San Marcos homeowners",
    decisionIntro:
      "Because San Marcos blends historic homes, a large student-rental stock, and expanding newer subdivisions, a same-day plumber visit often starts by identifying which type of property you have. Historic homes near downtown and campus need experience with aging original materials, student apartments need someone who can work with a property manager and a shared building line, and newer east-side homes may still be under a builder warranty. Same-day scheduling helps limit water damage while those details are sorted out.",
    decisionItems: [
      "Mention whether your home is a historic house, a student apartment, or a newer subdivision home.",
      "Historic-area homeowners should mention any known original plumbing materials.",
      "Newer subdivision homeowners should check builder warranty documentation before scheduling.",
      "Renters should have the property manager's contact ready -- in an apartment block, access and shutoffs run through the manager.",
      "Same-day scheduling helps limit water damage while these details are sorted out.",
    ],
    providerTitle: "What a San Marcos plumber confirms before arrival",
    providerItems: [
      "Neighborhood era and likely plumbing materials for the property.",
      "Whether the issue may fall under an existing builder or manufacturer warranty.",
      "Whether the property is a rental, and who authorises the visit.",
      "Severity level to prioritize same-day dispatch appropriately.",
    ],
    safetyTitle: "When same-day means right now in San Marcos",
    safetyItems: [
      "Active water you cannot shut off.",
      "Sewage coming up through any fixture.",
      "No usable toilet or water in the home.",
      "Water reaching outlets, the electrical panel, or light fixtures.",
    ],
    preventionTitle: "Before the next San Marcos same-day call",
    preventionItems: [
      "Find your main shutoff valve now, while nothing is leaking: garage, utility closet, or meter box near the curb.",
      "Keep the property manager's emergency number with the plumber's number if you rent.",
      "Note the water heater's age and type -- tank or tankless -- since San Marcos hard water makes that the first question on most heater calls.",
    ],
    extraFaqs: [
      {
        question: "Can I get a plumber the same day in San Marcos?",
        answer:
          "Yes -- calls from San Marcos are routed to available providers the same day, including for leaks, backups, and water heater failures. Have your address, the fixture involved, and whether you have shut the water off ready when you call. If you rent, have the property manager's contact ready too, since access to shutoffs in an apartment block usually runs through the manager.",
      },
    ],
    extraLinks: [
      { label: "24-hour emergency plumber in San Marcos", href: "/cities/san-marcos/24-hour-emergency-plumber" },
      { label: "Emergency drain cleaning in San Marcos", href: "/cities/san-marcos/emergency-drain-cleaning" },
      { label: "Water heater emergency in San Marcos", href: "/cities/san-marcos/water-heater-emergency" },
    ],
  },

  "san-marcos/sink-and-shower-drain-backup": {
    decisionTitle: "Sink and shower drain backups in San Marcos",
    decisionIntro:
      "A sink or shower backing up in San Marcos is usually a local clog -- hair and soap scum in the shower, grease in the kitchen sink -- but the city's hard water adds a twist: about 15 grains per gallon leaves mineral scale inside older pipes, narrowing them so a drain that was cleared months ago slows down again sooner. When the sink and the shower back up together, or the toilet gurgles when the shower drains, the blockage is past the trap in a line those fixtures share, and plunging harder will not fix it.",
    decisionItems: [
      "One slow sink or shower is usually a local clog a plunger or hand snake can clear.",
      "Two fixtures backing up together, or gurgling from another drain as one empties, points to a shared line.",
      "Mention whether the home is a historic house, a student apartment, or a newer subdivision -- the likely cause differs.",
      "If the backup returns weeks after a clearing, say so: scale, roots, or a deeper blockage is more likely than a new clog.",
    ],
    providerTitle: "What a San Marcos plumber checks first",
    providerItems: [
      "Whether the clog is in the fixture trap or further down the shared line.",
      "Mineral scale from San Marcos hard water narrowing older lines.",
      "Hair and soap buildup in shower drains, grease in kitchen sink lines.",
      "Whether the toilet or tub is affected too, which changes the diagnosis entirely.",
    ],
    safetyTitle: "When a sink or shower backup is urgent",
    safetyItems: [
      "Sewage coming up through the tub, shower, or floor drain.",
      "Water rising in more than one fixture at once.",
      "Standing water that reaches electrical outlets or appliances.",
      "A backup combined with a strong sewer smell through the house.",
    ],
    preventionTitle: "Keeping San Marcos sinks and showers draining",
    preventionItems: [
      "Use a hair catcher in the shower -- it is the cheapest fix for the most common San Marcos shower clog.",
      "Keep grease out of the kitchen sink; it hardens faster in lines already narrowed by hard-water scale.",
      "Run water through guest-bathroom drains that go unused for weeks so the trap seal does not dry out and let sewer gas in.",
    ],
    extraFaqs: [
      {
        question: "Why does my San Marcos shower fill up when the toilet flushes?",
        answer:
          "Because the shower and the toilet share a drain line, and the blockage sits past the point where the two join. When the toilet flushes, the water has nowhere to go except up through the lowest drain -- usually the shower or tub. That is a shared-line blockage, not a shower clog, and it needs a plumber with a snake or camera, not a stronger plunger.",
      },
    ],
    extraLinks: [
      { label: "Emergency drain cleaning in San Marcos", href: "/cities/san-marcos/emergency-drain-cleaning" },
      { label: "Sewer backup help in San Marcos", href: "/cities/san-marcos/sewer-backup-help" },
      { label: "24-hour emergency plumber in San Marcos", href: "/cities/san-marcos/24-hour-emergency-plumber" },
    ],
  },
};

// San Marcos city-overview enhancement (cityPageEnhancements entry).
// Wiring: add as the "san-marcos" entry of cityPageEnhancements in
// src/data/pageEnhancements.ts (post-Sprint-2; that file is staged).
export const sanMarcosCityPageEnhancement: PageEnhancement = {
  decisionTitle: "San Marcos water emergency: city line or plumber?",
  decisionIntro:
    "In San Marcos, the first call depends on which side of the meter the water is on. The City of San Marcos takes water leak, sewer and water outage reports at 512-393-8010, and its electric and water/wastewater emergency line is 512-393-8300. A leak inside the house or in your own pipes is a job for a licensed plumber. San Marcos sits on I-35 between Austin and San Antonio in Hays County, around Texas State University and the San Marcos River, and its housing runs from historic homes near downtown and campus to newer subdivisions on the east side and Hill Country homes to the west. The water here is very hard, about 15 grains per gallon in city reporting, because the supply moves through Central Texas limestone.",
  decisionItems: [
    "Water bubbling up in the street, a sidewalk, or the meter box: report it to the City of San Marcos at 512-393-8010.",
    "A leak inside the house, under the slab, or in the yard between the meter and the house: close your main shutoff valve and call a plumber.",
    "Sewage backing up into a tub, shower, or floor drain is a plumbing emergency at any hour; stop using water until the line is cleared.",
    "For non-emergency water and sewer questions, the city's utility billing office answers at 512-393-8383 during business hours.",
    "Mention whether the leak started during or right after a freeze, since a frozen pipe can split in more than one place.",
  ],
  providerTitle: "What a San Marcos plumber may check",
  providerItems: [
    "Pipes in the attic, garage, exterior walls, and outdoor hose bibs, the places most likely to split in a hard freeze.",
    "The private service line between the meter and the house if the yard is soggy or the meter keeps moving with every fixture off.",
    "Mineral scale from very hard water, which narrows older lines and shortens water heater life.",
    "Whether the home is on the city sewer or a septic system -- some west-side Hill Country homes are on septic.",
    "A dated, paid invoice naming the repair, which you should keep for your records and any insurance claim.",
  ],
  safetyTitle: "When it can't wait until morning in San Marcos",
  safetyItems: [
    "Water you cannot shut off, or water reaching outlets, the electrical panel, or light fixtures.",
    "A ceiling that is sagging or dripping.",
    "Sewage coming up into the house.",
    "Burst pipes after a hard freeze: in the February 10-18, 2021 winter storm, the National Weather Service Austin/San Antonio office reported 5 to 6 consecutive days of temperature records at its climate sites.",
  ],
  preventionTitle: "San Marcos-specific prevention notes",
  preventionItems: [
    "Find your main shutoff valve before you need it: in many San Marcos homes it is in the garage, a utility closet, or the meter box near the curb.",
    "Insulate exposed pipes in the attic, the garage, and on outside walls before a freeze, and disconnect hoses from outdoor faucets.",
    "Flush sediment from a tank water heater regularly -- San Marcos hard water builds scale faster than soft water, and scale is what kills tanks early.",
    "If you rent near campus, ask the property manager where the building shutoff is before an emergency, not during one.",
  ],
  extraFaqs: [
    {
      question: "Who do I call for a water emergency in San Marcos?",
      answer:
        "If water is coming up in the street or at the meter, call the City of San Marcos at 512-393-8010 for water leaks and sewer issues, or 512-393-8300 for a water or wastewater emergency. For a leak inside your home or in your own pipes, close the main shutoff valve first and then call a licensed plumber.",
    },
    {
      question: "Why is San Marcos water so hard, and what does it do to plumbing?",
      answer:
        "San Marcos water runs about 15 grains per gallon in city reporting -- firmly in the very hard range -- because the supply moves through Central Texas limestone in the Edwards Aquifer. That mineral load settles as scale inside pipes and water heaters, narrowing older lines and shortening heater life. Regular flushing for tank heaters and descaling for tankless units matters more here than in a soft-water city.",
    },
    {
      question: "My San Marcos home is near the Texas State campus. What plumbing should I watch for?",
      answer:
        "Near-campus homes are often older, with original pipe materials and shutoff valves that may seize, and student rentals see heavier shared-drain use. Watch for slow drains that keep returning, a water heater working harder than it should, and a main shutoff valve that will not turn. If you rent, the building shutoff usually runs through the property manager -- find out where it is before an emergency.",
    },
  ],
  extraLinks: [
    { label: "24-hour emergency plumber in San Marcos", href: "/cities/san-marcos/24-hour-emergency-plumber" },
    { label: "Burst pipe help in San Marcos", href: "/cities/san-marcos/burst-pipe-emergency" },
    { label: "Emergency drain cleaning in San Marcos", href: "/cities/san-marcos/emergency-drain-cleaning" },
    { label: "Emergency plumber cost in DFW: what changes the price", href: "/guides/dfw-emergency-plumbing-costs" },
  ],
};
