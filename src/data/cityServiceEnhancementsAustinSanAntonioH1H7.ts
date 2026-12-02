import type { PageEnhancement } from "./pageEnhancements";

// Austin + San Antonio content-depth expansion (Batch C, PH-C-F1 / H-3 / H-4).
// Deepens the 10 weakest REMAINING Austin and San Antonio city x service
// combos from the 2 Dec 2026 sweep (body words = <main> text before
// "Frequently asked questions" or literal "Official resources", Method B).
// The Austin and San Antonio same-day and sewer-backup combos were already
// deepened in Batch C and are NOT touched here. Each entry below is COMPLETE
// (all fields), so on wiring it replaces the thinner Batch 10 / Batch 11
// entry for the same key.
// Combos covered (current body words in brackets):
// - austin/toilet-overflow-emergency [479]
// - san-antonio/toilet-overflow-emergency [479]
// - san-antonio/sink-and-shower-drain-backup [487]
// - austin/sink-and-shower-drain-backup [490]
// - san-antonio/water-heater-emergency [494]
// - san-antonio/burst-pipe-emergency [494]
// - austin/main-sewer-line-clog [496]
// - austin/burst-pipe-emergency [497]
// - san-antonio/commercial-emergency-plumbing [499]
// - austin/water-heater-emergency [500]
// Facts used below are grounded in the repo's own data only -- nothing
// invented, no prices, no statistics, no addresses, no permit fees:
// - src/data/cities.ts: Austin, Travis County, Central Texas including
//   Travis, Williamson and Hays counties; San Antonio, Bexar County, South
//   Central Texas including Bexar, Comal and Guadalupe counties.
// - src/data/cityServiceEnhancementsAustinExpansion.ts (Batch 10) and
//   src/data/cityServiceEnhancementsSanAntonioExpansion.ts (Batch 11):
//   Austin limestone bedrock and hard water causing mineral scale in pipes
//   and fixtures; older central homes with outdated plumbing versus newer
//   construction with unfamiliar systems and PEX; new development straining
//   drainage; San Antonio historic homes versus expanding newer suburbs,
//   limestone-soil foundation shift stressing pipes, an aging sewer system
//   and heavy rainfall contributing to backups.
// - src/data/citySearchAnswers.ts: Austin Water maintains the mains and the
//   line up to the meter and takes leak reports 24/7 at 512-972-1000;
//   everything past the meter is the property owner's to repair, and the
//   cut-off valve sits just past the meter box on the owner's side; Austin
//   Water accepts leak bill adjustment requests within 90 days of the repair,
//   with the plumber's receipt or paid invoice, account number and the dates
//   of the high charges. SAWS (San Antonio Water System) takes water and
//   sewer emergency calls 24 hours a day but cannot repair plumbing on
//   private property; its advice for a suspected leak is to shut off the
//   water at the meter and then call a plumber; SAWS leak repair
//   reimbursement requests need receipts within 60 days after the repair,
//   customers are eligible for one adjustment in a 12-month period, and the
//   amount depends on the type of leak -- it is not guaranteed.
// - February 2021 freeze: National Weather Service Austin/San Antonio office
//   reported 5 to 6 consecutive days of temperature records at its climate
//   sites, February 10-18, 2021 (already cited in the repo's Austin entry).
// - src/data/waterHardness.ts contains NO Austin or San Antonio hardness
//   figure (it covers DFW-area cities only), so no grains-per-gallon number
//   is stated for either city anywhere below -- hard water is described
//   qualitatively only, as the repo's own Austin and San Antonio entries do.
// - Texas law requires calling 811 before excavation (already stated in the
//   repo's San Marcos expansion entries).
// WIRING (post-Sprint-2): in src/data/pageEnhancements.ts, import
// austinSanAntonioH1H7CityServiceEnhancements from this file and spread it
// into cityServiceEnhancements AFTER the existing Austin/San Antonio
// expansion imports, so these entries win for their keys.

