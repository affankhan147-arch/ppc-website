import type { PageEnhancement } from "./pageEnhancements";

// Duncanville content-gap fix (Batch 32). Duncanville has 2 of 10 services
// covered in cityServiceEnhancementsDFWAdditional5.ts
// (24-hour-emergency-plumber, emergency-drain-cleaning) - confirmed via
// findstr across all src/data/*.ts that this is the only source. Facts
// below extend that content to the other 8 previously-thin services, with
// no new statistics invented. Facts reused:
// - Duncanville's housing stock is predominantly 1970s-80s construction
// - Original copper or galvanized supply lines are now 40-50 years old,
//   a common age range for pinhole leaks and corrosion to begin appearing
// - Expansive clay soil
// - Water hardness averages around 12-15 grains per gallon
// - A full or partial re-pipe may be worth considering given the age of
//   existing lines
// - Older, tree-heavy neighborhoods have original cast iron sewer lines
//   prone to root intrusion
// Differentiated from DeSoto's broader 1970s-1999/general-pinhole framing
// by anchoring Duncanville specifically on its 1970s-80s era, the
// "40-50 years old" age framing, its 12-15 GPG water hardness figure, and
// re-pipe consideration.

export const duncanvilleExpansionCityServiceEnhancements: Record<string, PageEnhancement> = {
  "duncanville/burst-pipe-emergency": {
    decisionTitle: "Burst Pipe Emergencies in Duncanville",
    decisionIntro:
      "Duncanville's predominantly 1970s-80s homes have original copper or galvanized supply lines now 40-50 years old, a common age range for pinhole leaks and full corrosion-driven bursts, often preceded by discolored water and compounded by the area's expansive clay soil.",
    decisionItems: [
      "Mention your home's approximate construction era, since original lines are now 40-50 years old",
      "Discolored water in the weeks before a leak is a common corrosion warning sign",
      "Ask whether a full or partial re-pipe may be worth considering given the age of existing lines",
      "Describe whether the failure was a slow drip or a sudden failure",
    ],
    providerTitle: "What a Duncanville Plumber Checks First",
    providerItems: [
      "Pinhole leak risk on 40-50-year-old original copper or galvanized lines",
      "Prior discoloration or pressure complaints as corrosion indicators",
      "Clay-soil-related pipe stress contributing to the failure",
      "Water shutoff and immediate damage mitigation",
    ],
    safetyTitle: "Burst Pipe Safety",
    safetyItems: [
      "Shut off the main water supply immediately",
      "Turn off electricity to any affected areas near standing water",
      "Document damage with photos before cleanup for insurance claims",
    ],
  },
  "duncanville/same-day-plumber-connection": {
    decisionTitle: "Same-Day Plumber Connection for Duncanville Homeowners",
    decisionIntro:
      "Because Duncanville's housing stock is predominantly 1970s-80s construction with original supply lines now 40-50 years old, a same-day plumber visit often starts by identifying your home's construction era and whether pinhole leak risk is a factor. Most Duncanville homes were built in the 1970s and 80s, so original supply lines are now 40 to 50 years old, and the area's hard water -- 12 to 15 grains per gallon -- leaves mineral scale inside those lines, narrowing them until a slow drip or a sudden failure forces the call.",
    decisionItems: [
      "Mention your home's approximate construction era when requesting service",
      "Note whether you've noticed discoloration or pressure changes",
      "Describe whether the issue is a slow drip or sudden failure",
      "Same-day scheduling helps limit water damage while these details are sorted out",
    ],
    providerTitle: "What a Duncanville Plumber Confirms Before Arrival",
    providerItems: [
      "Home construction era and likely original plumbing materials",
      "Pinhole leak risk on 40-50-year-old supply lines",
      "Whether the issue is a slow drip or sudden failure",
      "Severity level to prioritize same-day dispatch appropriately",
      "Discoloration or pressure changes you have noticed, which point to scale or corrosion in aging lines",
      "Water heater age and type, since hard water shortens heater life",
    ],
    safetyTitle: "While You Wait",
    safetyItems: [
      "Shut off water to the affected fixture if safe to do so",
      "Keep documentation and photos ready for any insurance claim",
      "Avoid using the affected fixture until the plumber arrives",
      "If water is spreading, shut off the main valve or the nearest fixture valve -- do not wait for the plumber to do it",
      "Move electronics and valuables out of the water's path only when it is safe to walk through the area",
    ],
    preventionTitle: "Prevention Notes",
    preventionItems: [
      "Find your main shutoff valve now, while nothing is leaking, and test it once a year so it turns when you need it",
      "Flush sediment from a tank water heater regularly -- Duncanville's hard water builds scale faster than soft water",
      "Watch for pinhole leaks on 40- to 50-year-old supply lines: a small damp spot is the early warning",
      "Keep prior repair paperwork together so a same-day visit does not stall on missing history",
    ],
    extraFaqs: [
      {
        question: "Can I get a plumber the same day in Duncanville?",
        answer:
          "Yes -- calls from Duncanville are routed to available providers the same day, including for leaks, backups, and water heater failures. Have your address, the fixture involved, and whether you have shut the water off ready when you call. Mention your home's approximate construction era: most Duncanville homes are 1970s-80s builds with original lines now 40 to 50 years old.",
      },
    ],
    extraLinks: [
      { label: "24-hour emergency plumber in Duncanville", href: "/cities/duncanville/24-hour-emergency-plumber" },
      { label: "Water heater emergency in Duncanville", href: "/cities/duncanville/water-heater-emergency" },
      { label: "Emergency plumber cost in DFW: what changes the price", href: "/guides/dfw-emergency-plumbing-costs" },
    ],
  },
};

