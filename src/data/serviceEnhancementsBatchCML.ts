import type { PageEnhancement } from "./pageEnhancements";

// Service-hub enhancements (Batch C-ML, M-13, 2026-12-02). Enhancement sections
// for the four new /services/ hubs in src/data/services.ts (slab-leak-repair,
// gas-leak-detection, hydro-jetting, sewer-line-repair). All copy is grounded
// in already-published repo content: the matching /guides/ pages, the 10 new
// blog articles (PR #35/#36/#37) and their enhancements, the cost calculators
// and the cost guides. No prices, testimonials, reviews, addresses, hours or
// named experts are invented; published price ranges are quoted with their
// source named in the text, exactly as the blog articles do.
// WIRING (post-Sprint-2, do NOT apply before the 3-4 Dec push): in
// src/data/pageEnhancements.ts, spread serviceEnhancementsBatchCML into
// serviceEnhancements (alongside the other staged spreads). This file is
// staged now; it changes nothing until wired. The service template renders
// these sections via <EnhancementSections enhancement={enhancement} /> and
// includes the extraFaqs in the page's FAQPage schema (see the priority
// update: FAQ/rich-result eligibility).

export const serviceEnhancementsBatchCML: Record<string, PageEnhancement> = {
  "slab-leak-repair": {
    decisionTitle: "How to decide what a slab leak needs",
    decisionIntro:
      "A slab leak is confirmed in stages, and the repair method follows the diagnosis -- not the other way round. Work through these before anyone opens concrete.",
    decisionItems: [
      "Start with the free meter test: turn everything off, watch the leak indicator for 15 to 30 minutes. If it moves with zero water use, water is escaping on your side of the meter.",
      "A warm patch on the floor points to a hot water line; a cold damp patch points to a cold line. That distinction decides where detection starts.",
      "Ask the provider which detection methods they use -- meter isolation, pressure testing, acoustic listening, thermal imaging, tracer gas -- and whether they confirm with two methods before opening the floor.",
      "A spot repair through the floor makes sense only when the leak is local and the rest of the line is sound. Rerouting through the attic and walls bypasses the buried section entirely; lining repairs from inside the pipe.",
      "Get the price of detection alone, separately from any repair, and get the repair price in writing with flooring restoration stated -- detection and repair are separate charges.",
      "Slab leak detection cost is driven by method and access, not by the leak itself: a meter-and-pressure confirmation is the simplest job, acoustic listening and thermal imaging add time, and tracer gas or line isolation is used when the first pass cannot pinpoint the spot. Flooring over the suspected area, how many lines have to be isolated, and whether a second method is needed to confirm before opening concrete all move the price -- ask which methods are included before you agree.",
      "Slab leak signs to check before you call: a water bill that climbs with no change in use, the meter moving with everything off, a warm or damp patch on the floor, running-water sounds at night, musty smell, buckling flooring or popping tiles, and new cracks or doors that suddenly stick as the slab shifts. One sign can have another cause; two or more together in a DFW clay-soil home is the pattern that justifies professional detection."
    ],
    providerTitle: "What a provider may need to check",
    providerItems: [
      "The meter test result and whether the leak indicator moved.",
      "Whether the warm or damp patch is on a hot or cold line.",
      "The home's age and whether the under-slab lines are original copper.",
      "Flooring type over the suspected leak, and what restoration it needs.",
      "Whether the water heater, fixtures and visible piping show the same hard-water scale that narrows old copper lines."
    ],
    safetyTitle: "When DIY should stop",
    safetyItems: [
      "Stop if you are considering breaking concrete to find the leak -- detection first, opening second, and only over a confirmed location.",
      "Stop if water is reaching electrical outlets, appliances or the panel.",
      "Stop if the floor is buckling, tiles are popping, or a musty smell suggests water has been spreading under the slab for a while.",
      "Stop if the meter spins fast enough to suggest a major break rather than a pinhole -- shut off the main valve and call for urgent help."
    ],
    preventionTitle: "Preparation that can reduce future urgency",
    preventionItems: [
      "Know where your water meter and leak indicator are before you need them, and read the meter once a month -- a bill that climbs for no reason is the earliest slab leak signal.",
      "Note the age of the home's under-slab copper lines: a house from the 1960s, 70s or 80s with original copper is the profile that leaks most.",
      "Keep photos of flooring, baseboards and water heater labels -- they help an insurer separate the damage caused by the leak from the pipe repair itself."
    ],
    extraFaqs: [
      {
        question: "How do I know if I have a slab leak or just a high water bill?",
        answer:
          "Run the meter test. Turn everything off, watch the leak indicator for 15 to 30 minutes. If it moves with zero water use in the house, water is escaping somewhere -- and if you also have a warm patch on the floor or the sound of running water at night, a slab leak is the likely cause."
      },
      {
        question: "Can a slab leak be fixed without breaking the floor?",
        answer:
          "Sometimes. Pipe rerouting bypasses the buried section entirely through the attic and walls, and pipe lining repairs from inside. A spot repair needs the floor opened above the leak -- but proper detection keeps that opening small, ideally under a square foot."
      },
      {
        question: "How much does slab leak detection cost?",
        answer:
          "Published national ranges from Angi 2026 put professional slab leak detection at $150 to $400, averaging around $280, depending on the methods used. It is billed separately from the repair. Our slab-leak repair cost calculator gives a starting estimate for the full job."
      },
      {
        question: "Will my homeowners insurance cover a slab leak?",
        answer:
          "Often, the damage caused by the leak -- flooring, drywall, the access work -- is covered, while the pipe repair itself is not. It depends on the policy and the cause. Our guide to Texas insurance and plumbing leaks explains the distinction, and you should call your insurer before authorising work."
      },
      {
        question: "Why are slab leaks so common in Dallas-Fort Worth?",
        answer:
          "Expansive clay soil is the single biggest reason: the clay swells when wet and shrinks when dry, lifting and dropping the ground under a house by inches over a season and stressing every buried pipe. Large parts of Dallas and Fort Worth were built in the 1960s, 70s and 80s with copper supply lines under the slab, and DFW water is very hard -- 10 to 17 grains per gallon in cities including Frisco, McKinney, Rockwall and Forney -- which accelerates corrosion inside copper pipe."
      }
    ],
    extraLinks: [
      { label: "Slab leaks in DFW: the guide", href: "/guides/dfw-slab-leaks" },
      { label: "Slab leak detection: how to find a leak under your foundation", href: "/blog/slab-leak-detection-dallas-fort-worth" },
      { label: "slab leak repair cost", href: "/tools/slab-leak-repair-cost-calculator" },
      { label: "Slab leak warning signs DFW homeowners should know", href: "/blog/slab-leak-warning-signs-dallas-fort-worth-homeowners" },
      { label: "How to check your water meter for a hidden leak", href: "/blog/how-to-check-your-water-meter-for-a-hidden-leak-dallas" },
      { label: "Emergency plumber in Dallas", href: "/cities/dallas" },
      { label: "Emergency plumber in Fort Worth", href: "/cities/fort-worth" }
    ]
  },

  "gas-leak-detection": {
    decisionTitle: "How to decide what happens first",
    decisionIntro:
      "A suspected gas leak has exactly one correct order: leave, call the emergency numbers, then -- only once the site is confirmed safe -- bring in a plumber to find it. Read this section first; the rest can wait.",
    decisionItems: [
      "If you smell gas, leave immediately. Get everyone out of the house -- people and pets. Do not stop to open windows, gather things, or find the source.",
      "Do not operate anything that could spark. Do not touch light switches, do not use a phone inside the house, do not light anything, do not turn appliances on or off, do not operate the garage door opener.",
      "From a safe distance, call 911 and Atmos Energy. Atmos Energy is the natural gas utility for Dallas-Fort Worth, headquartered in Dallas. Its 24-hour emergency number is 1-866-322-8667, answered around the clock. Call 911 first if anyone feels unwell, if there is a strong smell, or if you hear hissing.",
      "Do not go back inside until emergency responders or Atmos Energy have confirmed it is safe.",
      "A plumber comes after the emergency response, not before. Gas leak detection -- the work of finding the leak -- happens once the site is confirmed safe. Do not call a plumber first when you smell gas."
    ],
    providerTitle: "What a provider may need to check",
    providerItems: [
      "Confirmation that emergency responders or Atmos Energy have cleared the site.",
      "Where the smell was strongest and which appliances use gas.",
      "The gas meter reading with every appliance off -- if the meter moves with no gas being used, gas is escaping somewhere in the system.",
      "Joints, fittings, hoses and the regulator, tested with leak detection fluid -- bubbles mark the exact fitting.",
      "Whether a pressure test is needed to prove which section is losing pressure and that the repair holds before the gas is turned back on."
    ],
    safetyTitle: "When DIY should stop",
    safetyItems: [
      "Stop immediately if you smell gas -- do not search for the leak yourself.",
      "Stop if you hear hissing near a line or appliance; leave and call from a safe distance.",
      "Stop if anyone feels unwell near a gas appliance; call 911 first.",
      "Do not turn off your home's natural gas during severe weather, even if you are evacuated -- Atmos Energy's own guidance says a system that has been shut off cannot be safely restored without an inspection.",
      "Do not turn the gas back on yourself after any shut-off; restoration needs an inspection."
    ],
    preventionTitle: "Preparation that can reduce future urgency",
    preventionItems: [
      "Know that Atmos Energy's emergency number is 1-866-322-8667 and that 911 comes first if anyone feels unwell.",
      "Call 811 before you dig, every time, for any reason. It is free, and it is the law in Texas before excavation.",
      "Know which of your appliances use gas and where the meter is, so you can describe the system from a safe distance."
    ],
    extraFaqs: [
      {
        question: "What should I do if I smell gas in my house?",
        answer:
          "Leave immediately. Do not touch switches, phones, or appliances inside. From a safe distance, call 911 and Atmos Energy at 1-866-322-8667. Do not go back inside until emergency responders or Atmos Energy confirm it is safe."
      },
      {
        question: "How does a plumber find a gas leak?",
        answer:
          "With a combustible gas detector survey, a meter test, leak detection fluid on joints (bubbles mark the exact fitting), and a pressure test to prove which section is losing pressure and that the repair holds."
      },
      {
        question: "What does gas leak detection cost?",
        answer:
          "It depends on the size of the system, how many appliances are connected, and whether a pressure test is needed. Detection and repair are separate charges and should be quoted separately. Ask for the price before work starts."
      },
      {
        question: "Who do I call if a gas line is damaged by digging or a storm?",
        answer:
          "Atmos Energy, at 1-866-322-8667, immediately -- even if you do not smell gas. And call 811 before you dig, every time. It is free, and it prevents the damage in the first place."
      },
      {
        question: "What kind of gas pipe leaks most often in DFW homes?",
        answer:
          "Most gas leaks are found at a connection, not in the middle of a pipe -- appliance connectors, the meter and house line, older black iron pipe in pre-1980s homes in neighbourhoods like Lakewood, Oak Cliff, and Fairmount, and lines damaged by digging or freezing."
      }
    ],
    extraLinks: [
      { label: "DFW gas line safety guide", href: "/guides/dfw-gas-line-safety" },
      { label: "Gas leak detection: what to do first, and how a leak is found", href: "/blog/gas-leak-detection-dallas-fort-worth" },
      { label: "Gas line plumber in Dallas-Fort Worth", href: "/blog/gas-line-plumber-dallas-fort-worth" },
      { label: "Water heater flue and carbon monoxide warning signs", href: "/blog/water-heater-flue-carbon-monoxide-warning-signs-dallas" },
      { label: "Can homeowners legally do their own plumbing in Texas?", href: "/blog/can-homeowners-legally-do-their-own-plumbing-in-texas" },
      { label: "Emergency plumber in Dallas", href: "/cities/dallas" },
      { label: "Emergency plumber in Fort Worth", href: "/cities/fort-worth" }
    ]
  },

  "hydro-jetting": {
    // Ahrefs 14 Dec 2026: hydrojet plumbing 28K/KD3.
    decisionTitle: "Hydrojet plumbing: how to decide whether a line needs jetting",
    decisionIntro:
      "Jetting cleans the pipe; it does not fix a broken one. Work through these in order before anyone feeds a hose into your line.",
    decisionItems: [
      "The same drain clogging again within weeks or months of being snaked means the buildup is still on the pipe walls -- a line that needs snaking every few months is a line that needs cleaning.",
      "Several drains slow at the same time, or water backing up into the lowest fixture, points to buildup in a shared branch or the main line.",
      "Get a camera inspection before any jetting when the pipe's condition is unknown -- it shows cracks, roots, offsets, bellies, and collapsed sections, with the exact distance and depth.",
      "Ask the plumber to show you the camera footage before and after -- the after-footage proves the pipe is actually clean, not just flowing again for the moment.",
      "If someone offers to jet a main line without a camera, get a second opinion; a collapsed line, a badly bellied line, or old fragile pipe that has never been inspected should not be jetted."
    ],
    providerTitle: "What a provider may need to check",
    providerItems: [
      "How often the line has been snaked and what the snake brought back.",
      "Camera footage showing the pipe's condition, the buildup type, and the exact distance and depth of any damage.",
      "Pipe material and age -- a sound PVC main line takes a different pressure and nozzle than a fifty-year-old cast iron line in Oak Cliff.",
      "Whether a cleanout is accessible, or whether access has to be created first.",
      "Whether roots, grease or scale are the main buildup, since each changes the nozzle and the pass count."
    ],
    safetyTitle: "When DIY should stop",
    safetyItems: [
      "Stop if you are considering renting a jetter -- hydro jetting is professional equipment, not a DIY job. The water pressure involved can cut skin, and a hose fed into a damaged line can break the pipe or flood the house.",
      "Stop if the line has never had a camera inspection -- without one you cannot know whether the line is safe to jet.",
      "Stop if sewage is backing up -- keep people away from contaminated water and let the provider assess it.",
      "Stop if the pipe is known to be collapsed, badly bellied, or fragile with age; both need repair, not cleaning."
    ],
    preventionTitle: "Preparation that can reduce future urgency",
    preventionItems: [
      "Keep a note of every snaking -- date, fixture, what came back. A line snaked every few months is the signal to clean it properly instead.",
      "Keep grease out of kitchen drains; in DFW, cold pipes harden grease faster in winter and it is the most common kitchen drain cause.",
      "Know where your cleanout is. A jetting job with no accessible cleanout costs more, because access has to be created first."
    ],
    extraFaqs: [
      {
        question: "How much does hydro jetting cost?",
        answer:
          "Published national ranges put a standard residential visit at roughly $350 to $600, with a national average of about $475 (Angi, updated Oct 2026). HomeGuide puts most residential jobs at $250 to $800. Heavy roots, long main lines, commercial grease lines, and jobs with no cleanout cost more. These are national ranges, not Dallas-Fort Worth prices -- get a written quote for your line before the work starts."
      },
      {
        question: "Is hydro jetting safe for old pipes?",
        answer:
          "It depends on the pipe's condition, which is why a camera inspection comes first. Sound PVC, cast iron, and clay lines can be jetted when the pressure and nozzle are matched to the pipe. A collapsed pipe, a badly bellied line, or old fragile pipe that has never been inspected should not be jetted. The camera is what decides."
      },
      {
        question: "How is hydro jetting different from snaking?",
        answer:
          "A snake punches a hole through a clog and restores flow; a hydro jet scours the full inside wall of the pipe and removes the grease, scale, and roots that caused the clog. Snaking is faster and cheaper and right for a simple one-off clog. Jetting is the answer when the same line keeps clogging after snaking."
      },
      {
        question: "Can I rent a hydro jetter and do it myself?",
        answer:
          "No. Hydro jetting is professional equipment, not a DIY job. The water pressure involved can cut skin, a hose fed into a damaged line can break the pipe or flood the house, and without a camera inspection first you cannot know whether the line is safe to jet. This is licensed-plumber work."
      },
      {
        question: "What pressure does hydro jetting use?",
        answer:
          "Published guides put the working pressure at roughly 1,500 to 4,000 PSI, adjusted to the pipe (HomeGuide; SewerLine Lab, surveyed Aug 2026) -- a sound PVC main line takes a different approach than a fifty-year-old cast iron line in Oak Cliff."
      }
    ],
    extraLinks: [
      { label: "Emergency drain cleaning service", href: "/services/emergency-drain-cleaning" },
      { label: "Hydro jetting services: when you need it and what it costs", href: "/blog/hydro-jetting-services-dallas-fort-worth" },
      { label: "Hydro jetting vs. drain snaking in DFW", href: "/blog/hydro-jetting-vs-drain-snaking-dfw" },
      { label: "Sewer camera inspection cost in DFW: what it finds", href: "/blog/sewer-camera-inspection-cost-dallas-fort-worth-what-it-finds" },
      { label: "Drain cleaning cost guide for Dallas homeowners", href: "/blog/drain-cleaning-cost-guide-for-dallas-homeowners" },
      { label: "Sewer root intrusion in DFW", href: "/guides/dfw-sewer-root-intrusion" },
      { label: "Emergency plumber in Dallas", href: "/cities/dallas" }
    ]
  },

  "sewer-line-repair": {
    decisionTitle: "How to decide which repair method fits",
    decisionIntro:
      "A sewer line problem creeps up -- several drains misbehaving at once is the pattern that matters. The camera inspection decides the method; work through these in order before anyone digs.",
    decisionItems: [
      "Get a camera inspection before agreeing to any repair -- it shows cracks, roots, offsets, bellies, and collapsed sections, with the exact distance and depth.",
      "Ask the plumber to record the inspection and show you the footage; never agree to a full line replacement without a camera in the ground.",
      "Spot repair fixes a short damaged section by digging just that area; it is the cheapest option when the damage truly is local.",
      "Trenchless lining (CIPP) forms a new pipe inside the old one through one or two small access points; it cannot fix a collapsed or badly bellied pipe. Pipe bursting pulls a new pipe through the old one while breaking the old pipe apart -- full replacement without a trench, where the layout allows.",
      "Open-trench replacement is the most straightforward and the most disruptive; restoration of the yard, driveway, or patio should be in the quote or explicitly excluded.",
      "Get several written quotes and compare them line by line, not just the total -- camera, cleaning, access, the repair itself, reconnections, restoration, permits, and a final camera check.",
      "Sewer line repair cost is set by method, length and depth before anything else: a short spot repair through one dig is the smallest job, trenchless lining or pipe bursting prices by the foot through small access points, and a full open-trench replacement adds excavation and restoration of yard, driveway or patio. Depth matters -- a line three feet down is a different job from one eight feet down -- and so do cleanout access, reconnections, permits and whether a final camera check is included. Compare the line items, not just the total.",
      "Emergency sewer line repair is the same diagnosis at higher stakes: sewage backing up into the lowest fixture, an overflowing outdoor cleanout, or several drains failing at once means stop using water inside and call now. The camera still decides the method -- an emergency is a reason to move fast, not a reason to skip the inspection or accept a full replacement quote with no footage behind it."
    ],
    providerTitle: "What a provider may need to check",
    providerItems: [
      "The camera footage: crack, root, offset, belly or collapse, with distance and depth.",
      "The lateral's length and depth -- a typical DFW residential lateral is 40 to 60 feet from the house to the city main, and a line three feet down is a different job from a line eight feet down.",
      "Whether the pipe is a candidate for lining or bursting, or whether a belly means it has to be dug up or regraded.",
      "Whether cleanout access exists, or whether one has to be installed.",
      "Who owns the lateral: in Dallas-Fort Worth, the homeowner generally owns the sewer lateral to the city main, including the section under the sidewalk and street."
    ],
    safetyTitle: "When DIY should stop",
    safetyItems: [
      "Stop if sewage is visible or there is a sewer odor with slow drains -- keep people away from contaminated water.",
      "Stop if the outdoor cleanout is overflowing; stop using water inside and call for help.",
      "Stop if a quote asks for full payment up front, or pressures a same-day decision -- a deposit of 30 to 50 percent on a job over $500 is the usual pattern, not full payment before the work is done.",
      "Stop if the provider cannot show a verifiable Texas license, or the quote has no breakdown at all."
    ],
    preventionTitle: "Preparation that can reduce future urgency",
    preventionItems: [
      "Keep the camera footage and the written quote together -- they are the record of what was found and what was agreed.",
      "Know that a new PVC line should last fifty years or more and a lined pipe is rated for decades -- the installation matters more than the material: proper fall, bedding, and joints in DFW clay.",
      "If the line has roots, ask what keeps them out after the repair -- a repaired joint that still admits roots is a repeat job waiting to happen."
    ],
    extraFaqs: [
      {
        question: "How do I know if it is the sewer line or just a clogged drain?",
        answer:
          "One slow drain is usually a local clog. Several drains slow at once, toilets gurgling, or water backing up in the lowest fixture all point to the main line. A camera inspection settles it definitively."
      },
      {
        question: "Can a sewer line be repaired without digging up my yard?",
        answer:
          "Often, yes -- trenchless lining and pipe bursting repair or replace the pipe through one or two small access points. They cannot fix a collapsed pipe or a badly bellied one, and they are not suitable for every layout. The camera inspection determines which methods your line supports."
      },
      {
        question: "What should a sewer line repair quote include?",
        answer:
          "The camera inspection, cleaning, access, the repair itself by the foot or per repair, reconnections, restoration, permits, and a final camera check. Compare quotes line by line, check the plumber's license, and never pay in full up front."
      },
      {
        question: "How long does sewer line repair take?",
        answer:
          "A spot repair is usually a day. A trenchless lining or pipe bursting job is typically one to two days. An open-trench replacement on a long or deep line can take several days, plus restoration time for the yard, driveway, or patio."
      },
      {
        question: "Should I repair or replace my sewer line, and what drives the replacement cost?",
        answer:
          "Repair when the damage is local -- one cracked or root-invaded section in an otherwise sound pipe is a spot repair or a lining job. Replace when the camera shows collapse, a badly bellied section that holds water, repeated failures along the line, or old material at the end of its life. Sewer line replacement cost then depends on length (a typical DFW lateral runs 40 to 60 feet), depth, whether trenchless bursting is possible or a trench has to be opened, and how much surface -- yard, driveway, patio -- has to be restored afterwards. Get the camera footage and a line-by-line quote either way."
      },
      {
        question: "Who owns the sewer line -- me or the city?",
        answer:
          "In Dallas-Fort Worth, the homeowner generally owns the sewer lateral to the city main, including the section under the sidewalk and street -- so a failed lateral is the homeowner's repair. If you are in Fort Worth, our post on who is responsible for the sewer line there explains the split in detail."
      }
    ],
    extraLinks: [
      { label: "Main sewer line clog service", href: "/services/main-sewer-line-clog" },
      { label: "Sewer line repair: signs, methods and how to choose", href: "/blog/sewer-line-repair-dallas-fort-worth" },
      { label: "Sewer line repair quote: how to read and compare it", href: "/blog/sewer-line-repair-quote-dallas-fort-worth" },
      { label: "sewer line repair cost", href: "/tools/sewer-line-repair-cost-calculator" },
      { label: "Sewer line clog cost guide", href: "/cost-guides/sewer-line-clog-cost-guide" },
      { label: "Sewer root intrusion in DFW", href: "/guides/dfw-sewer-root-intrusion" },
      { label: "Who is responsible for a sewer line in Fort Worth", href: "/blog/who-is-responsible-for-sewer-line-fort-worth" },
      // Batch #4 (2026-12-07, B-PH-4): trenchless cost guide replaces the
      // generic "Emergency plumber in Dallas" link — InternalLinks caps at 8
      // and this entry already had 8, so the auto relatedCostGuide link was
      // cut. The Dallas hub is still linked from the service page's "by city"
      // section. Reversible: swap this line back to restore the Dallas link.
      { label: "Trenchless sewer line repair cost in Dallas-Fort Worth", href: "/cost-guides/sewer-line-repair-trenchless-cost" }
    ]
  },

"tankless-water-heater-repair": {
  decisionTitle: "How to decide what a tankless repair needs",
  decisionIntro:
    "A tankless unit fails differently from a tank heater, and in Dallas-Fort Worth it fails for a specific reason more than any other: the water. Work through these in order before anyone quotes a replacement.",
  decisionItems: [
    "Start with the error code. Write it down exactly as it appears on the display -- Rinnai '11' means no ignition, Navien 'E003' points to the flame rod, Rheem 'LC' means scale -- and tell the plumber when you call. The code narrows the fault before anyone drives out, and it is the difference between a part carried on the van and a second visit.",
    "Ask how old the unit is and when it was last descaled. In Dallas-Fort Worth, a tankless unit that has never been flushed and is more than two years old is very often simply scaled up: the heat exchanger is coated in mineral scale from hard water, and a descaling flush is the repair. If nobody in the house remembers a flush, start there.",
    "Work out whether the problem is the unit or the demand on it. One shower going cold when the dishwasher starts, or lukewarm water only when two taps run together, usually means the unit is undersized for the household -- or that scale has narrowed the heat exchanger so it cannot keep up. A unit that is fine with one tap open and fails with two is telling you something different from a unit that never heats at all.",
    "Use the 50 percent rule before agreeing to a big repair. If the repair costs more than half of a new installed unit, replace it -- especially if the unit is fifteen years or older or this is the second major repair in two years. A heat exchanger repair is the one that most often tips the balance.",
    "Separate a leak at a connection from a leak in the heat exchanger. Water dripping from a valve, fitting or condensate line is usually repairable. Water leaking from the heat exchanger itself is serious, and on an older unit it usually ends the repair conversation. Know which one you have before you agree to anything.",
    "Tankless water heater cost -- repair or new unit -- is driven by fuel type, capacity and installation work, not just the box. A gas tankless unit needs the right gas line size and venting; an electric tankless unit needs panel capacity and heavy-gauge wiring, which is why whole-home electric models often cost more to install than the unit price suggests; a propane tankless unit suits homes off the gas main but adds a tank and regulator to the picture. Flow rate for simultaneous showers, relocating the unit, condensate drainage and permits all move the installed price, so compare written quotes that itemise unit, venting or wiring, and labour separately.",
    "Electric vs gas vs propane, plainly: gas tankless heats the most water at once and is the usual DFW whole-home choice where a gas line exists; electric tankless is simpler and vent-free but limited by panel capacity, so it fits smaller homes and point-of-use jobs better; propane tankless matches gas performance where there is no gas main, with fuel delivery as the trade-off. In DFW hard water all three scale the same way -- the descaling schedule matters as much as the fuel."
  ],
  providerTitle: "What a provider may need to check",
  providerItems: [
    "The make and model from the label on the unit, and the error code on the display.",
    "Whether the unit is gas or electric, and whether the gas valve is on or the breaker is tripped.",
    "When the unit was installed and when it was last flushed or descaled -- and whether the house has a water softener.",
    "Whether the problem hits every tap or just one, and whether it gets worse when a second fixture runs.",
    "Where the unit sits -- garage wall, attic, outside -- and whether the venting and condensate drain are visible and clear."
  ],
  safetyTitle: "When DIY should stop",
  safetyItems: [
    "Stop if you smell gas. Leave the house, then call 911 and Atmos Energy at 1-866-322-8667 from outside. Do not keep trying to ignite a unit that smells of gas.",
    "Stop if water is leaking onto electrical parts, the panel, or an outlet -- turn off power to the area only if you can do it safely from dry ground.",
    "Do not open the gas valve compartment or adjust gas pressure yourself. Gas-side work belongs to a licensed professional.",
    "Stop if the unit is making a new loud noise, the vent pipe is loose or disconnected, or exhaust smells are coming back into the house -- venting faults can bring combustion gases indoors.",
    "Do not keep resetting a unit that locks out again and again. A repeated lockout is the unit protecting itself, and clearing the code without fixing the cause just repeats the failure."
  ],
  preventionTitle: "Preparation that can reduce future urgency",
  preventionItems: [
    "Descale once a year. DFW water is very hard -- 10 to 17 grains per gallon -- and scale is the most common cause of tankless failure here. Annual descaling is what gets a tankless unit to twenty years; a neglected one in hard water can fail in ten.",
    "Know where the shutoffs are before a freeze: the cold-water inlet valve, the gas valve, and the breaker. The average first freeze in Dallas-Fort Worth comes around November 22, and a tankless unit's built-in freeze protection only works while it has power.",
    "Keep the inlet filter clean and the area around an outdoor unit clear of leaves and debris, so airflow and venting stay unobstructed.",
    "If the house has no water softener, ask the provider whether one makes sense for the unit -- softened water slows scale buildup, and scale is the whole DFW story with tankless heaters."
  ],
  extraFaqs: [
    {
      question: "How much does tankless water heater repair cost in Dallas-Fort Worth?",
      answer:
        "Published national ranges put most tankless repairs at $150 to $600, averaging around $325: a descaling flush at $150 to $300 and a flow sensor replacement at $200 to $400. A heat exchanger repair runs $600 to $1,200, and a full replacement $1,800 to $4,500 or more. Those are national ranges from published guides, not DFW quotes -- confirm the price with the matched provider before work starts, and ask whether diagnosis is included."
    },
    {
      question: "Why does my tankless water heater go cold in the middle of a shower?",
      answer:
        "Usually the flow sensor is slow to respond, the unit is undersized for the demand, or scale has narrowed the heat exchanger. If it happens when a second fixture opens -- a tap, the dishwasher, the washing machine -- the unit may be undersized for the household. Sizing a tankless unit comes down to two numbers: how much hot water it can deliver at once, and how much it can heat that water by."
    },
    {
      question: "How often should a tankless water heater be descaled in DFW?",
      answer:
        "Once a year. DFW water is very hard at 10 to 17 grains per gallon, and scale is the most common cause of tankless failure here. Annual descaling is what gets a tankless unit to twenty years."
    },
    {
      question: "Can a tankless water heater freeze in Texas?",
      answer:
        "Yes -- and it has, most famously in February 2021. The heat exchanger holds very little water in thin walls, and when the power goes out the built-in freeze protection stops working, so the exchanger can crack. Keep power to the unit during a freeze if you can, know where the shutoff is, and if a long outage is coming, ask about draining the unit: the safe procedure is to shut off the cold water and gas, disconnect power, and open the hot and cold drain valves."
    },
    {
      question: "Tankless vs tank water heater: which is better for a DFW home?",
      answer:
        "A tank heater stores 40 to 50 gallons hot and ready, costs less to install, and runs out during back-to-back showers; it typically lasts 8 to 12 years, less in hard water without flushing. A tankless unit heats only on demand, never runs out while flow stays within its capacity, frees up floor space, and can last around twenty years with annual descaling -- but it costs more up front, needs the right gas line or panel capacity, and struggles when several fixtures demand hot water at once if it is undersized. For a busy household with a gas line, tankless usually wins on comfort and lifespan; for a small household or a tight budget, a tank is still the sensible buy."
    },
    {
      question: "What are the pros and cons of a tankless water heater?",
      answer:
        "Pros: endless hot water within capacity, no standby heat loss, a compact wall-mounted unit, and a longer service life when descaled yearly. Cons: higher installed cost, flow limits when showers, laundry and dishwasher run together, a short cold-water gap when a tap first opens, and real sensitivity to DFW hard water -- skip descaling and scale narrows the heat exchanger until the unit locks out. None of the cons are deal-breakers, but they should be priced into the decision before installation, not discovered after."
    },
    {
      question: "Should I repair or replace my tankless water heater?",
      answer:
        "Repair it if the heat exchanger is intact and the fix is a part under $600 -- a sensor, an igniter, a flush. Replace it if the repair costs more than half of a new installed unit, if the unit is fifteen years or older, or if this is the second major repair in two years. The water-heater repair-or-replace calculator gives a starting estimate for the full job."
    }
  ],
  extraLinks: [
    { label: "tankless water heater installation cost", href: "/cost-guides/tankless-water-heater-installation-cost" },
    { label: "Tankless water heater repair in DFW: what breaks, what it costs, and when to replace", href: "/blog/tankless-water-heater-repair-dallas-fort-worth" },
    { label: "Emergency water heater repair in DFW", href: "/services/water-heater-emergency" },
    { label: "Tankless water heater flush & descale in DFW hard water", href: "/blog/tankless-water-heater-flush-descale-dallas-hard-water" },
    { label: "Tankless water heater in a DFW freeze: what to do when the power goes out", href: "/blog/tankless-water-heater-freeze-power-outage-dfw" },
    { label: "Water heater repair or replace calculator", href: "/tools/water-heater-repair-or-replace-calculator" },
    { label: "Emergency water heater in Dallas, TX", href: "/cities/dallas/water-heater-emergency" },
    { label: "Emergency water heater in Fort Worth, TX", href: "/cities/fort-worth/water-heater-emergency" },
    { label: "Emergency water heater in Plano, TX", href: "/cities/plano/water-heater-emergency" }
  ]
},

  "toilet-leak-repair": {
    // Batch #4 (2026-12-07, B-PH-3): decisionTitle now carries "plumber
    // toilet repair" (4,400/mo, KD 6%); intro adds "plumber for leaking
    // toilet" (1,300/mo, KD 12%). The section itself (decision/provider/
    // safety/prevention + FAQs + blog links) already existed here — the
    // scope's new-section entry was a duplicate (overridden by the
    // ...serviceEnhancementsBatchCML spread) and was removed.
    decisionTitle: "Plumber toilet repair: how to decide what a toilet leak needs",
    decisionIntro:
      "A toilet leak is a where-is-the-water-going question, not an is-it-broken question. Work through these in order before anyone arrives -- the location of the water is the diagnosis, and it decides whether this is a ten-minute part swap or a floor repair. A plumber for a leaking toilet starts from the same place: where the water is showing first.",
    decisionItems: [
      "Start with the dry test from our toilet-leak guide: dry everything around the toilet, flush once, and watch where water appears first. Water at the base after a flush points to the wax ring or flange. Water down the back points to the tank-to-bowl gasket. A drip at the wall valve means the supply line or shut-off valve. Water inside the bowl with no flush means a silent tank-to-bowl leak.",
      "If the toilet refills on its own, do the dye test before you call: a few drops of food colouring in the tank, no flush for 10 to 15 minutes. Colour in the bowl means water is leaking past the flapper -- the most common silent leak in DFW, where very hard water and chlorine wear the rubber down.",
      "A toilet that rocks when you push it gently has already broken its wax-ring seal. The wax ring is a one-time-use seal -- once compressed it does not spring back -- so every flush after that pushes water and waste into the subfloor. Stop using that toilet.",
      "A stain on the ceiling below a bathroom, or a floor that feels soft or spongy near the base, means water is already through the floor. That is the line between a repair visit and an urgent one: call now, take a photo before you clean up, and do not keep flushing.",
      "A cracked tank or bowl is not a repair. Porcelain under pressure can fail suddenly, so stop using the toilet and plan on replacing it. Do not patch it, and do not caulk around it."
    ],
    providerTitle: "What a provider may need to check",
    providerItems: [
      "Where the water appears, and whether it shows after a flush, after sitting unused, or all the time.",
      "Whether the toilet refills on its own, and the result of the dye test if you ran one.",
      "Whether the toilet rocks, and whether the floor around the base feels soft or the tiles have loosened.",
      "The age of the toilet and whether it is the original fixture -- many DFW homes built in the 1970s, 80s and 90s still run their original toilets, and the older ones use 3.5 to 7 gallons per flush, so a leak on one of those wastes far more water than on a modern 1.28-gallon model.",
      "Whether the flange under the toilet is corroded. Expansive clay soil under much of the Metroplex shifts the slab a little with every wet-dry cycle, and that movement rocks toilets and works flanges loose over the years.",
      "Whether the supply line is the original braided line. It sits under constant pressure, and a line that has been weeping at the connection for weeks can split without warning and flood a bathroom floor in minutes."
    ],
    safetyTitle: "When DIY should stop",
    safetyItems: [
      "Stop if water is coming from the base or through the ceiling below -- every flush pushes more water into the floor, and the damage grows while you troubleshoot.",
      "Stop if the toilet rocks or the floor feels soft. The subfloor may already be weakened, and standing on it or wrenching the toilet can make it worse.",
      "Stop if you find a crack in the tank or the bowl. Do not try to seal it, and do not keep using the toilet.",
      "Stop if the shut-off valve will not turn or starts leaking when you touch it. Shut off the main supply instead and leave the valve alone -- a seized valve in a 30-year-old bathroom breaks easily.",
      "Stop if there is a sewage smell with the leak. That points past the toilet to the drain or the wax-ring seal failing the wrong way, and the water is not clean."
    ],
    preventionTitle: "Preparation that can reduce future urgency",
    preventionItems: [
      "Once a year, do the dye test on every toilet in the house. A silent flapper leak has no drip and no sound -- the water bill is usually the first sign, and by then it has been running for weeks.",
      "Look at the water bill the way you look at the meter: a bill that climbs for no reason in a house where nothing changed is the earliest leak signal there is. A running toilet can waste about 200 gallons a day, according to EPA WaterSense -- enough to show up fast on a Dallas or Fort Worth water bill.",
      "Know where the toilet shut-off valve is before you need it, and turn it once in a while so it does not seize. If it is stiff or corroded, have it replaced on a calm day, not during a leak.",
      "If a toilet rocks even slightly, do not shim it and forget it. A rocking toilet breaks its wax-ring seal a little more with every use -- get it reset before the floor underneath is damaged.",
      "When a toilet is replaced, keep the old one's age and flush volume in mind: a pre-1994 toilet uses 3.5 to 7 gallons per flush, and a WaterSense model uses 1.28 gallons or less, so the replacement pays for itself in water saved even before the next leak."
    ],
    extraFaqs: [
      {
        question: "How much water can a leaking toilet waste?",
        answer:
          "A running toilet can waste about 200 gallons of water a day, according to EPA WaterSense -- and a silent flapper leak runs day and night with no drip and no sound, so the water bill is usually the first sign. Toilets are also the largest single indoor water user in the average American home, at around 27 percent of indoor use, so a leak here moves the bill faster than a leak almost anywhere else. That is why a toilet that refills on its own is worth a call even when nothing looks wet."
      },
      {
        question: "Can I still use a toilet that leaks at the base?",
        answer:
          "No. Water at the base after a flush means the wax-ring seal between the toilet and the floor has failed, and every flush pushes more water -- and waste -- under the floor where you cannot see it. Stop using that toilet, shut off its supply valve, and call a plumber. Our wax-ring guide explains the signs in detail, but the short version is: water returning after a flush, a rocking toilet, or a sewage smell means the seal is gone."
      },
      {
        question: "How do I know if the leak is the flapper or something worse?",
        answer:
          "Run the dye test: food colouring in the tank, no flush for 10 to 15 minutes. Colour in the bowl means the flapper is leaking tank water into the bowl -- the most common cause, and a straightforward repair. If the dye test is clear but water still appears, the leak is somewhere else: the supply line, the shut-off valve, the tank-to-bowl gasket, the wax ring, or a crack. Our toilet-leak guide walks through all five locations so you can tell the plumber exactly where the water shows."
      },
      {
        question: "Is a toilet leak an emergency, or can it wait until morning?",
        answer:
          "It depends on where the water is going. Water from the base, a soft floor, water through the ceiling below, or a supply line that is actively spraying cannot wait -- shut off the toilet valve (or the main supply if the valve will not turn) and call now. A silent flapper leak or a slow drip at the valve can usually wait until morning, but do not leave it for the week: a running toilet wastes about 200 gallons a day, and a weeping supply line can split without warning."
      },
      {
        question: "Will the plumber need to replace the whole toilet?",
        answer:
          "Usually not. Most toilet leaks are a single failed part -- a flapper, a fill valve, a supply line, a tank-to-bowl gasket, or a wax ring -- and the repair is that part plus a reset of the toilet. Replacement is the answer when the tank or bowl is cracked, when the porcelain is damaged, or when the toilet is an original 1970s-90s fixture using 3.5 to 7 gallons per flush and the owner would rather put the repair money toward a modern 1.28-gallon model. The provider should name the failed part before quoting anything."
      },
      {
        question: "What should I do before the plumber arrives?",
        answer:
          "Shut off the toilet supply valve by turning it clockwise, flush once to empty the tank and bowl, and soak up any standing water. Take a photo of where the water appears before you clean up -- it helps the provider and it helps your records if there is floor damage. Clear a path to the toilet and to the main water shut-off, and note the toilet's age and whether it is the original fixture. If the valve will not turn, shut off the main supply instead and say so when you call."
      }
    ],
    extraLinks: [
      { label: "Plumber for Toilet Leak in Dallas-Fort Worth: Where It Is Leaking, What It Means, and When It Cannot Wait", href: "/blog/plumber-for-toilet-leak-dallas-fort-worth" },
      { label: "Toilet Leaking at Base: Wax Ring Failure Signs", href: "/blog/toilet-leaking-at-base-wax-ring-failure-signs-dallas" },
      { label: "Toilet Running Constantly and Won't Stop Running", href: "/blog/toilet-running-constantly-dallas-wont-stop-running" },
      { label: "Toilet Overflow Emergency in Dallas-Fort Worth", href: "/services/toilet-overflow-emergency" },
      { label: "Emergency Plumber in Dallas, TX", href: "/cities/dallas" },
      { label: "Emergency Plumber in Fort Worth, TX", href: "/cities/fort-worth" },
      { label: "Emergency Plumber in Arlington, TX", href: "/cities/arlington" }
    ]
  }
};
