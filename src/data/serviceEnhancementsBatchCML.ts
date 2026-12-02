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
      "Get the price of detection alone, separately from any repair, and get the repair price in writing with flooring restoration stated -- detection and repair are separate charges."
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
      { label: "Slab-leak repair cost calculator", href: "/tools/slab-leak-repair-cost-calculator" },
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
    decisionTitle: "How to decide whether a line needs jetting",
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
      "Get several written quotes and compare them line by line, not just the total -- camera, cleaning, access, the repair itself, reconnections, restoration, permits, and a final camera check."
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
        question: "Who owns the sewer line -- me or the city?",
        answer:
          "In Dallas-Fort Worth, the homeowner generally owns the sewer lateral to the city main, including the section under the sidewalk and street -- so a failed lateral is the homeowner's repair. If you are in Fort Worth, our post on who is responsible for the sewer line there explains the split in detail."
      }
    ],
    extraLinks: [
      { label: "Main sewer line clog service", href: "/services/main-sewer-line-clog" },
      { label: "Sewer line repair: signs, methods and how to choose", href: "/blog/sewer-line-repair-dallas-fort-worth" },
      { label: "Sewer line repair quote: how to read and compare it", href: "/blog/sewer-line-repair-quote-dallas-fort-worth" },
      { label: "Sewer line repair cost calculator", href: "/tools/sewer-line-repair-cost-calculator" },
      { label: "Sewer line clog cost guide", href: "/cost-guides/sewer-line-clog-cost-guide" },
      { label: "Sewer root intrusion in DFW", href: "/guides/dfw-sewer-root-intrusion" },
      { label: "Who is responsible for a sewer line in Fort Worth", href: "/blog/who-is-responsible-for-sewer-line-fort-worth" },
      { label: "Emergency plumber in Dallas", href: "/cities/dallas" }
    ]
  }
};