export const austinSanAntonioH1H7CityServiceEnhancements: Record<string, PageEnhancement> = {
  "austin/toilet-overflow-emergency": {
    decisionTitle: "Toilet overflows in Austin: local clog or line problem?",
    decisionIntro:
      "In Austin, a toilet that overflows is usually a local clog, but the city's hard water and its mix of older central homes and fast-built suburbs change what that clog means. Mineral scale from Austin's hard water builds up on fill valves and flappers over time, so an older toilet in a central Austin home can start running or overflowing without anything being flushed down it. In the newer subdivisions spreading through Travis, Williamson and Hays counties, the more common cause is different: a recently installed fixture, leftover construction debris in a new line, or a fitting that was never seated properly. And when the toilet overflows at the same time as the tub or shower fills, the problem is past the fixture entirely -- the shared line is blocked, and no amount of plunging will clear it. Austin Water maintains the mains and the line up to the meter and takes leak reports 24 hours a day at 512-972-1000, but a toilet overflow inside the home is on the owner's side of the meter, so it is a job for a licensed plumber, not the city. The first move is always the same: close the oval shutoff valve behind the toilet and stop the water before it reaches the floor.",
    decisionItems: [
      "Turn the oval valve on the wall behind the toilet clockwise until it stops -- if the bowl stops rising, the clog is local to the toilet.",
      "It becomes an emergency when water keeps coming after the valve is shut, or when the tub or shower fills at the same time.",
      "Water that smells of sewage rather than clean tank water should be treated as an emergency at any hour.",
      "Mention whether the home is an older central Austin house or a newer suburban build, and whether the toilet is original or recently installed.",
    ],
    providerTitle: "What an Austin plumber checks first",
    providerItems: [
      "Whether the blockage is in the toilet trap, the branch line, or the shared main line.",
      "Mineral scale on the fill valve and flapper in older toilets, a common Austin hard-water failure.",
      "Whether the shutoff valve behind the toilet actually closes -- older valves often seize after years without use.",
      "Whether other fixtures back up with the toilet, which points to a line problem rather than the fixture.",
    ],
    safetyTitle: "Toilet overflow safety in Austin",
    safetyItems: [
      "Stop using all water in the home if the overflow is sewage.",
      "Keep people and pets out of water that has reached the floor.",
      "Do not keep plunging if another fixture rises -- that pushes the blockage further down the line.",
      "Mop up with disinfectant once the water is stopped; sewage water is not clean water.",
    ],
    preventionTitle: "Avoiding the next Austin toilet overflow",
    preventionItems: [
      "Only toilet paper goes down a toilet -- wipes catch on older joints and scale-narrowed lines even when the packet says flushable.",
      "Test the shutoff valve behind each toilet once a year so it turns when you need it.",
      "If a toilet keeps running or refilling slowly, have the fill valve checked: in Austin hard water, scale on the valve is often the cause, and a running toilet can mask a developing clog.",
    ],
    extraFaqs: [
      {
        question: "My Austin toilet overflows but the plunger fixed it. Do I still need a plumber?",
        answer:
          "If it was a single overflow, the bowl stopped rising when you closed the valve, and no other fixture is affected, it was most likely a local clog and you can watch it. Call for help if it overflows again within days, if the tub or shower fills at the same time, or if the water smells of sewage -- those point to a blockage further down the line, or to scale narrowing an older line.",
      },
      {
        question: "Why does my older Austin toilet keep running and overflowing?",
        answer:
          "In Austin, mineral scale from hard water builds up on the fill valve and flapper over time, so the valve stops sealing and the tank keeps refilling -- and eventually overflowing. It shows up most in older central homes with original fixtures. A plumber can replace the valve and flapper and check whether scale has narrowed the supply line as well.",
      },
      {
        question: "Who do I call for a toilet overflow in Austin -- Austin Water or a plumber?",
        answer:
          "A plumber. Austin Water maintains the mains and the line up to the meter and takes leak reports 24 hours a day at 512-972-1000, but everything past the meter -- including the plumbing inside your home -- is the property owner's to repair. Close the shutoff valve behind the toilet first, then call a licensed plumber.",
      },
    ],
    extraLinks: [
      { label: "Emergency drain cleaning in Austin", href: "/cities/austin/emergency-drain-cleaning" },
      { label: "Sewer backup help in Austin", href: "/cities/austin/sewer-backup-help" },
      { label: "24-hour emergency plumber in Austin", href: "/cities/austin/24-hour-emergency-plumber" },
    ],
  },

  "san-antonio/toilet-overflow-emergency": {
    decisionTitle: "Toilet overflows in San Antonio: clog, rain, or sewer line?",
    decisionIntro:
      "A toilet overflowing in San Antonio needs one question answered before anything else: did it happen during or just after heavy rain? San Antonio's aging sewer system can struggle to keep up in a downpour, and in that case the toilet can overflow with no clog in it at all -- a different problem from a straightforward fixture blockage, and one a plunger cannot fix. In dry weather, the usual cause is local: something caught in the trap, or a toilet in a historic-area home whose original supply line and shutoff valve have had decades to wear. The newer suburbs around Bexar, Comal and Guadalupe counties more often see fixture-level issues from recent installs or construction debris. When the toilet overflows and the tub or shower fills at the same time, the blockage is in a line those fixtures share, whatever the weather. SAWS, the San Antonio Water System, operates the city's water and sewer mains and takes emergency calls 24 hours a day, but it cannot repair plumbing on private property -- a toilet inside the home is the owner's job, fixed by a licensed plumber. The first move is always the same: close the oval shutoff valve behind the toilet.",
    decisionItems: [
      "Turn the oval valve on the wall behind the toilet clockwise until it stops -- if the bowl stops rising, the clog is local to the toilet.",
      "Note whether the overflow happened during or shortly after heavy rainfall: an overflow with no clog may point to aging sewer system capacity rather than a home plumbing issue.",
      "It becomes an emergency when water keeps coming after the valve is shut, or when the tub or shower fills at the same time.",
      "Mention whether the home is in a historic neighborhood or a newer suburb, and whether other fixtures are affected.",
    ],
    providerTitle: "What a San Antonio plumber checks first",
    providerItems: [
      "Whether the overflow coincides with heavy rainfall and aging sewer system capacity.",
      "Shutoff valve condition on older historic-area supply lines, which often seize after years without use.",
      "Whether the blockage is in the toilet trap, the branch line, or the shared main line.",
      "Whether other fixtures back up with the toilet, which points to a broader line issue rather than the fixture.",
    ],
    safetyTitle: "Toilet overflow safety in San Antonio",
    safetyItems: [
      "Stop using all water in the home if the overflow is sewage.",
      "Keep people and pets out of water that has reached the floor.",
      "Do not keep plunging if another fixture rises -- that pushes the blockage further down the line.",
      "Mop up with disinfectant once the water is stopped; sewage water is not clean water.",
    ],
    preventionTitle: "Avoiding the next San Antonio toilet overflow",
    preventionItems: [
      "Only toilet paper goes down a toilet -- wipes catch on older joints and roots even when the packet says flushable.",
      "Test the shutoff valve behind each toilet once a year so it turns when you need it.",
      "If overflows keep following heavy rain, have the line checked rather than plunging each time: a recurring rain-linked overflow points to the sewer line, not the toilet.",
    ],
    extraFaqs: [
      {
        question: "My San Antonio toilet overflows every time it rains hard. Is that a clog?",
        answer:
          "Probably not a clog in the toilet itself. San Antonio's aging sewer system can struggle to keep up during heavy rainfall, and that can push water back up through a toilet with nothing blocking it. Note the timing and tell the plumber -- a rain-linked overflow points to the sewer line and needs a different fix from a fixture clog.",
      },
      {
        question: "Who do I call for a toilet overflow in San Antonio -- SAWS or a plumber?",
        answer:
          "A plumber. SAWS, the San Antonio Water System, operates the city's water and sewer mains and takes emergency calls 24 hours a day, but it cannot repair plumbing on private property. Close the shutoff valve behind the toilet first, then call a licensed plumber. If sewage is coming up while you are not using any water at all, the city main may be involved -- SAWS's own advice is to shut off the water at the meter and then call a plumber.",
      },
      {
        question: "My San Antonio toilet overflows but the plunger fixed it. Do I still need a plumber?",
        answer:
          "If it was a single overflow, the bowl stopped rising when you closed the valve, and no other fixture is affected, it was most likely a local clog and you can watch it. Call for help if it overflows again within days, if it happens again during heavy rain, or if the tub or shower fills at the same time -- those point to a blockage or a capacity problem further down the line.",
      },
    ],
    extraLinks: [
      { label: "Emergency drain cleaning in San Antonio", href: "/cities/san-antonio/emergency-drain-cleaning" },
      { label: "Sewer backup help in San Antonio", href: "/cities/san-antonio/sewer-backup-help" },
      { label: "24-hour emergency plumber in San Antonio", href: "/cities/san-antonio/24-hour-emergency-plumber" },
    ],
  },

  "san-antonio/sink-and-shower-drain-backup": {
    decisionTitle: "Sink and shower drain backups in San Antonio",
    decisionIntro:
      "A sink or shower backing up in San Antonio usually starts as a local clog -- hair and soap scum in the shower, grease in the kitchen sink -- but the age of the home changes what happens next. In historic-area homes, the fixture drains themselves may be aging, and decades of wear narrow them so a drain that was cleared months ago slows down again sooner. In the newer suburbs spreading across Bexar, Comal and Guadalupe counties, the more common causes are construction debris left in a recently built line, grease, or a fixture-level clog typical of recent construction. Limestone soil adds a San Antonio twist: foundation shift can stress joints in the lines under and around the house, so a backup that keeps returning may not be a clog at all. When the sink and the shower back up together, or the toilet gurgles when the shower drains, the blockage sits past the trap in a line those fixtures share, and plunging harder will not fix it. Heavy rainfall can make things worse, since San Antonio's aging sewer system already struggles to keep up in a downpour.",
    decisionItems: [
      "One slow sink or shower is usually a local clog a plunger or hand snake can clear.",
      "Two fixtures backing up together, or gurgling from another drain as one empties, points to a shared line.",
      "Historic-area homes should consider aging fixture drain material as a factor in slow or blocked drains.",
      "Homes finished within the last few years should rule out leftover construction debris first.",
    ],
    providerTitle: "What a San Antonio plumber checks first",
    providerItems: [
      "Whether the clog is in the fixture trap or further down the shared line.",
      "Aging fixture drain material and general pipe deterioration in historic-area homes.",
      "Construction debris in drains of recently built or renovated suburban homes.",
      "Whether limestone-soil foundation shift has stressed a joint, when the same drain keeps backing up.",
    ],
    safetyTitle: "When a sink or shower backup is urgent in San Antonio",
    safetyItems: [
      "Sewage coming up through the tub, shower, or floor drain.",
      "Water rising in more than one fixture at once.",
      "Standing water that reaches electrical outlets or appliances.",
      "A backup combined with a strong sewer smell through the house.",
    ],
    preventionTitle: "Keeping San Antonio sinks and showers draining",
    preventionItems: [
      "Use a hair catcher in the shower -- it is the cheapest fix for the most common shower clog.",
      "Keep grease out of the kitchen sink; it hardens and catches on older joints in historic-area lines.",
      "Run water through guest-bathroom drains that go unused for weeks so the trap seal does not dry out and let sewer gas in.",
    ],
    extraFaqs: [
      {
        question: "Why does my San Antonio shower fill up when the toilet flushes?",
        answer:
          "Because the shower and the toilet share a drain line, and the blockage sits past the point where the two join. When the toilet flushes, the water has nowhere to go except up through the lowest drain -- usually the shower or tub. That is a shared-line blockage, not a shower clog, and it needs a plumber with a snake or camera, not a stronger plunger.",
      },
      {
        question: "My San Antonio drain keeps clogging in the same spot. What is causing it?",
        answer:
          "A drain that clogs again weeks after a clearing usually has a cause the clearing did not remove: aging fixture drain material in a historic-area home, a joint stressed by limestone-soil foundation shift, or a partial blockage further down the shared line. A camera inspection shows which one it is before anyone proposes a bigger repair.",
      },
      {
        question: "Can heavy rain cause a drain backup inside my San Antonio home?",
        answer:
          "Yes -- San Antonio's aging sewer system can struggle to keep up during heavy rainfall, and that can push water back up through the lowest drains in the house. If backups keep arriving with the rain, tell the plumber the timing: a rain-linked backup points to the sewer line and the city main, not to a clog in one fixture.",
      },
    ],
    extraLinks: [
      { label: "Emergency drain cleaning in San Antonio", href: "/cities/san-antonio/emergency-drain-cleaning" },
      { label: "Sewer backup help in San Antonio", href: "/cities/san-antonio/sewer-backup-help" },
      { label: "24-hour emergency plumber in San Antonio", href: "/cities/san-antonio/24-hour-emergency-plumber" },
    ],
  },

  "austin/sink-and-shower-drain-backup": {
    decisionTitle: "Sink and shower drain backups in Austin",
    decisionIntro:
      "In Austin, a sink or shower backing up is usually a local clog -- hair and soap scum in the shower, grease in the kitchen sink -- but the city's hard water gives the clog a head start. Mineral scale from Austin's hard water narrows pipes over time, especially in older central homes, so a drain that was cleared months ago slows down again sooner, and a partial blockage turns into a full backup faster than it would in a soft-water city. In the newer subdivisions spreading through Travis, Williamson and Hays counties, the cause is more often grease, soap, or leftover construction debris in a recently built line. Austin's rapid growth strains the city's drainage systems too, so a backup in a newer development may not be a fixture problem at all. When the sink and the shower back up together, or the toilet gurgles when the shower drains, the blockage sits past the trap in a line those fixtures share, and plunging harder will not fix it.",
    decisionItems: [
      "One slow sink or shower is usually a local clog a plunger or hand snake can clear.",
      "Two fixtures backing up together, or gurgling from another drain as one empties, points to a shared line.",
      "Older central homes should consider mineral scale buildup as a factor in slow or blocked drains.",
      "Homes finished within the last few years should rule out leftover construction debris first.",
    ],
    providerTitle: "What an Austin plumber checks first",
    providerItems: [
      "Whether the clog is in the fixture trap or further down the shared line.",
      "Mineral scale buildup narrowing older home drain lines, the most common Austin hard-water effect.",
      "Construction debris in drains of recently built or renovated homes.",
      "Grease and soap buildup in kitchen lines regardless of home age, and whether the issue is isolated to one fixture or affects multiple drains.",
    ],
    safetyTitle: "When a sink or shower backup is urgent in Austin",
    safetyItems: [
      "Sewage coming up through the tub, shower, or floor drain.",
      "Water rising in more than one fixture at once.",
      "Standing water that reaches electrical outlets or appliances.",
      "A backup combined with a strong sewer smell through the house.",
    ],
    preventionTitle: "Keeping Austin sinks and showers draining",
    preventionItems: [
      "Use a hair catcher in the shower -- it is the cheapest fix for the most common shower clog.",
      "Keep grease out of the kitchen sink; it hardens faster in lines already narrowed by hard-water scale.",
      "Run water through guest-bathroom drains that go unused for weeks so the trap seal does not dry out and let sewer gas in.",
    ],
    extraFaqs: [
      {
        question: "Why does my Austin shower fill up when the toilet flushes?",
        answer:
          "Because the shower and the toilet share a drain line, and the blockage sits past the point where the two join. When the toilet flushes, the water has nowhere to go except up through the lowest drain -- usually the shower or tub. That is a shared-line blockage, not a shower clog, and it needs a plumber with a snake or camera, not a stronger plunger.",
      },
      {
        question: "Why does the same Austin drain keep clogging after it was cleared?",
        answer:
          "A drain that clogs again weeks after a clearing usually has a cause the clearing did not remove: mineral scale from Austin's hard water narrowing an older line, or a partial blockage further down the shared line. A camera inspection shows which one it is. A water softener can help reduce future scale-related drain issues, but it will not clear a blockage that is already there.",
      },
      {
        question: "Should I use chemical drain cleaner on an Austin drain backup?",
        answer:
          "No -- chemical drain cleaners can worsen mineral buildup and damage fittings, and they do nothing for a blockage past the trap in a shared line. Stop using the affected fixture, try a plunger or hand snake for a single slow drain, and call a plumber if two fixtures back up together or the water is sewage.",
      },
    ],
    extraLinks: [
      { label: "Emergency drain cleaning in Austin", href: "/cities/austin/emergency-drain-cleaning" },
      { label: "Sewer backup help in Austin", href: "/cities/austin/sewer-backup-help" },
      { label: "24-hour emergency plumber in Austin", href: "/cities/austin/24-hour-emergency-plumber" },
    ],
  },

  "san-antonio/water-heater-emergency": {
    decisionTitle: "Water heater emergencies in San Antonio",
    decisionIntro:
      "San Antonio's mix of historic homes and newer suburbs means a water heater emergency looks different depending on the neighborhood. In a historic-area home, the emergency is usually an aging tank nearing the end of its service life -- a tank that has spent decades heating San Antonio's hard water, with scale building up inside it year after year. In the newer suburbs across Bexar, Comal and Guadalupe counties, the home more commonly runs a modern tankless or high-efficiency unit, and the failure is more often an error code, a sensor, or scale on the heat exchanger than a dead tank. Limestone-soil foundation shift can also tug at supply line connections near the unit in either type of home. The warning signs are worth knowing before the unit fails outright: no hot water plus a popping or rumbling tank usually means sediment, while water coming from the tank body itself means a corroded tank that cannot be patched. Keep the invoice from any emergency repair -- SAWS, the San Antonio Water System, accepts leak repair reimbursement requests with receipts due within 60 days after the repair, one adjustment per customer in a 12-month period, and the amount depends on the type of leak.",
    decisionItems: [
      "Older historic-area homes should consider the water heater's overall age first.",
      "Newer suburban homes with tankless units should check for error codes before assuming a major failure.",
      "No hot water plus a popping or rumbling tank usually means sediment from hard water, not a dead heater.",
      "Water coming from the tank body itself means a corroded tank that cannot be patched -- replacement, not repair.",
    ],
    providerTitle: "What a San Antonio plumber checks first",
    providerItems: [
      "Tank age and corrosion in historic-area homes, and how much sediment hard water has left inside.",
      "Tankless error codes and scale buildup in newer suburban installs.",
      "Supply line connection integrity near the unit, including any foundation-shift stress on the connections.",
      "Venting and ignition condition appropriate to the unit type.",
    ],
    safetyTitle: "Water heater safety in San Antonio",
    safetyItems: [
      "Water pooling under the tank plus a gas smell: leave the area and do not touch switches or appliances.",
      "A relief valve discharging steadily is not normal -- shut the unit down and call for help.",
      "Scorch marks or a melted vent pipe mean the unit should not be restarted.",
      "Turn off the water supply to a leaking tank before mopping up, so the leak cannot keep feeding the floor.",
    ],
    preventionTitle: "Making a San Antonio water heater last",
    preventionItems: [
      "Flush sediment from a tank heater regularly -- San Antonio's hard water builds scale faster than soft water, and scale is what kills tanks early.",
      "Descale a tankless unit on schedule; a tankless heater cutting out mid-shower here is most often scale on the heat exchanger.",
      "Check the anode rod on an older tank: once it is gone, the tank itself starts corroding.",
    ],
    extraFaqs: [
      {
        question: "Why does San Antonio hard water matter for my water heater?",
        answer:
          "San Antonio's water is hard, and that mineral load settles as scale inside a tank heater and on a tankless heat exchanger, cutting efficiency and shortening the unit's life. In a historic-area home with an aging tank, scale is often what finishes the tank off. Regular flushing for tanks and descaling for tankless units matters more here than in a soft-water city.",
      },
      {
        question: "Will SAWS reimburse me after a water heater leak repair in San Antonio?",
        answer:
          "It may. SAWS has a leak repair reimbursement request: receipts are due within 60 days after the repair, customers are eligible for one adjustment in a 12-month period, and the amount depends on the type of leak. It is not guaranteed, so keep the plumber's receipt or paid invoice and the dates of the high charges. SAWS takes water and sewer emergency calls 24 hours a day, but it cannot repair plumbing on private property.",
      },
      {
        question: "My San Antonio water heater is making a popping noise. Is it an emergency?",
        answer:
          "A popping or rumbling tank usually means sediment from hard water has built up inside and is boiling as the burner fires -- it is not yet an emergency, but it is a warning that the tank is working harder than it should. Call for help soon, and sooner if the tank is also leaking, the relief valve is discharging steadily, or there is a gas smell.",
      },
    ],
    extraLinks: [
      { label: "Water heater repair-or-replace calculator", href: "/tools/water-heater-repair-or-replace-calculator" },
      { label: "Water leak at your San Antonio home: who fixes it", href: "/blog/saws-water-leak-who-fixes-it-san-antonio" },
      { label: "24-hour emergency plumber in San Antonio", href: "/cities/san-antonio/24-hour-emergency-plumber" },
    ],
  },

  "san-antonio/burst-pipe-emergency": {
    decisionTitle: "Burst pipes in San Antonio: what to shut off first",
    decisionIntro:
      "A burst pipe in San Antonio usually comes from one of two directions, and the neighborhood tells you which. In a historic-area home, the failure is most often aging original pipe corroded over decades, with limestone-soil foundation shift adding stress until a weakened section gives way. In the newer suburbs, the pipe is more likely a modern PEX system, and the failure is a fitting or joint that has worked loose as the foundation settled. Either way, the first move is the same -- shut off the main water valve before anything else -- and SAWS's own advice for a suspected leak is to shut off the water at the meter and then call a plumber. San Antonio is also more freeze-exposed than its reputation suggests: in the February 10-18, 2021 winter storm, the National Weather Service Austin/San Antonio office reported 5 to 6 consecutive days of temperature records at its climate sites, and burst pipes followed across the region, in homes whose pipes run through attics, garages and exterior walls never built for extended sub-freezing temperatures. Keep the invoice from any emergency repair -- SAWS accepts leak repair reimbursement requests with receipts due within 60 days after the repair.",
    decisionItems: [
      "Shut off the main water valve first, not just the valve nearest the burst: a burst pipe can be fed from more than one direction.",
      "Historic-area homes should suspect aging pipe corrosion combined with foundation shift stress.",
      "Newer suburban homes should suspect a PEX fitting or joint failure from foundation shift.",
      "Mention any known history of foundation movement or repair on your property when requesting service.",
    ],
    providerTitle: "What a San Antonio plumber checks after a burst",
    providerItems: [
      "Whether the pipe split in more than one place -- a frozen pipe often cracks at several points along the same run.",
      "Original pipe corrosion combined with limestone-soil foundation shift in historic homes.",
      "PEX manifold and fitting integrity in newer suburban construction.",
      "Whether the main shutoff valve closes fully, since older valves can seize and fail when you need them most.",
    ],
    safetyTitle: "Burst pipe safety in San Antonio",
    safetyItems: [
      "Water reaching outlets, the electrical panel, or light fixtures means the power risk comes first.",
      "A ceiling sagging or dripping can come down -- stay out from under it.",
      "Move furniture and electronics away from spreading water only when it is safe to walk through the area.",
      "Take photos of the damage and the shutoff valve position before cleanup begins; this documentation can matter for an insurance claim.",
    ],
    preventionTitle: "Freeze and foundation prevention for San Antonio homes",
    preventionItems: [
      "Before a hard freeze, disconnect hoses, insulate outdoor faucets and exposed pipes, and know where the main shutoff is.",
      "Drip exposed faucets and keep cabinet doors open under sinks on outside walls during a freeze warning.",
      "If your home has a history of foundation movement, mention it on any plumbing call -- shift stresses pipes and joints long before anything bursts.",
    ],
    extraFaqs: [
      {
        question: "Where is the main water shutoff in a San Antonio home?",
        answer:
          "In many San Antonio homes it is in the garage, a utility closet, or the meter box near the curb -- and SAWS's own advice for a suspected leak is to shut off the water at the meter and then call a plumber. Find it before you need it: in a burst-pipe emergency you do not want to be hunting for it while water spreads. If the valve will not turn, do not force it hard enough to break it; look for another upstream valve and call for help.",
      },
      {
        question: "Will SAWS reimburse me after a burst pipe repair in San Antonio?",
        answer:
          "It may. SAWS has a leak repair reimbursement request: receipts are due within 60 days after the repair, customers are eligible for one adjustment in a 12-month period, and the amount depends on the type of leak. It is not guaranteed, so keep the plumber's receipt or paid invoice and the dates of the high charges.",
      },
      {
        question: "Do San Antonio homes really get burst pipes in a freeze?",
        answer:
          "Yes. In the February 10-18, 2021 winter storm, the National Weather Service Austin/San Antonio office reported 5 to 6 consecutive days of temperature records at its climate sites, and burst pipes followed across the region. Many San Antonio homes run pipes through attics, garages and exterior walls that were never built for extended sub-freezing temperatures, so a hard freeze is the highest-risk time for a burst here.",
      },
    ],
    extraLinks: [
      { label: "Burst pipe in Dallas: what to shut off first", href: "/blog/burst-pipe-in-dallas-what-to-shut-off-first" },
      { label: "Frozen pipes in DFW: prevention before the next freeze", href: "/blog/frozen-pipes-dallas-fort-worth-prevention-before-the-next-freeze" },
      { label: "24-hour emergency plumber in San Antonio", href: "/cities/san-antonio/24-hour-emergency-plumber" },
    ],
  },

  "austin/main-sewer-line-clog": {
    decisionTitle: "Main sewer line clogs in Austin",
    decisionIntro:
      "A main sewer line clog in Austin often relates to where the home sits and how old its line is. In older central neighborhoods, the line is commonly narrowed by mineral scale from Austin's hard water, or opened up by roots finding their way into aging laterals -- and the two problems feed each other, since scale gives roots something to catch on. In the newer developments spreading through Travis, Williamson and Hays counties, the more common causes are construction debris left in a new main, or a joint stressed by foundation shift in Austin's limestone soil. New development also strains the city's drainage systems, so a clog in a fast-growing area may not be a private-line problem at all. Homes on the edge of the city may be on a private well and septic rather than city water and sewer, which changes the diagnosis entirely, so the first question is always which system the home is on. A camera inspection confirms the exact cause before any digging is proposed, and Texas law requires calling 811 before excavation.",
    decisionItems: [
      "Several drains backing up at once, sewage at the lowest drain, or an overflowing outdoor cleanout usually means the main line, not one fixture.",
      "Mention whether your home is older with original plumbing or newer construction, and whether it is on city sewer or septic.",
      "Older homes should consider mineral scale buildup or root intrusion first.",
      "Newer development homes with a recent backup should consider construction debris or a foundation-shift joint issue.",
    ],
    providerTitle: "What an Austin plumber checks first",
    providerItems: [
      "Mineral scale buildup common with Austin's hard water, narrowing older lines over time.",
      "Root intrusion in older neighborhood laterals, and whether roots have caught on scale or a damaged joint.",
      "Construction debris or joint misalignment in newer development mains.",
      "Camera inspection findings before recommending repair, and where the line runs if the home is on septic.",
    ],
    safetyTitle: "Sewage backup safety in Austin",
    safetyItems: [
      "Stop using water in the home until the line is cleared.",
      "Avoid contact with backed-up wastewater.",
      "Ventilate the area if sewer gas odor is present.",
      "Keep children and pets away from any sewage that has reached floors or the yard.",
    ],
    preventionTitle: "Reducing repeat main-line clogs in Austin",
    preventionItems: [
      "Do not flush wipes, even ones labelled flushable -- they catch on older joints, roots and scale.",
      "Have the line camera-inspected after a second backup in a year, rather than paying for a third clearing.",
      "Consider a water softener if scale keeps narrowing lines -- Austin's hard water is the quiet cause behind many repeat clogs.",
    ],
    extraFaqs: [
      {
        question: "How do I know if an Austin sewer backup is in the city main or my line?",
        answer:
          "If the backup only shows up when you run water inside the home, it is likely in your private lateral. If sewage is coming up while you are not using any water, or water is running in the street, call Austin Water at 512-972-1000 -- Austin Water maintains the mains and the line up to the meter and takes leak reports 24 hours a day. A plumber's camera inspection can also show exactly where the blockage sits.",
      },
      {
        question: "Why does my Austin sewer line keep clogging?",
        answer:
          "A line that clogs again weeks after a clearing usually has a cause the clearing did not remove: mineral scale from Austin's hard water narrowing an older line, root intrusion, or a joint stressed by limestone-soil foundation shift. In a newer development, construction debris is also possible. A camera inspection shows which one it is before anyone proposes a bigger repair.",
      },
      {
        question: "My Austin home is on septic, not city sewer. Does that change a main-line clog?",
        answer:
          "Yes -- if your home is on a private well and septic, there is no city main to blame, and the diagnosis runs through the septic system and its drain field instead. Mention that the home is on septic when you call, since the equipment and the fix are different from a city-sewer line.",
      },
    ],
    extraLinks: [
      { label: "Sewer backup help in Austin", href: "/cities/austin/sewer-backup-help" },
      { label: "Sewer line repair cost calculator", href: "/tools/sewer-line-repair-cost-calculator" },
      { label: "24-hour emergency plumber in Austin", href: "/cities/austin/24-hour-emergency-plumber" },
    ],
  },

  "austin/burst-pipe-emergency": {
    decisionTitle: "Burst pipes in Austin: what to shut off first",
    decisionIntro:
      "Austin's mix of older homes with outdated plumbing and rapid new construction means burst pipes here come from two different directions: aging original pipe material corroding over decades in older central homes, or fitting failures in modern PEX systems installed during the city's fast growth. Mineral scale from Austin's hard water can weaken older pipe walls over time, so a burst in an older home is rarely just about one cold night. And Austin is more freeze-exposed than newcomers expect: in the February 10-18, 2021 winter storm, the National Weather Service Austin/San Antonio office reported 5 to 6 consecutive days of temperature records at its climate sites, and burst pipes followed across the region, in homes whose pipes run through attics, garages and exterior walls never built for extended sub-freezing temperatures. The first move is always the same -- shut off the main water valve before anything else. The cut-off valve sits just past the meter box on your side of the meter, and everything past the meter is the property owner's to repair, so Austin Water cannot shut it off for you. Keep the invoice from any emergency repair: Austin Water accepts leak bill adjustment requests within 90 days of the repair, with the plumber's receipt or paid invoice, account number and the dates of the high charges.",
    decisionItems: [
      "Shut off the main water valve first, not just the valve nearest the burst: a burst pipe can be fed from more than one direction.",
      "Older homes with outdated plumbing should suspect aging pipe corrosion first, made worse by hard-water scale.",
      "Newer construction homes should suspect a fitting or joint failure in modern PEX systems.",
      "Mention your home's approximate age when requesting service, and whether the burst followed a freeze.",
    ],
    providerTitle: "What an Austin plumber checks after a burst",
    providerItems: [
      "Whether the pipe split in more than one place -- a frozen pipe often cracks at several points along the same run.",
      "Original pipe material and corrosion level in older homes, and how much scale has narrowed the line.",
      "PEX manifold and fitting integrity in newer construction.",
      "Whether the main shutoff valve closes fully, since older valves can seize and fail when you need them most.",
    ],
    safetyTitle: "Burst pipe safety in Austin",
    safetyItems: [
      "Water reaching outlets, the electrical panel, or light fixtures means the power risk comes first.",
      "A ceiling sagging or dripping can come down -- stay out from under it.",
      "Move furniture and electronics away from spreading water only when it is safe to walk through the area.",
      "Take photos of the damage and the shutoff valve position before cleanup begins; this documentation can matter for an insurance claim.",
    ],
    preventionTitle: "Freeze prevention for Austin homes",
    preventionItems: [
      "Before a hard freeze, disconnect hoses, insulate outdoor faucets and exposed pipes, and know where the main shutoff is -- it sits just past the meter box on your side.",
      "Drip exposed faucets and keep cabinet doors open under sinks on outside walls during a freeze warning.",
      "Test the main shutoff valve once a year so it turns when you need it; an older valve that has seized is a second emergency inside the first.",
    ],
    extraFaqs: [
      {
        question: "Where is the main water shutoff in an Austin home?",
        answer:
          "The cut-off valve sits just past the meter box on your side of the meter. Everything past the meter is the property owner's to repair, so find the valve before you need it -- in a burst-pipe emergency you do not want to be hunting for it while water spreads. If the valve will not turn, do not force it hard enough to break it; look for another upstream valve and call for help.",
      },
      {
        question: "Can I get a water bill credit after a burst pipe in Austin?",
        answer:
          "Possibly. Austin Water accepts leak bill adjustment requests within 90 days of the repair, with the plumber's receipt or paid invoice, your account number and the dates of the high charges. Keep the invoice from any emergency repair for the request. Austin Water takes leak reports 24 hours a day at 512-972-1000, but a burst inside the home is on your side of the meter and is a job for a licensed plumber.",
      },
      {
        question: "Do Austin homes really get burst pipes in a freeze?",
        answer:
          "Yes. In the February 10-18, 2021 winter storm, the National Weather Service Austin/San Antonio office reported 5 to 6 consecutive days of temperature records at its climate sites, and burst pipes followed across the region. Many Austin homes run pipes through attics, garages and exterior walls that were never built for extended sub-freezing temperatures, so a hard freeze is the highest-risk time for a burst here.",
      },
    ],
    extraLinks: [
      { label: "Burst pipe in Dallas: what to shut off first", href: "/blog/burst-pipe-in-dallas-what-to-shut-off-first" },
      { label: "Frozen pipes in DFW: prevention before the next freeze", href: "/blog/frozen-pipes-dallas-fort-worth-prevention-before-the-next-freeze" },
      { label: "24-hour emergency plumber in Austin", href: "/cities/austin/24-hour-emergency-plumber" },
    ],
  },

  "san-antonio/commercial-emergency-plumbing": {
    decisionTitle: "Commercial plumbing emergencies in San Antonio",
    decisionIntro:
      "A commercial plumbing emergency in San Antonio usually means a business that cannot operate with its water off or its drains backing up -- a restaurant or bar near downtown and the River Walk, a shop or office in one of the newer suburban retail corridors, or a multi-unit building where one failed line affects every tenant on it. The city's mix shapes the calls: historic downtown commercial buildings, including those near the River Walk, run aging supply and drain lines that fail from decades of wear, while newer suburban buildouts more often see fixture wear from high daily traffic, or a problem still covered by a contractor warranty. In a commercial building the shutoff is often in a utility room or a shared riser, not inside the affected unit, and the first job is finding it before water reaches stock, equipment, or other tenants. High-traffic tourist and retail areas see more frequent fixture-level issues from volume alone, and a restaurant drain backup needs different equipment on the truck from an office leak -- so the business type is the first thing to mention when calling.",
    decisionItems: [
      "Know where the building shutoff is before an emergency -- in a multi-unit building it is rarely inside your own unit.",
      "A drain backup that affects more than one unit points to a shared line, and the building owner or manager needs to know at once.",
      "Mention the business type when calling: a restaurant drain backup and an office leak need different equipment on the truck.",
      "Keep a written record of the outage and the repair -- for a business, the paper trail matters for insurance and for the landlord.",
    ],
    providerTitle: "What a San Antonio commercial plumber checks first",
    providerItems: [
      "The building shutoff and riser layout, so water can be stopped without shutting down the whole block.",
      "Aging supply and drain line condition in historic downtown buildings.",
      "Contractor warranty status for newer suburban commercial buildouts.",
      "Backflow prevention and code compliance appropriate to the building's age, and who holds the testing records.",
    ],
    safetyTitle: "Commercial plumbing safety in San Antonio",
    safetyItems: [
      "Sewage in a food-service area means the area stops serving until it is cleared and cleaned.",
      "Water near electrical panels, servers, or kitchen equipment is a power risk first.",
      "Post a notice and keep customers and staff out of affected areas until the water is stopped.",
      "Do not keep trading through an active leak -- water damage spreads faster than the repair queue.",
    ],
    preventionTitle: "Keeping a San Antonio business running",
    preventionItems: [
      "Schedule grease-trap and drain maintenance before the busy tourist season, not after the first backup.",
      "Test building shutoff valves yearly so they turn when an emergency needs them.",
      "Keep the property manager's emergency number and the plumber's number together at the front desk, not in one person's phone.",
    ],
    extraFaqs: [
      {
        question: "A drain backs up in my San Antonio restaurant. What do I do first?",
        answer:
          "Stop using water in the affected area, keep staff and customers away from any sewage, and find the building shutoff if water is still rising. Then call for commercial help and tell them it is a restaurant: grease buildup is the most common cause, and the crew needs to know the business type before they arrive. Keep a written record of the outage for insurance and the landlord.",
      },
      {
        question: "Who handles plumbing permits for commercial work in San Antonio?",
        answer:
          "A licensed plumber usually handles the permit side of commercial plumbing work. The site's San Antonio permit guide explains when a homeowner can pull a permit and when the work needs a licensed plumber -- for a commercial building, the plumber is the one to ask before work starts, not after.",
      },
      {
        question: "My San Antonio shop is in a historic downtown building. What plumbing should I watch for?",
        answer:
          "Historic downtown buildings run aging supply and drain lines that fail from decades of wear, and limestone-soil foundation shift can stress pipes and joints in them as well. Watch for slow drains that keep returning, a water heater working harder than it should, and a building shutoff valve that will not turn -- and have the lines assessed periodically rather than waiting for the first failure.",
      },
    ],
    extraLinks: [
      { label: "Plumbing permit in San Antonio: can a homeowner pull it?", href: "/blog/san-antonio-plumbing-permit-homeowner-or-plumber" },
      { label: "24-hour emergency plumber in San Antonio", href: "/cities/san-antonio/24-hour-emergency-plumber" },
      { label: "Emergency drain cleaning in San Antonio", href: "/cities/san-antonio/emergency-drain-cleaning" },
    ],
  },

  "austin/water-heater-emergency": {
    decisionTitle: "Water heater emergencies in Austin",
    decisionIntro:
      "Austin's hard water and limestone bedrock lead to mineral scale buildup inside water heaters, which shortens tank lifespan and can cause tankless units in newer homes to throw error codes -- and which type of failure you get depends on the home. In an older central Austin house, the emergency is usually an aging tank nearing the end of its service life, with years of scale settled inside it; in the newer subdivisions spreading through Travis, Williamson and Hays counties, the home more commonly runs a modern tankless or high-efficiency unit, and the failure is more often scale on the heat exchanger, an igniter, or a sensor. A water softener can reduce future scale-related failures, but it will not save a tank that is already corroding. The warning signs are worth knowing before the unit fails outright: no hot water plus a popping or rumbling tank usually means sediment, while water coming from the tank body itself means a corroded tank that cannot be patched. Keep the invoice from any emergency repair: Austin Water accepts leak bill adjustment requests within 90 days of the repair, with the plumber's receipt or paid invoice, account number and the dates of the high charges.",
    decisionItems: [
      "Reduced hot water output often points to mineral scale buildup in the tank or heat exchanger.",
      "Older homes with outdated plumbing should consider the water heater's overall age.",
      "Newer homes with tankless units should check for error codes from scale buildup.",
      "Water coming from the tank body itself means a corroded tank that cannot be patched -- replacement, not repair.",
    ],
    providerTitle: "What an Austin plumber checks first",
    providerItems: [
      "Mineral scale buildup in tank or tankless units, and how much sediment hard water has left inside.",
      "Overall unit age and condition, especially in older homes.",
      "Tankless error codes tied to hard water scale, and venting and ignition condition appropriate to the unit type.",
      "Whether a water softener is already fitted, since scale will keep returning without one.",
    ],
    safetyTitle: "Water heater safety in Austin",
    safetyItems: [
      "Water pooling under the tank plus a gas smell: leave the area and do not touch switches or appliances.",
      "A relief valve discharging steadily is not normal -- shut the unit down and call for help.",
      "Scorch marks or a melted vent pipe mean the unit should not be restarted.",
      "Turn off the water supply to a leaking tank before mopping up, so the leak cannot keep feeding the floor.",
    ],
    preventionTitle: "Making an Austin water heater last",
    preventionItems: [
      "Flush sediment from a tank heater regularly -- Austin's hard water builds scale faster than soft water, and scale is what kills tanks early.",
      "Descale a tankless unit on schedule; a tankless heater cutting out mid-shower here is most often scale on the heat exchanger.",
      "Check the anode rod on an older tank: once it is gone, the tank itself starts corroding.",
    ],
    extraFaqs: [
      {
        question: "Why does Austin hard water matter for my water heater?",
        answer:
          "Austin's hard water and limestone bedrock lead to mineral scale buildup inside water heaters, which shortens tank lifespan and can cause tankless units to throw error codes. That mineral load settles as scale inside a tank heater and on a tankless heat exchanger, cutting efficiency and shortening the unit's life. Regular flushing for tanks and descaling for tankless units matters more here than in a soft-water city, and a water softener can reduce future scale-related failures.",
      },
      {
        question: "Can I get a water bill credit after a water heater leak in Austin?",
        answer:
          "Possibly. Austin Water accepts leak bill adjustment requests within 90 days of the repair, with the plumber's receipt or paid invoice, your account number and the dates of the high charges. Keep the invoice from any emergency repair for the request. Austin Water takes leak reports 24 hours a day at 512-972-1000, but a leak inside the home is on your side of the meter and is a job for a licensed plumber.",
      },
      {
        question: "My Austin water heater is making a popping noise. Is it an emergency?",
        answer:
          "A popping or rumbling tank usually means sediment from hard water has built up inside and is boiling as the burner fires -- it is not yet an emergency, but it is a warning that the tank is working harder than it should. Call for help soon, and sooner if the tank is also leaking, the relief valve is discharging steadily, or there is a gas smell.",
      },
    ],
    extraLinks: [
      { label: "Water heater repair-or-replace calculator", href: "/tools/water-heater-repair-or-replace-calculator" },
      { label: "Water hardness by city: what it does to your water heater", href: "/blog/dfw-water-hardness-by-city-what-it-does-to-your-water-heater" },
      { label: "24-hour emergency plumber in Austin", href: "/cities/austin/24-hour-emergency-plumber" },
    ],
  },
};
