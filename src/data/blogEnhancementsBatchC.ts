import type { BlogEnhancement } from "./pageEnhancements";

// Blog content-depth expansion (Batch C, PH-C-F6 / PH-C-CL4).
// Replacement entries for the two thinnest blog posts (audit 26 Nov 2026:
// burst-pipe 868 main words, water-hardness 1,128 main words). Every existing
// item is kept verbatim; only the additions below are new.
// Grounding: Dallas shut-off locations come from the repo's own Plano
// statement (main valve "in the garage, a utility closet, or the meter box
// near the curb") and the repo's expansion entries (attic/garage/exterior-wall
// pipes are "the places most likely to split in a hard freeze"); the Feb 2021
// freeze record is the National Weather Service Austin/San Antonio figure
// already cited in the repo's Austin entry (5 to 6 consecutive days of
// temperature records, February 10-18, 2021); hardness figures come from the
// repo's own src/data/waterHardness.ts (municipal water utility reports and
// regional water-treatment provider field testing, 2023-2024): Forney 13-17,
// Rockwall 12-16, Frisco 10-14, McKinney 10-14, Plano 9-13, Allen 9-13,
// Dallas 7-11, Fort Worth 7-10 grains per gallon; regional average 7-14.
// The extraLinks additions point at city x service combos (PH-C-CL4).
// BATCH C-ML EXTENSION (2026-12-02, L-3): both entries extended to clear the
// 1,500-word blog floor -- burst-pipe 1,261 -> ~1,640 projected main words,
// hardness 1,487 -> ~1,710 projected. New material: the NWS freeze window
// (first freeze ~Nov 22, last ~Mar 12, already on the homepage), attic-run
// bursts and the meter-spinning check (burst-pipe service entry symptoms),
// the 8-city dataset limit and the 7-14 GPG regional average
// (src/data/waterHardness.ts). No new figures invented.
// WIRING (post-Sprint-2, do NOT apply before the 3-4 Dec push): in
// src/data/pageEnhancements.ts, spread blogEnhancementsBatchC into
// blogEnhancements (or merge the two entries). This file is staged now; it
// changes nothing until wired.