// Duncanville city-overview enhancement (cityPageEnhancements entry, Batch #3).
// Wiring: add as the "duncanville" entry of cityPageEnhancements in
// src/data/pageEnhancements.ts. Facts reused from this file's combo
// enhancements and the Duncanville citySearchAnswers entry -- no new statistics.
export const duncanvilleCityPageEnhancement: PageEnhancement = {
  decisionTitle: "Duncanville emergency plumbing: patch the leak or repipe?",
  decisionIntro:
    "Duncanville's housing stock is predominantly 1970s-80s construction on expansive clay, with many original copper or galvanized supply lines and cast iron sewer lines under mature trees. Those supply lines are now 40 to 50 years old, the age when pinhole leaks and corrosion begin appearing, and water hardness averages around 12 to 15 grains per gallon, which adds scale to the picture. One pinhole leak is usually a patch -- but two or three in a year, or brown water from galvanized pipe, is the point to ask the plumber to price a partial or whole-house repipe alongside the repair.",
  decisionItems: [
    "Mention the home's decade -- 1970s copper and 1980s galvanized fail differently",
    "One pinhole leak is a patch; two or three in a year means price a repipe alongside the repair",
    "Brown water from galvanized pipe means the line is corroding from the inside",
    "Tree-heavy neighborhoods have original cast iron sewer lines prone to root intrusion",
    "Clay soil movement can shift lines -- say whether the problem followed heavy rain or a dry spell",
  ],
  providerTitle: "What a Duncanville plumber checks first",
  providerItems: [
    "Pinhole-leak risk on 40-50-year-old copper or galvanized supply lines",
    "Whether brown water signals galvanized corrosion rather than a fitting failure",
    "Root intrusion in cast iron sewer lines under mature trees",
    "How many leaks the home has had in the past year -- the repipe threshold",
    "Scale buildup from 12-15 grains-per-gallon hard water in heaters and fixtures",
  ],
  safetyTitle: "When it can't wait until morning in Duncanville",
  safetyItems: [
    "Water you cannot shut off, or water reaching outlets or the electrical panel",
    "A ceiling sagging or dripping after a leak starts",
    "Sewage coming up into a tub, shower, or floor drain",
    "A burst pipe after a hard freeze -- check attic, garage, and exterior-wall pipes first",
  ],
  preventionTitle: "Duncanville-specific prevention notes",
  preventionItems: [
    "If the home is 1970s-80s and still on original supply lines, budget for the repipe conversation -- the lines are at the age where failures cluster",
    "Watch for brown water and falling pressure: both mean galvanized pipe is corroding from the inside",
    "In tree-heavy neighborhoods, a camera inspection every couple of years catches root intrusion before it becomes a backup",
    "Flush sediment from a tank water heater regularly -- 12-15 grains per gallon builds scale that shortens heater life",
  ],
  extraFaqs: [
    {
      question: "My Duncanville home has had two leaks this year. Patch again or repipe?",
      answer:
        "Price both. Duncanville's 1970s-80s copper and galvanized lines are 40 to 50 years old, and once pinhole leaks start clustering -- two or three in a year -- each patch fixes one spot while the rest of the pipe keeps aging. Ask the plumber to price a partial or whole-house repipe alongside the repair so you can compare one more patch against solving the pattern.",
    },
    {
      question: "Why is my Duncanville water pressure dropping?",
      answer:
        "In a 1970s-80s home it is usually the pipe itself: galvanized steel rusts from the inside, narrowing the line, and hard water at 12 to 15 grains per gallon adds scale on top. If pressure drops at every fixture, the supply lines are the likely cause -- not the city main. Mention the home's decade and pipe material when you call.",
    },
    {
      question: "My Duncanville drains back up every few months. Is snaking enough?",
      answer:
        "Probably not. Older, tree-heavy Duncanville neighborhoods have original cast iron sewer lines prone to root intrusion, and snaking cuts the roots back without removing them -- they grow back. A camera inspection shows whether roots are the cause and where; if they are, the fix is a different approach than another round of snaking.",
    },
  ],
  extraLinks: [
    { label: "24-hour emergency plumber in Duncanville", href: "/cities/duncanville/24-hour-emergency-plumber" },
    { label: "Sewer line help in Duncanville", href: "/cities/duncanville/main-sewer-line-clog" },
    { label: "Hydro jetting cost in DFW", href: "/cost-guides/hydro-jetting-cost-dfw" },
  ],
};
