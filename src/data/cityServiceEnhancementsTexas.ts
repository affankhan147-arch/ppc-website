import type { PageEnhancement } from "./pageEnhancements";

export const texasCityServiceEnhancements: Record<string, PageEnhancement> = {
  // Keyword overhaul 05 (2026-11-15): this entry is live on /cities/houston/emergency-drain-cleaning ("emergency drain
  // cleaning houston" 34 impressions @ 17.4). The old copy promised flat-rate estimates and same-day results the site
  // cannot stand behind; rewritten without promises. The 311 fact is the one already sourced in the houston/24-hour entry.
  // Keyword overhaul 05 (2026-11-15): live on /cities/austin/24-hour-emergency-plumber, the site's most-shown page
  // (9,948 impressions in 3 months; "emergency plumber austin" 284 @ 27.8, "24 hour plumber austin" 63 @ 24). The old copy
  // promised arrival in 30-60 minutes, flat-rate estimates and free consultations; removed. Austin facts sourced from
  // austintexas.gov/water/water-leaks and /water/high-water-bill-options (City Code 15-9-141), and the NWS Austin/San
  // Antonio "February 2021 Historical Winter Storm Event" summary.
  // Keyword overhaul 05 (2026-11-15): live on /cities/austin/emergency-drain-cleaning ("emergency drain cleaning company
  // austin tx" 30 @ 34.1). Old promises (flat-rate estimates, "our team") removed. 311 hours from austintexas.gov/water/water-leaks.
  "austin/emergency-drain-cleaning": {
    decisionTitle: "Emergency drain cleaning in Austin: when to call",
    decisionIntro: "A clog in one sink can usually wait for a daytime visit. Several drains backing up at once, or sewage in a tub, shower or floor drain, means the main line is blocked and needs a plumber the same day. Austin 311 takes non-emergency sewer questions from 7 a.m. to 9 p.m.; a backup inside your house is a job for a plumber.",
    decisionItems: [
      "Slow or clogged drains in more than one room at the same time.",
      "Water rising in a tub or shower when a toilet is flushed.",
      "Gurgling toilets or sinks when another fixture drains.",
      "A sewage smell from floor drains, or an outdoor cleanout that is overflowing."
    ],
    providerTitle: "What an Austin drain plumber may do",
    providerItems: [
      "Clear the main line through an outdoor cleanout when there is one, usually the easiest way in.",
      "Use a cable snake for most clogs, and hydro jetting for grease or roots.",
      "Run a camera when a drain keeps clogging, to see whether the pipe is cracked or just blocked.",
      "Give a price for clearing the line before starting, and a separate price for any repair the camera shows."
    ],
    safetyTitle: "Before the plumber arrives",
    safetyItems: [
      "Stop using water: no flushing, laundry or dishwasher until the line is cleared.",
      "Don't use chemical drain cleaners in standing water.",
      "Keep people and pets away from sewage.",
      "If water is pooling near outlets, switch that area off at the breaker if you can do it safely."
    ],
    preventionTitle: "Fewer drain emergencies in Austin",
    preventionItems: [
      "Use drain screens, and keep grease, wipes and coffee grounds out of drains.",
      "If the same drain clogs every few months, ask for a camera inspection rather than another snaking.",
      "Hard water leaves mineral scale in pipes and fixtures; a water softener can slow it down."
    ],
    extraFaqs: [
      { question: "How much does emergency drain cleaning cost in Austin?", answer: "A single-fixture clog costs less than clearing the main line, and hydro jetting costs more than snaking. Nights and weekends add an after-hours charge. Ask what is included, and whether a camera inspection is extra, before work starts." },
      { question: "Can a plumber clear a main sewer line clog in Austin at night?", answer: "Yes. Main line backups are a common after-hours call. Stop using water until it is cleared, and tell the plumber where your outdoor cleanout is if you know." }
    ],
    extraLinks: [
      { label: "24 hour plumber in Austin", href: "/cities/austin/24-hour-emergency-plumber" },
      { label: "Drain cleaning cost factors", href: "/cost-guides/drain-cleaning-cost-dfw" }
    ]
  },
  // Keyword overhaul 05 (2026-11-15): live on /cities/san-antonio/emergency-drain-cleaning. Old promises removed. SAWS facts
  // are the ones already sourced in the san-antonio/24-hour entry in pageEnhancements.ts (PH-036).
  "san-antonio/emergency-drain-cleaning": {
    decisionTitle: "Emergency drain cleaning in San Antonio: when to call",
    decisionIntro: "One slow drain can wait. Several drains backing up at once, or sewage in a tub, shower or floor drain, means the main line is blocked and is a same-day call. San Antonio Water System (SAWS) takes water and sewer emergency calls 24 hours a day, but says it cannot repair plumbing on private property, so a backup inside your home needs a plumber.",
    decisionItems: [
      "Slow or clogged drains in more than one room at the same time.",
      "Water rising in a tub or shower when a toilet is flushed.",
      "Gurgling toilets or sinks when another fixture drains.",
      "Sewage overflowing in the street or from a city manhole is a call to SAWS, not to a plumber."
    ],
    providerTitle: "What a San Antonio drain plumber may do",
    providerItems: [
      "Clear the main line through an outdoor cleanout when there is one, usually the easiest way in.",
      "Use a cable snake for most clogs, and hydro jetting for grease or roots.",
      "Run a camera when a drain keeps clogging, to see whether older pipe is cracked or just blocked.",
      "Give a price for clearing the line before starting, and a separate price for any repair the camera shows."
    ],
    safetyTitle: "Before the plumber arrives",
    safetyItems: [
      "Stop using water: no flushing, laundry or dishwasher until the line is cleared.",
      "Don't use chemical drain cleaners in standing water.",
      "Keep people and pets away from sewage.",
      "If water is pooling near outlets, switch that area off at the breaker if you can do it safely."
    ],
    preventionTitle: "Fewer drain emergencies in San Antonio",
    preventionItems: [
      "Use drain screens, and keep grease, wipes and coffee grounds out of drains.",
      "If the same drain clogs every few months, ask for a camera inspection rather than another snaking.",
      "Ask a plumber whether a backwater valve suits your sewer line if backups follow heavy rain."
    ],
    extraFaqs: [
      { question: "How much does emergency drain cleaning cost in San Antonio?", answer: "A single-fixture clog costs less than clearing the main line, and hydro jetting costs more than snaking. Nights and weekends add an after-hours charge. Ask what is included, and whether a camera inspection is extra, before work starts." },
      { question: "Will SAWS clear a clogged drain at my house?", answer: "No. SAWS takes water and sewer emergency calls 24 hours a day but says it cannot repair plumbing on private property. A clog in your home's drains or sewer line needs a plumber." }
    ],
    extraLinks: [
      { label: "24 hour plumber in San Antonio", href: "/cities/san-antonio/24-hour-emergency-plumber" },
      { label: "Drain cleaning cost factors", href: "/cost-guides/drain-cleaning-cost-dfw" }
    ]
  }
};