export const blogEnhancementsBatchC: Record<string, BlogEnhancement> = {
  "burst-pipe-in-dallas-what-to-shut-off-first": {
    checklistTitle: "What to shut off first when a pipe bursts",
    checklistIntro:
      "The order of steps matters during a burst pipe -- stopping the water source comes before anything else, and a few follow-up steps can limit how much damage happens before help arrives. In DFW, the pipes that burst are usually the ones in the attic, the garage, exterior walls, and outdoor hose bibs -- the runs that were never built for extended sub-freezing temperatures -- so knowing where your shutoff is before a freeze warning matters more than knowing it during one. Dallas averages its first freeze around November 22 and its last around March 12, according to the National Weather Service -- so the time to find your shutoff is autumn, not the night a freeze warning lands.",
    checklistItems: [
      "Shut off the main water valve first, not just the valve nearest the burst. A burst pipe can be fed from more than one direction depending on where it is in the system.",
      "If the burst is near an electrical outlet, panel, or fixture, turn off power to that area at the breaker if it is safe to reach -- do not touch a wet outlet or switch directly.",
      "Open a low faucet in the house after shutting off the main valve to relieve remaining pressure in the lines and slow any continued dripping from the burst point.",
      "Move furniture, electronics, and belongings away from the spreading water as quickly as you safely can.",
      "If the burst is inside a wall or ceiling, resist the urge to cut into it yourself -- note the approximate location and let the technician assess it.",
      "Take photos of the damage and the shutoff valve position before cleanup begins, since this documentation can matter for an insurance claim.",
      "In most DFW homes the main shutoff valve is in the garage, a utility closet, or the meter box near the curb -- the same three places Plano homeowners are told to check first. Find yours before a freeze warning, not during one.",
      "Pipes in the attic, garage, exterior walls, and outdoor hose bibs are the places most likely to split in a hard freeze -- check those runs first when you are looking for the burst.",
      "If the valve inside the house will not turn, the meter box near the curb is the next place to look -- many DFW homes have a shutoff there. Do not force a seized valve hard enough to break it.",
      "DFW's worst recent freeze ran February 10-18, 2021, when the National Weather Service Austin/San Antonio office reported 5 to 6 consecutive days of temperature records at its climate sites. If your home burst a pipe in that storm, the same run is the first place to check in the next freeze.",
      "Dallas averages its first freeze around November 22 and its last around March 12 (National Weather Service). Put finding the shutoff on the autumn list -- garage, utility closet, meter box near the curb -- before the first freeze warning, not during it.",
      "If the burst is in an attic run, the water usually shows up first in the ceilings and rooms below, not at the pipe itself. Mention attic access and which rooms below are wet when you call, because it changes the repair approach and what the technician brings.",
      "After shutting off the main valve, check the water meter: if it is still spinning with the valve closed, the break is between the meter and the house or the valve itself is not holding -- say so when you call, because it changes where the provider starts looking.",
      "If the burst is behind a wall or ceiling, mark the wet area with tape or a photo before it dries -- the stain's edge tells the technician where the run sits, and the photo helps an insurance claim later."
    ],
    proofTitle: "What to confirm when requesting burst pipe help",
    proofItems: [
      "Confirm the main valve is fully closed and mention this when requesting help, since it changes what the technician expects on arrival.",
      "Ask about dispatch and diagnostic fees before approving work, especially for an after-hours burst pipe call.",
      "Ask whether the visit covers the pipe repair itself, water extraction, or both, since these are often separate scopes.",
      "If water reached drywall, flooring, or cabinetry, ask whether the provider coordinates with restoration services or whether that is a separate call.",
      "Ask whether the technician checks for additional split points along the same run -- a frozen pipe often cracks in more than one place.",
      "Mention whether the burst happened during a freeze and whether the home's pipes run through the attic, since access changes the repair approach.",
      "Homes with pipes in unconditioned attics and garages are the ones that burst first in a DFW freeze -- the February 2021 storm showed it, and the same runs are the first place to check in the next freeze.",
      "Many DFW homes have a shutoff in the meter box near the curb as well as one inside -- if the inside valve is seized, the curb box is the backup, and a provider can show you both on the visit. A seized valve is common in older DFW homes; do not force it hard enough to break it, because a broken valve turns a burst pipe into a flooding main."
    ],
    extraFaqs: [
      {
        question: "Why shut off the main valve instead of just the nearest one?",
        answer:
          "A nearby shutoff may only control part of the system. The main valve stops all incoming water, which is the safest first step until the exact source of the burst is confirmed."
      },
      {
        question: "Where is the main water shutoff in a Dallas home?",
        answer:
          "In most DFW homes it is in the garage, a utility closet, or the meter box near the curb. Find it before you need it -- in a burst-pipe emergency you do not want to be hunting for it while water spreads. If the valve will not turn, do not force it hard enough to break it; look for another upstream valve and call for help."
      },
      {
        question: "Why do DFW pipes burst in a freeze?",
        answer:
          "Many DFW homes run pipes through attics, garages, and exterior walls that were never built for extended sub-freezing temperatures. When water in a pipe freezes it expands, and the pressure splits the pipe -- often in more than one place along the same run. The February 10-18, 2021 winter storm set 5 to 6 consecutive days of temperature records at National Weather Service Austin/San Antonio climate sites, and burst pipes followed across the region."
      },
      {
        question: "Why open a low faucet after shutting off the main valve?",
        answer:
          "Shutting off the main valve stops new water entering, but the pipes still hold water under pressure. Opening a low faucet drains that pressure and limits how much more escapes from the burst point while you wait for help."
      }
    ],
    extraLinks: [
      { label: "Burst pipe emergency service", href: "/services/burst-pipe-emergency" },
      { label: "Burst pipe first steps", href: "/problems/burst-pipe-first-steps" },
      { label: "Burst pipe emergency cost guide", href: "/cost-guides/burst-pipe-emergency-cost-guide" },
      { label: "Plumber or water-restoration company first?", href: "/blog/plumber-or-water-restoration-company-first" },
      { label: "Burst pipe help in Dallas", href: "/cities/dallas/burst-pipe-emergency" },
      { label: "Burst pipe help in Fort Worth", href: "/cities/fort-worth/burst-pipe-emergency" },
      { label: "Burst pipe help in Plano", href: "/cities/plano/burst-pipe-emergency" }
    ]
  },

  "dfw-water-hardness-by-city-what-it-does-to-your-water-heater": {
    checklistTitle: "What DFW's water hardness numbers mean for your water heater",
    checklistIntro:
      "Hardness is measured in grains per gallon (GPG) of dissolved calcium and magnesium, and every DFW-area city in this dataset falls in the \"Hard\" to \"Very Hard\" range -- the practical difference is how fast scale accumulates inside a tank, not whether it happens at all. The spread across the metro is wider than most homeowners expect: Forney tests at 13-17 GPG while Fort Worth tests at 7-10, so the same water heater needs a different service schedule depending on which side of the metro it sits on. The dataset covers eight cities, and the regional average across DFW is 7-14 GPG -- if your city is not one of the eight, that average is the starting point until you check your utility's own report.",
    checklistItems: [
      "Forney, Rockwall, Frisco, and McKinney test in the 10-17 grains-per-gallon range -- classified \"Very Hard\" -- based on municipal water utility reports and regional water-treatment provider field testing.",
      "Plano and Allen run slightly lower at 9-13 GPG (\"Hard to Very Hard\"), while Dallas (7-11 GPG) and Fort Worth (7-10 GPG) sit at the lower end of the DFW range but are still classified \"Hard\" by the same municipal-report data.",
      "Inside a tank water heater, dissolved minerals precipitate out as the water is heated, settling as sediment on the tank floor and scaling onto the heating element or burner area -- the higher the GPG, the faster this layer builds.",
      "A thickening sediment and scale layer insulates the water from the heat source, which is the mechanical reason harder-water homes tend to notice popping or rumbling water heater sounds sooner, and can mean the unit works harder to reach the same temperature.",
      "Tankless water heaters are affected differently -- scale accumulates inside the narrow heat-exchanger passages rather than as loose sediment, which is why manufacturers in hard-water regions generally recommend more frequent descaling flushes than in soft-water areas.",
      "A whole-house water softener reduces scale formation going forward but does not remove buildup that has already accumulated inside an existing tank -- it is a prevention measure for future scale, not a fix for a tank that already has years of sediment in it.",
      "Forney (13-17 GPG) and Rockwall (12-16 GPG) are the hardest-water cities in this dataset -- both classified Very Hard. If you live in either one and have not had a tank flushed or a tankless unit descaled in the last year, ask whether the service interval should be shorter than the standard annual one.",
      "Dallas (7-11 GPG) and Fort Worth (7-10 GPG) sit at the lower end of the DFW range, but both are still classified Hard -- a lower number does not mean no scale. The same annual flush still applies; the difference is how fast the layer builds, not whether it builds.",
      "If you move between DFW cities, check the new city's range on the free water hardness widget before you move in -- the difference between Dallas at 7-11 and Forney at 13-17 changes the maintenance schedule for the same water heater.",
      "The regional average across DFW is 7-14 grains per gallon. If your city is not one of the eight in the dataset, use that average as a starting point and confirm with your city's annual water quality report, which typically publishes hardness figures directly.",
      "Descaling guidance for tankless units is given in grains per gallon -- the same unit the widget reports -- so quote your city's GPG range when you ask a technician how often to flush, instead of describing the water as just \"hard\"."
    ],
    proofTitle: "What to check or ask based on your city's hardness range",
    proofItems: [
      "Find your city's exact range using the free DFW water hardness widget, then mention that GPG range when describing symptoms to a plumber -- it changes what is likely versus what needs an actual inspection.",
      "If you are in the 10+ GPG range (Forney, Rockwall, Frisco, McKinney) and have not had a tank water heater flushed or serviced in the last year, ask whether a sediment flush is due -- manufacturers generally recommend more frequent flushing in this hardness range than the standard annual interval.",
      "Popping, rumbling, or a water heater that seems to take longer to reach temperature than it used to are consistent with sediment buildup, but confirm with a technician rather than assuming -- the same symptoms can have other causes.",
      "If considering a softener specifically to protect a water heater's lifespan, ask an installer how it is sized for your household's actual water use, not just your city's average hardness number.",
      "If your tank is more than five years old and you are in a 10+ GPG city (Forney, Rockwall, Frisco, McKinney), ask the technician to check the anode rod as well as the sediment level -- once the rod is gone, the tank itself starts corroding.",
      "If you are buying a home in a DFW city you have not lived in before, look up its hardness range first -- the same water heater needs a different service schedule in Forney than it does in Fort Worth.",
      "The dataset covers eight cities -- Forney, Rockwall, Frisco, McKinney, Plano, Allen, Dallas and Fort Worth. If you live in Arlington, Irving, Garland or another DFW city, your utility's annual water quality report publishes hardness figures directly; the widget's regional average of 7-14 GPG is the fallback until you check it."
    ],
    extraFaqs: [
      {
        question: "Does harder water mean I need a water softener?",
        answer:
          "Not automatically. A softener is one option to reduce future scale buildup, but it is a household decision based on symptoms (fixture spotting, scale buildup, appliance wear) and water use, not something every home in a \"Hard\" or \"Very Hard\" city needs. If you are weighing it, our water softener cost and sizing calculator gives a grain-capacity estimate and real installed cost range for your city and household size. Ask a plumber whether your specific symptoms point to a softener or to a more immediate issue like an overdue tank flush."
      },
      {
        question: "Can I check my own city's water hardness number?",
        answer:
          "Yes. Use the free DFW water hardness widget for a quick city-by-city range, or check your city's or regional water utility's annual water quality report, which typically publishes hardness figures directly."
      },
      {
        question: "Which DFW city has the hardest water?",
        answer:
          "Forney, at 13-17 grains per gallon, followed by Rockwall at 12-16 -- both classified Very Hard in municipal water utility reports and regional water-treatment provider field testing from 2023-2024. Frisco and McKinney sit at 10-14, Plano and Allen at 9-13, Dallas at 7-11, and Fort Worth at 7-10."
      },
      {
        question: "Does Dallas have hard water?",
        answer:
          "Yes. Dallas tests at 7-11 grains per gallon, which is classified Hard to Very Hard. It is the lower end of the DFW range -- Forney runs 13-17 -- but it is still hard enough to build scale inside a water heater over time, which is why the same annual flush applies."
      },
      {
        question: "My city isn't listed -- how do I find my hardness number?",
        answer:
          "Use the regional average of 7-14 grains per gallon as a starting point, then check your city's or regional water utility's annual water quality report, which typically publishes hardness figures directly. The free DFW water hardness widget covers Forney, Rockwall, Frisco, McKinney, Plano, Allen, Dallas and Fort Worth."
      }
    ],
    extraLinks: [
      { label: "Water softener cost & sizing calculator", href: "/tools/water-softener-cost-calculator" },
      { label: "Free DFW water hardness widget", href: "/tools/water-hardness-widget" },
      { label: "Water heater emergency service", href: "/services/water-heater-emergency" },
      { label: "DFW water heater lifespan guide", href: "/guides/dfw-water-heater-lifespan" },
      { label: "Water heater anode rod: signs it needs replacing", href: "/blog/water-heater-anode-rod-signs-it-needs-replacing-dallas" },
      { label: "Dallas hard water and drain problems", href: "/blog/dallas-hard-water-and-drain-problems-homeowners-should-know" },
      { label: "DFW plumbing data report", href: "/guides/dfw-plumbing-data" },
      { label: "DFW lead service line inventory by city", href: "/blog/dfw-lead-service-line-inventory-by-city" },
      { label: "Water heater emergency in Dallas", href: "/cities/dallas/water-heater-emergency" },
      { label: "Water heater emergency in Fort Worth", href: "/cities/fort-worth/water-heater-emergency" },
      { label: "Water heater emergency in Plano", href: "/cities/plano/water-heater-emergency" }
    ]
  }
};
