import type { PageEnhancement } from "./pageEnhancements";

// Allen + Rockwall sink-and-shower-drain-backup content-depth expansion
// (Batch C follow-on, PH H-3/H-4, batch 2).
// Each entry below is COMPLETE (all fields), so on wiring it replaces the
// short Batch 26/27 entry for the same key in
// cityServiceEnhancementsAllenExpansion.ts /
// cityServiceEnhancementsRockwallExpansion.ts (master 2521c223).
// Combos covered (current body words, 2 Dec 2026 audit sweep, Method B):
// - allen/sink-and-shower-drain-backup [521]
// - rockwall/sink-and-shower-drain-backup [526]
// Keywords woven in naturally (Semrush Classic, US, KD 0-15%, I/C/T only,
// ~/workspace/plumbinghands/semrush-classic-final-2026-11-27.md):
// - Allen targets: "plumber toilet repair" (4,400/mo, KD 6%, C) and
//   "toilet repair plumber" (2,900/mo, KD 15%, C) -- via the toilet-gurgle
//   shared-line angle: when the toilet rises or gurgles as the shower
//   drains, the blockage is past the trap, and the toilet is the fixture
//   showing it.
// - Rockwall targets: "emergency drain cleaning" (6,600/mo, KD 9%, T) and
//   "storm drain cleaning services" (4,400/mo, KD 5%, C) -- via the
//   storm-timed backup angle, with the FAQ drawing the honest line between
//   clearing the home's own lines and the separate street/yard storm drains.
// No proximity phrasing of that sort anywhere. No navigational or
// explicit/adult keywords. No prices, testimonials, reviews, addresses, geo-coordinates,
// opening hours, or named experts anywhere.
// Facts used below are grounded in repo data only (master 2521c223):
// - src/data/cities.ts: Allen, Collin County; Rockwall, Rockwall County,
//   "Rockwall and Lake Ray Hubbard area homes".
// - src/data/waterHardness.ts: Allen 9-13 gpg, "Hard to Very Hard";
//   Rockwall 12-16 gpg, "Very Hard".
// - src/data/citySearchAnswers.ts (Allen): median home built in 2003
//   (U.S. Census ACS 2019-2023); older homes with original galvanized
//   plumbing, larger newer homes with higher hot water demand; galvanized
//   supply lines rust from the inside, so a break often means the rest of
//   the run is thin too; newer homes usually have PEX or copper.
// - src/data/cityServiceEnhancementsAllenExpansion.ts (Batch 26): older
//   Allen homes, original galvanized plumbing; larger newer construction
//   with higher hot water demand and tankless capacity; clay-soil-related
//   slab leak risk common to the broader DFW area; local building codes and
//   permit requirements relevant to older-home repairs; non-invasive leak
//   detection for hidden pipe issues; a galvanized shutoff valve can be
//   slow to respond during a toilet overflow, sometimes preceded by
//   discolored water signaling corrosion.
// - src/data/citySearchAnswers.ts (Rockwall): Rockwall County is one of
//   the fastest-growing counties in Texas; new master-planned communities
//   near Lake Ray Hubbard have modern PEX and drain systems, while
//   established neighborhoods near the original city center have older
//   lines; a sewer backup is usually cleared through the outdoor cleanout,
//   then camera-checked -- roots and old pipe more likely in central
//   Rockwall, a sag or settled joint in newer homes; mention the year the
//   home was built, the pipe visible under a sink, and whether the problem
//   is a leak or a backup.
// - src/data/cityServiceEnhancementsRockwallExpansion.ts (Batch 27):
//   newer master-planned communities near Lake Ray Hubbard bring modern
//   PEX plumbing, distinct from established neighborhoods closer to
//   central Rockwall; builder warranty coverage is relevant for newer
//   master-planned community construction; clay-soil-related slab leak
//   risk common to the broader DFW area.
// GAPS (no fact invented to fill them): the repo names no municipal water
// provider, storm-drain authority, or 311-style reporting line for Allen
// or Rockwall, so none is named below and no street-drain responsibility
// is assigned -- the Rockwall storm FAQ only draws the line between the
// home's own lines and the separate storm drains. No Allen or Rockwall
// permit rule or fee exists in the repo, so no permit claim is made. No
// neighbourhood names beyond "established central Rockwall" / "near Lake
// Ray Hubbard" (Rockwall) and no Allen neighbourhood names exist in the
// repo, so none are used.
// WIRING (post-Sprint-2): in src/data/pageEnhancements.ts, import
// sinkShowerBatch2CityServiceEnhancements from this file and spread it
// into cityServiceEnhancements AFTER ...texasCityServiceEnhancements
// (the last spread in the current list), so these entries win for their
// keys over the Batch 26/27 expansion entries.

export const sinkShowerBatch2CityServiceEnhancements: Record<string, PageEnhancement> = {
  "allen/sink-and-shower-drain-backup": {
    decisionTitle: "Sink and Shower Drain Backups in Allen",
    decisionIntro:
      "In Allen, a sink or shower backup rarely has one cause: the city mixes two housing stocks. Allen's median home was built in 2003 (U.S. Census ACS 2019-2023). Older homes still run original galvanized plumbing, which rusts from the inside and narrows fixture drains over time, while larger newer homes usually run PEX or copper and more often see leftover construction debris in a recently built line. Allen's water is hard to very hard at 9-13 grains per gallon, so scale and soap scum build up fast in shower drains, and DFW clay soil can shift a drain line in any home. The tell that matters most is the toilet: if it gurgles or rises while the shower drains, the blockage is in a line the fixtures share, and that is a job for a plumber for toilet repair work.",
    decisionItems: [
      "Mention the home's construction era when you call: galvanized in older homes behaves differently from PEX or copper in newer ones.",
      "If the toilet gurgles or rises while the shower drains, say so first -- that points to a shared line, not a single clogged trap.",
      "Discolored water in the sink or shower can signal corrosion in older galvanized lines; mention it when you call.",
      "A slow drain that worsens over days usually means a building clog, not a sudden blockage.",
    ],
    providerTitle: "What an Allen Plumber Checks First",
    providerItems: [
      "Aging galvanized fixture drains and original construction-era piping in older Allen homes.",
      "Construction debris in drains of recently built or renovated homes.",
      "Scale and soap scum buildup from Allen's hard water in shower drains.",
      "Whether the toilet is affected too, since a toilet that gurgles with a shower backup points to a shared line.",
    ],
    safetyTitle: "Drain Backup Safety",
    safetyItems: [
      "Avoid chemical drain cleaners, which can worsen buildup and damage older pipe materials.",
      "Stop using the affected fixture until the clog is cleared.",
      "Watch for water damage under sinks or around shower bases.",
      "If the toilet overflows along with the sink or shower, stop using all water in the home until the line is cleared.",
    ],
    preventionTitle: "Keeping Allen sinks and showers draining",
    preventionItems: [
      "Use a hair catcher in the shower -- hair plus soap scum and scale from Allen's hard water is the most common shower clog.",
      "Keep grease out of the kitchen sink; it hardens and catches on corrosion in older galvanized lines.",
      "Test the shutoff valve behind each toilet once a year: in older Allen homes a galvanized valve can be slow to respond.",
    ],
    extraFaqs: [
      {
        question: "My Allen toilet gurgles when the shower drains. Do I need a toilet repair plumber or a drain clearing?",
        answer:
          "Usually a drain clearing, with the toilet as the clue rather than the cause. When the toilet gurgles while the shower drains, the blockage sits in a line the two fixtures share, past the toilet trap -- plunging the toilet alone will not reach it. A toilet repair plumber checks whether the toilet trap, the branch line, or the shared line is blocked, and will also check the galvanized shutoff valve behind the toilet in an older home. Mention the home's construction era when you call, and stop using water if the toilet starts to rise.",
      },
      {
        question: "Why does the same Allen shower drain keep slowing down a few weeks after it was cleared?",
        answer:
          "Because the clearing removed the clog but not the cause. Allen's water is hard to very hard at 9-13 grains per gallon, so scale and soap scum coat a shower drain quickly, and in an older home the galvanized drain underneath is already narrowed by corrosion. Each clearing buys a few weeks and then the buildup closes the gap again. A camera inspection shows whether the narrowing is scale, corrosion, or a partial blockage further down the line.",
      },
      {
        question: "The water in my Allen sink looks discolored when it backs up. Is that the galvanized pipes?",
        answer:
          "It can be. In older Allen homes, discolored water near a fixture can signal advanced galvanized pipe corrosion -- galvanized lines rust from the inside, so the water carries the rust with it. Stop using the affected fixture, note whether other fixtures show it too, and mention the home's construction era when you call: a corroded galvanized run is diagnosed differently from a simple clog in a newer PEX or copper line.",
      },
    ],
    extraLinks: [
      { label: "Emergency drain cleaning in Allen", href: "/cities/allen/emergency-drain-cleaning" },
      { label: "Main sewer line clog in Allen", href: "/cities/allen/main-sewer-line-clog" },
      { label: "Sewer backup help in Allen", href: "/cities/allen/sewer-backup-help" },
    ],
  },

  "rockwall/sink-and-shower-drain-backup": {
    decisionTitle: "Sink and Shower Drain Backups in Rockwall",
    decisionIntro:
      "Rockwall drains split along the same line the city itself does. Rockwall County is one of the fastest-growing counties in Texas, and the newer master-planned communities near Lake Ray Hubbard run modern PEX plumbing, so a backup there more often traces to an installation issue or a sag or settled joint in a recently built line -- and builder warranty is worth checking before anyone pays for a repair. In established neighborhoods near the original city center, the lines are older, and roots and old pipe are the more likely cause. Rockwall's water is very hard at 12-16 grains per gallon, so scale and soap scum narrow shower drains fast, and DFW clay soil can shift a line in either part of town. When several fixtures back up at once, a plunger will not reach it: that is when emergency drain cleaning is the right call, clearing the home's own lines through the outdoor cleanout and checking the line with a camera.",
    decisionItems: [
      "Mention whether your home is in a newer master-planned community near the lake or an established central neighborhood -- the likely cause is different.",
      "Newer community homeowners should confirm builder warranty coverage before assuming a standard repair applies.",
      "Several fixtures backing up together, or a backup that arrives with a storm, points past the trap to a shared line.",
      "A slow drain that worsens over days usually means a building clog, not a sudden blockage.",
    ],
    providerTitle: "What a Rockwall Plumber Checks First",
    providerItems: [
      "Aging fixture drain material in established central Rockwall homes.",
      "Modern PEX plumbing installation quality in newer master-planned communities.",
      "Scale and soap scum buildup from Rockwall's very hard water in shower drains.",
      "Whether the issue is isolated to one fixture or affects multiple drains, and whether the outdoor cleanout is accessible for a camera check.",
    ],
    safetyTitle: "Drain Backup Safety",
    safetyItems: [
      "Avoid chemical drain cleaners, which can worsen buildup and damage older pipe materials.",
      "Stop using the affected fixture until the clog is cleared.",
      "Watch for water damage under sinks or around shower bases.",
      "If sewage comes up through the tub or shower, stop using all water in the home until the line is cleared.",
    ],
    preventionTitle: "Keeping Rockwall sinks and showers draining",
    preventionItems: [
      "Use a hair catcher in the shower -- hair plus soap scum and scale from Rockwall's very hard water is the most common shower clog.",
      "Keep grease out of the kitchen sink; it hardens and catches on older joints and roots in central Rockwall.",
      "Know where your outdoor cleanout is, so a plumber can reach the main line quickly when several fixtures back up.",
    ],
    extraFaqs: [
      {
        question: "My Rockwall drains back up after a heavy storm. Do I need emergency drain cleaning or storm drain cleaning services?",
        answer:
          "It depends on where the water is. Emergency drain cleaning clears your own home's lines -- a plumber works through the outdoor cleanout and runs a camera to find whether the blockage is roots and old pipe in a central home or a sag or settled joint in a newer one -- and a storm can expose a blockage that was already there, so a storm-timed backup inside the home is still usually a home-line problem. Storm drain cleaning services are a different job: they deal with the street and yard storm drains, a separate system from the drains inside your house. If the backup is only inside the home, say the problem arrived with the storm.",
      },
      {
        question: "Why does the shower in my newer Rockwall home near the lake keep backing up?",
        answer:
          "In a newer master-planned community near Lake Ray Hubbard, a recurring shower backup more often traces to the build than to age: leftover construction debris, an installation issue, or a sag or settled joint where the line has shifted. Check builder warranty coverage before paying for a repair, since a newer-home installation issue may still be covered. Mention the year the home was built and whether other fixtures are affected too.",
      },
      {
        question: "Why does the same central Rockwall drain keep clogging after it was cleared?",
        answer:
          "Because the clearing removed the clog but not the cause. In established neighborhoods near the original city center, roots and old pipe are the more likely cause, and a snake only punches through the blockage while the narrowed line stays narrowed. Rockwall's very hard water at 12-16 grains per gallon adds scale and soap scum on top of that. A camera check through the outdoor cleanout shows which one it is.",
      },
    ],
    extraLinks: [
      { label: "Emergency drain cleaning in Rockwall", href: "/cities/rockwall/emergency-drain-cleaning" },
      { label: "Main sewer line clog in Rockwall", href: "/cities/rockwall/main-sewer-line-clog" },
      { label: "Sewer backup help in Rockwall", href: "/cities/rockwall/sewer-backup-help" },
    ],
  },
};
