import { siteConfig } from "@/data/site";

// Search-snippet overrides for pages that already rank on page 1 or near it but
// earn few clicks (Search Console, 3 months to 2026-10-19). buildMetadata() in
// src/lib/seo.ts applies these by path, so the page's H1 and body stay as they are.
// Rules: title <= 60 characters and still contains the page's long-tail keyword;
// description <= 158 characters, answers the query first, then gives a reason to click.
// Baseline (impressions / CTR / avg position) is noted per page for the later comparison.
export type SeoOverride = { title?: string; description?: string };

const phone = siteConfig.phoneDisplay;

export const seoOverrides: Record<string, SeoOverride> = {
  // 1,152 impr / 0.9% / pos 12.3 - searchers want the official TSBPE lookup.
  "/blog/how-to-verify-a-texas-plumbers-license": {
    title: "TSBPE License Search: Verify a Texas Plumber in 60 Seconds",
    description:
      "Official TSBPE license lookup plus how to read license type, expiration and red flags. Free referral: call 1-844-397-8298."
  },
  // 531 impr / 0.6% / pos 7.4
  // 22 Dec 2026 preview winner upgrade: drain-fly cluster, restaurant intent first.
  "/blog/drain-backup-in-a-restaurant-what-owners-should-do-first": {
    title: "Restaurant Drain Backup & Drain Flies: DFW Owners First",
    description:
      "Restaurant drain backup in DFW? Stop the spread, check grease and drain flies. Free referral, not a plumbing company. Call 1-844-397-8298."
  },
  // 466 impr / 1.1% / pos 9.6 - queries are brand + "serial number".
  "/tools/water-heater-age-lookup": {
    title: "Water Heater Age Lookup by Serial Number: AO Smith, Rheem",
    description:
      "Free tool: enter the serial number to find your water heater age by brand. Leaking now? Free referral: call 1-844-397-8298."
  },
  // 370 impr / 0.3% / pos 7.7
  "/blog/toilet-shower-and-sink-backing-up-together-what-it-means": {
    description:
      "When the toilet, shower and sink back up at the same time, the clog is usually in the main sewer line, not one drain. What to check and what to stop doing."
  },
  // 262 impr / 0.4% / pos 7.8
  "/blog/shower-water-suddenly-scalding-or-freezing-what-it-means": {
    description:
      "Shower suddenly scalding or freezing? Timing tells valve from water heater. Free referral, not a plumbing company. Call 1-844-397-8298."
  },
  // 170 impr / 0.6% / pos 6.3
  "/problems/outdoor-cleanout-overflowing": {
    title: "Outdoor Cleanout Overflowing? What to Do Right Now",
    description:
      "Sewage coming up from the cleanout pipe in your yard usually means a main sewer line blockage. Stop using water inside, keep people away, and call for help."
  },
  // 159 impr / 0.6% / pos 12.0
  // 22 Dec 2026 preview winner upgrade: tub-led cluster, shower secondary.
  "/blog/bathtub-backing-up-when-toilet-flushes-what-causes-it": {
    title: "Bathtub Drain Backing Up When Toilet Flushes: What Causes It",
    description:
      "Tub rising when the toilet flushes means a shared drain or main line blockage. Safe checks first. Free referral: call 1-844-397-8298."
  },
  // 101 impr / 0% / pos 8.9
  // Batch #1 (2026-12-07): title aligned to the H1 ("Toilet Overflow
  // Emergency in Dallas-Fort Worth") -- the old question-form title did not
  // match the H1. Description kept: first steps + phone.
  "/services/toilet-overflow-emergency": {
    title: "Toilet Overflow Emergency in DFW",
    description: `Turn the valve behind the toilet clockwise and stop flushing. Then call ${phone} for a 24/7 plumber in Dallas-Fort Worth, nights and weekends included.`
  },
  // Keyword overhaul (2026-11-15), problem pages ranking 22-48 whose titles did not match how people search
  // (GSC 3 months to 2026-11-11). 677 impr / pos 48.3: "toilet and shower backing up", "my toilet and tub are backed up".
  "/problems/water-backing-up-in-shower-and-toilet": {
    title: "Toilet and Shower Backing Up Together? What It Means",
    description:
      "When the toilet and shower back up at the same time, the clog is usually in the main sewer line, not either fixture. Stop using water and do this first."
  },
  // 516 impr / pos 22.5: "sink backup", "kitchen sink backup".
  "/problems/kitchen-sink-backing-up": {
    title: "Kitchen Sink Backing Up? Causes and What to Do Now",
    description:
      "A kitchen sink backup is usually grease and food in the drain line. If it fills when the dishwasher runs or other drains back up too, the clog is deeper."
  },
  // 320 impr / pos 43.5: "floor drain backup", "floor drain backing up".
  "/problems/floor-drain-backing-up": {
    title: "Floor Drain Backing Up? Main Sewer Line Warning Signs",
    description:
      "Water coming up through a floor drain usually means the main sewer line is blocked, since it is the lowest drain in the house. Stop using water and call."
  },
  // 232 impr / pos 41.5: "bathtub back up", "tub backup".
  "/problems/bathtub-drain-backing-up": {
    title: "Bathtub Backing Up? Why Tub Drains Back Up and What to Do",
    description:
      "A tub that fills when you flush or run the washer points to a blocked shared drain or main line, not just hair in the tub. What to check and when to call."
  },
  // 97 impr / 0% / pos 14.8
  "/problems/water-shutoff-valve-will-not-close": {
    title: "Water Shutoff Valve Will Not Close? What to Do in a Leak",
    description:
      "Don't force a stuck valve until it snaps. Use the main shutoff or the valve at the water meter, keep water away from outlets, and call for urgent help."
  },
  // 83 impr / 0% / pos 7.9
  "/blog/water-shutoff-valve-will-not-close-during-a-leak": {
    description:
      "Old shutoff valves seize after years without use. How to reach the main or meter shutoff instead, what not to do, and how a plumber replaces a stuck valve."
  },
  // 68 impr / 0% / pos 6.5
  "/guides/dfw-polybutylene-pipe-replacement": {
    title: "Polybutylene Pipe Replacement in DFW: Signs, Risks and Cost",
    description:
      "Gray pipe stamped PB2110? Spot polybutylene in a DFW home, insurer flags and repipe routes. Free referral: call 1-844-397-8298."
  },
  // 45 impr / 0% / pos 9.5
  "/blog/dfw-water-conservation-rebate-programs-by-city": {
    title: "DFW Water Conservation Rebate Programs by City (2026)",
    description:
      "Several DFW water utilities offer rebates, vouchers or free toilets for replacing old high-flow models. See which cities do, who qualifies and how to apply."
  },
  // 45 impr / 0% / pos 12.9
  "/blog/dfw-backflow-preventer-testing-requirements-by-city": {
    description:
      "Fort Worth requires annual testing of every registered backflow assembly, irrigation systems included. See how the rules differ across DFW cities."
  },
  // 41 impr / 0% / pos 7.8
  "/cost-guides/water-heater-emergency-cost-guide": {
    title: "Water Heater Repair Cost in DFW: Repair vs Replace",
    description:
      "Water heater repair cost in DFW: what drives the bill when a heater fails -- a repairable part, a leaking connection or a failed tank. Questions to ask before you approve the work."
  },
  // 37 impr / 0% / pos 7.1
  "/blog/how-to-check-your-water-meter-for-a-hidden-leak-dallas": {
    description:
      "Turn off every fixture, find the leak indicator on your water meter and watch it. If it moves with everything off, you have a hidden leak. Here's how to find it."
  },
  "/blog/water-leak-between-meter-and-house-dallas-who-fixes-it": {
    title: "Water Leak Between Meter and House in Dallas: Who Fixes It?",
    description: "In Dallas the pipe from the meter to your house is yours to fix. How to tell which side is leaking, when to call 311 and how DWU leak adjustments work."
  },
  "/blog/saws-water-leak-who-fixes-it-san-antonio": {
    title: "Water Leak in San Antonio: Who Fixes It and Will SAWS Help?",
    description: "SAWS can't repair plumbing on private property. Who fixes a leak at your San Antonio home, what to shut off first, and how SAWS leak reimbursement works."
  },
  "/blog/san-antonio-plumbing-permit-homeowner-or-plumber": {
    description: "Can you pull your own plumbing permit in San Antonio? Only for your homestead, doing the work yourself. Otherwise a licensed, registered plumber pulls it."
  },
  // New post 2026-11-16 (PH-064).
  "/blog/austin-water-leak-bill-adjustment-after-repair": {
    title: "Austin Water Leak Adjustment: How to Apply After a Repair",
    description:
      "Leak raised your Austin Water bill? Ask for a leak adjustment within 90 days of the repair. What to send, where to send it, and what if there was no leak."
  },
  // 47 impr / 0% / pos 11.5
  "/tools/dfw-leak-cost-calculator": {
    description:
      "See what a dripping faucet, running toilet or hidden leak adds to your Dallas or Fort Worth water and sewer bill each month, using each city's current rates."
  },
  // 364 impr / 0% / pos 15.3
  "/cost-guides/drain-cleaning-cost-dfw": {
    title: "Drain Cleaning Cost in DFW: Main Line vs. Single Drain",
    description:
      "Why a main sewer line costs more to clear than one clogged sink, when a camera inspection is worth paying for, and what to ask before approving drain work."
  },
  // 88 impr / 1.1% / pos 14.4
  "/blog/sudden-low-water-pressure-in-dallas-home-what-it-means": {
    description:
      "A sudden drop across the whole house usually points to the pressure regulator, a main-line leak or a city-side problem. How to tell which one you have."
  },
  "/blog/tankless-water-heater-freeze-power-outage-dfw": {
    title: "Tankless Water Heater Freeze: What to Do in a DFW Outage",
    description:
      "Tankless freeze protection only works with power. What DFW homeowners should do before a freeze and how to drain the unit in a long outage."
  },

  // ---- Round 2 (GSC 3 months to 2026-10-20) ----
  // 53 impr / 1.9% / pos 5.7 - old title was 74 characters, so Google cut the year and the hook.
  "/blog/dfw-water-sewer-rate-increases-by-city-2026": {
    title: "DFW Water & Sewer Rate Increases by City (2026)",
    description:
      "Arlington raised rates 6.3% for 2026. See each DFW city's increase, and why a bill far above that usually means a hidden leak, not the rate."
  },
  // 53 impr / 0% / pos 14.4 - old description opened with a long run-on sentence.
  "/blog/emergency-plumber-irving-tx-what-to-know": {
    description: `Active leak, sewer backup or burst pipe in Irving? What to shut off first, what to tell the plumber, and how to reach a 24/7 plumber: ${phone}.`
  },
  // 83 impr / 1.2% / pos 13.3
  "/blog/emergency-plumbing-in-arlington-tx-night-and-weekend-issues": {
    description: `Toilet overflow, drain backup or burst pipe in Arlington at night or on a weekend? What to do first and how to reach a 24/7 plumber: ${phone}.`
  },
  // 91 impr / 0% / pos 16 - old description ended in an ellipsis.
  "/blog/best-questions-to-ask-before-you-book-an-emergency-plumber": {
    title: "Questions to Ask Before You Book an Emergency Plumber",
    description:
      "Ask these before you book: the dispatch fee, how diagnosis is priced, when they'll arrive, whether you approve work first, and what cleanup is included."
  },
  // New post 2026-11-11 (PH-032).
  "/blog/who-is-responsible-for-sewer-line-fort-worth": {
    title: "Fort Worth Sewer Line: Who Is Responsible, Owner or City?",
    description:
      "In Fort Worth the sewer pipe from your house to the city main is yours to maintain. How to tell whose problem a backup is, who to call and the permit rules."
  },
  // New post 2026-11-14 (PH-054).
  "/blog/carrollton-water-leak-adjustment-after-plumbing-repair": {
    title: "Carrollton Water Leak Adjustment: Rules and How to Apply",
    description:
      "Leak raised your Carrollton water bill? The city allows one adjustment per 12 months. What it covers, the 90-day deadline and the form and receipts to send."
  },
  // 42 impr / 2.4% / pos 4.3
  "/guides/dfw-housing-age-by-city": {
    description:
      "U.S. Census data on when homes were built in 7 DFW cities, and what that age means for galvanized steel and polybutylene pipes still hiding in your walls."
  },
  // 42 impr / 2.4% / pos 8.4
  "/blog/no-usable-toilet-in-the-house-what-dfw-homeowners-should-do": {
    title: "No Usable Toilet in the House? What to Do Right Now",
    description:
      "Every toilet backing up at once usually means a main sewer line problem, not a clog. Stop flushing, check the outdoor cleanout, and get a plumber out tonight."
  },
  // Batch #1 (2026-12-07, B10/F2): "sewer line repair quote" 429 impr @ 4.4,
  // 0 clicks for three months. The searcher wants a quote; the old title said
  // "Cost Calculator". Title rewritten for the quote phrasing; the page TITLE
  // const (H1) and description were rewritten the same way.
  // 17 Dec GSC 3mo: 11,060 impr / 15 clk / 0.14% CTR / pos 23.11.
  "/tools/sewer-line-repair-cost-calculator": {
    title: "Sewer Line Repair Cost Calculator — Free Estimate",
    description:
      "Sewer line repair cost by length and method: trenchless lining vs dig. Free referral: call 1-844-397-8298 for a local provider quote."
  },
  // SEO-AUDIT 2026-11-06: title was 62 chars.
  "/tools/water-service-line-cost-calculator": {
    title: "Water Service Line Cost Calculator (Plus Who Pays)"
  },
  // Keyword upgrade (2026-11-21, Semrush pasted keywords) -- 7 new titles (R1-R7).
  // Titles only; H1 and body unchanged. All titles <= 60 chars.
  "/services/burst-pipe-emergency": {
    title: "Burst Pipe Repair in DFW | 24/7 Emergency Help",
    description:
      "Burst pipe in DFW? Shut off the water first, then call 1-844-397-8298. Free referral to a local plumbing company, day or night."
  },
  "/blog/toilet-leaking-at-base-wax-ring-failure-signs-dallas": {
    title: "Leaking Toilet in DFW: When to Call a Plumber"
  },
  // Ahrefs 14 Dec 2026 (KD<10, vol>=5k): emergency plumber 124K/KD9,
  // emergency plumbing 77K/KD6, emergency plumbing services 51K/KD0,
  // 24 hour plumber 23K/KD0. KD0-20 add: 24 7 plumber 19K/KD19.
  // 22 Dec 2026 preview CTR test B3 (14-day read).
  "/services/24-hour-emergency-plumber": {
    title: "24-Hour Emergency Plumber in DFW | PlumbingHands",
    description:
      "Burst pipe or sewer backup at night in DFW? Free referral to local pros, not a plumbing company. Call 1-844-397-8298."
  },
  // commercial plumbing 15K/KD0, commercial plumbing services 14K/KD0,
  // commercial plumber 6.3K/KD0.
  "/services/commercial-emergency-plumbing": {
    title: "Commercial Plumbing Services in DFW: 24/7 Help",
    description:
      "Commercial plumbing services in Dallas-Fort Worth: Plumbing Hands connects you with a commercial plumber for backups, restrooms and leaks. Call 1-844-397-8298."
  },
  // same day plumber 16K/KD7; hydrojet plumbing 28K/KD3;
  // plumbing leak detection 5.2K/KD0.
  "/services/same-day-plumber-connection": {
    title: "Same Day Plumber in DFW: Fast Plumbing Help",
    description:
      "Need a same day plumber in Dallas-Fort Worth? Plumbing Hands connects you with a local provider for urgent leaks, drains and water heaters. Call 1-844-397-8298."
  },
  "/services/hydro-jetting": {
    title: "Hydrojet Plumbing in DFW: Costs & When to Jet",
    description:
      "Hydrojet drain cleaning in Dallas-Fort Worth scours grease, scale and roots off the pipe wall. Plumbing Hands connects you with a local provider. Call 1-844-397-8298."
  },
  // Ahrefs comprehensive 14 Dec 2026: how to clean shower drain 69K/KD0,
  // shower drain 15K/KD0, sink drain 12K/KD0; hydrojet drain cleaning
  // 19K/KD2; tankless hot water heater 17K/KD2, best tankless water
  // heater 7.9K/KD0; 50 gallon water heater 15K/KD1, 40 gallon 9.9K/KD0;
  // trenchless sewer line replacement 7.4K/KD0.
  "/services/sink-and-shower-drain-backup": {
    title: "How to Clean Shower Drain & Sink Drain Backup Help in DFW",
    description:
      "How to clean a shower drain, and when sink plus shower backup means a deeper clog. Free referral in DFW: call 1-844-397-8298."
  },
  "/services/tankless-water-heater-repair": {
    title: "Tankless Hot Water Heater Repair in DFW",
    description:
      "Tankless hot water heater giving lukewarm water or an error code in DFW? How to judge the best tankless water heater repair vs replacement. Call 1-844-397-8298."
  },
  "/services/sewer-line-repair": {
    title: "Trenchless Sewer Line Replacement & Repair in DFW",
    description:
      "Trenchless sewer line replacement in Dallas-Fort Worth starts with a camera inspection. Plumbing Hands connects you with a local provider. Call 1-844-397-8298."
  },
  "/services/water-leak-repair": {
    title: "Plumbing Leak Detection in DFW: Find & Fix Leaks",
    description:
      "Plumbing leak detection in Dallas-Fort Worth: Plumbing Hands connects you with a local provider to find hidden leaks and stop the damage. Call 1-844-397-8298."
  },
  // 22 Dec 2026 preview winner upgrade: sewer camera KD8/48,000 main term.
  // "plumbing camera" is owned by the slab calculator page; not targeted here.
  "/blog/sewer-camera-inspection-cost-dallas-fort-worth-what-it-finds": {
    title: "Sewer Camera Inspection in DFW: What It Finds Before You Dig",
    description:
      "Sewer camera inspection in DFW: findings, trenchless fit and cost drivers. Free referral, not a plumbing company. Call 1-844-397-8298."
  },
  "/blog/bathroom-plumber-dallas-fort-worth": {
    title: "Bathroom Plumbing in DFW: Toilet, Sink & Shower Help",
    description:
      "Bathroom plumbing in Dallas-Fort Worth: toilets, sinks, showers and hidden leaks. Plumbing Hands connects you with a local provider. Call 1-844-397-8298."
  },
  "/blog/pex-vs-copper-repipe-dallas-fort-worth": {
    title: "PEX Plumbing vs Copper Repipe in DFW: Which Is Better?",
    description:
      "PEX plumbing vs copper for a Dallas-Fort Worth repipe: cost factors, lifespan, freeze risk and which pipe fits your home. Call 1-844-397-8298 for help."
  },
  "/blog/plumbing-fixture-installation-dallas-fort-worth": {
    title: "Plumbing Installation in DFW: Fixtures & What to Know",
    description:
      "Plumbing installation in Dallas-Fort Worth: faucets, toilets, sinks and shower valves, plus the seals and supply lines that stop leaks. Call 1-844-397-8298."
  },
  "/blog/clogged-plumbing-vent-dallas-fort-worth": {
    title: "Plumbing Vent Diagram: How DFW Vents Work & Clog Signs",
    description:
      "Plumbing vent diagram explained for DFW homes: roof stack, branch vents and traps, plus clog signs like gurgling drains. Call 1-844-397-8298 for help."
  },
  // Ahrefs KD0-20 14 Dec 2026: plumbing snake 13K/KD10.
  "/blog/hydro-jetting-vs-drain-snaking-dfw": {
    title: "Plumbing Snake vs Hydro Jetting in DFW: Which Fits?",
    description:
      "Plumbing snake or hydro jetting for a DFW drain clog? A snake breaks through one blockage; jetting scours grease and roots off the pipe wall. Call 1-844-397-8298."
  },
  "/blog/drain-smell-in-bathroom-sewer-gas-or-simple-clog": {
    title: "Plumber for Sewer Smell in DFW: Gas or Simple Clog"
  },
  "/services/main-sewer-line-clog": {
    title: "Sewer Line Plumber in DFW: Clogs & Backups"
  },
  // Keyword upgrade Round 2 (2026-11-21, Semrush pasted keywords) -- 2 new titles (R1-R2).
  // Titles only; H1 and body unchanged. All titles <= 60 chars.
  "/blog/toilet-running-constantly-dallas-wont-stop-running": {
    title: "Plumber for Running Toilet in DFW: When to Call"
  },
  "/services/water-heater-emergency": {
    title: "Emergency Hot Water Repair in DFW — No Hot Water?",
    description:
      "No hot water or a leaking heater in DFW? Call 1-844-397-8298, day or night. Free referral to a local plumbing company for emergency help."
  },

  // Title-length fix (2026-11-22 audit) -- 4 new titles, all <= 60 chars.
  // Titles only; H1 and body unchanged. Old titles were 61-72 chars.
  // old title was 72 chars
  "/blog/dfw-plumbing-permit-requirements-and-fees-by-city": {
    title: "DFW Plumbing Permit Requirements & Fees by City (2026)"
  },
  // old title was 65 chars
  "/blog/dfw-lead-service-line-inventory-by-city": {
    title: "DFW Lead Service Line Inventory by City: Is Your Pipe Lead?"
  },
  // old title was 64 chars
  "/blog/water-heater-leaking-from-the-bottom-dallas-causes-and-fixes": {
    title: "Water Heater Leaking From Bottom in Dallas: Causes & Fixes"
  },
  // old title was 61 chars
  "/blog/dfw-water-hardness-by-city-what-it-does-to-your-water-heater": {
    title: "DFW Water Hardness by City: What It Does to Water Heaters"
  },

  // CTR optimization Batch A (2026-11-22, GSC 28 days to 2026-11-21) -- 2 new descriptions.
  // Descriptions only; titles unchanged. All descriptions <= 158 chars.
  // 18 Dec GSC 3mo: 3,178 impr / 10 clk / 0.31% CTR / pos 18.55;
  // "slab leak repair cost" 1,476 impr pos 20.0 is the gap.
  "/tools/slab-leak-repair-cost-calculator": {
    title: "Slab Leak Repair Cost Calculator — Free Referral",
    description:
      "Slab leak repair cost calculator for DFW: detection before concrete is opened, relining vs reroute. Free referral — call 1-844-397-8298."
  },
  // 17 Dec GSC 3mo: 5,832 impr / 23 clk / 0.39% CTR / pos 8.63.
  "/tools/water-pressure-regulator-cost-calculator": {
    title: "Water Pressure Regulator Cost Calculator | PRV",
    description:
      "Free PRV cost calculator by line size, plus failed-open and failed-closed signs. Free referral: call 1-844-397-8298 for a local provider."
  },

  // PH-C-F2-top (Batch B, 2026-11-27): hand-written titles + metas for the four
  // biggest city overviews, grounded in the site's own city data
  // (pageEnhancements / citySearchAnswers). The template title was the same
  // "24 Hour Emergency Plumber in {city}, TX" on all 34 city pages; these four
  // now lead with the city-specific value proposition instead. All titles
  // <= 60 chars, all descriptions <= 158 chars (verified by character count).
  "/cities/dallas": {
    title: "Emergency Plumber in Dallas, TX: 24/7 Help",
    description:
      "Emergency plumber in Dallas, TX for leaks, tankless and tank water heaters and sewer backups. Free referral service — call 1-844-397-8298."
  },
  // Batch #4 (2026-12-07, A-PH-2): title now leads with the exact query
  // "emergency plumber fort worth" (390/mo, KD 7%). Description kept.
  // 22 Dec 2026 preview CTR test B2 (14-day read).
  "/cities/fort-worth": {
    title: "Plumber in Fort Worth, TX - 24-Hour Referral | PlumbingHands",
    description:
      "Fort Worth plumber help with licence checks before work. Free referral, not a plumbing company. Call 1-844-397-8298."
  },
  "/cities/plano": {
    title: "Emergency Plumber in Plano, TX: 24/7 Help",
    description:
      "Emergency plumber in Plano, TX for slow shower drains, active leaks and no-hot-water calls. Free referral service — call 1-844-397-8298 any time."
  },
  "/cities/arlington": {
    title: "Emergency Plumber in Arlington, TX: 24/7 Help",
    description:
      "Emergency plumber in Arlington, TX for clogged drains, burst pipes and sewer backups. Free referral service — call 1-844-397-8298 day or night."
  },
  // Batch #4 (2026-12-07, A-PH-2): new hub overrides. San Antonio leads
  // with "drain cleaning san antonio" (1,300/mo, KD 8%) and carries
  // "emergency plumber san antonio" (880/mo, KD 9%); Houston leads with
  // "houston tx emergency plumber" (260/mo, KD 12%), description grounded in
  // the site's own Houston 311 fact (citySearchAnswers).
  "/cities/san-antonio": {
    title: "Drain Cleaning & Emergency Plumber in San Antonio",
    description:
      "Drain cleaning in San Antonio plus 24 hour emergency plumbing — leaks, sewer backups and clogged drains. Call 1-844-397-8298, nights and weekends."
  },
  "/cities/houston": {
    title: "Houston TX Emergency Plumber: 24/7 Help",
    description:
      "Houston 311 takes street leak reports; a leaking water heater inside is a provider job. Free referral service — call 1-844-397-8298."
  },

  // Re-based 2026-11-27 (PR #35 merged): new sewer line repair article. "sewer line repair" 90,500/mo, KD 12%.
  // M-18 (Batch C-ML, 2026-12-02): re-angled to method/selection intent so it
  // stops competing with the quote post and the cost guide for cost queries.
  // Cost intent belongs to /cost-guides/sewer-line-clog-cost-guide (canonical
  // cost page) and the quote-comparison post below.
  "/blog/sewer-line-repair-dallas-fort-worth": {
    title: "Sewer Line Repair in DFW: Methods, Signs & How to Choose",
    description:
      "Sewer line repair in Dallas-Fort Worth: warning signs, what a camera inspection finds, trenchless vs. digging, and how to choose. Call 1-844-397-8298."
  },

  // New 2026-11-27 — "plumber for toilet leak" 22,200/mo, KD 10%. No dedicated page existed for the head term; new blog post.
  "/blog/plumber-for-toilet-leak-dallas-fort-worth": {
    title: "Plumber for Toilet Leak in DFW: Find It, Fix It Fast",
    description:
      "Toilet leaking in Dallas-Fort Worth? Find where the water is coming from — wax ring, supply line, tank, or base — and when to call a plumber. 1-844-397-8298."
  },

  // New 2026-11-27 — "hydro jetting services" 6,600/mo, KD 14%. No dedicated page existed for the head term; new blog post.
  "/blog/hydro-jetting-services-dallas-fort-worth": {
    title: "Hydro Jetting Services in DFW: When You Need It & Costs",
    description:
      "Hydro jetting services in Dallas-Fort Worth: what jetting does, when it beats snaking, what it costs, and when it is not safe. Call 1-844-397-8298."
  },

  // New 2026-11-27 — "tankless water heater repair" 18,100/mo, KD 12%. No dedicated page existed for the head term; new blog post.
  "/blog/tankless-water-heater-repair-dallas-fort-worth": {
    title: "Tankless Water Heater Repair in DFW: What Breaks & Costs",
    description:
      "Tankless water heater repair in Dallas-Fort Worth: the common failures, what hard water does to a heat exchanger, error codes, and repair vs. replace. Call 1-844-397-8298."
  },

  // New 2026-11-27 -- "slab leak detection" 6,600/mo, KD 14%. No dedicated page existed for the head term; new blog post.
  "/blog/slab-leak-detection-dallas-fort-worth": {
    title: "Slab Leak Detection in DFW: Signs, Tests & Costs",
    description:
      "Slab leak detection in Dallas-Fort Worth: the warning signs, the free water meter test, and how professionals pinpoint a leak under concrete without tearing up your floor. Call 1-844-397-8298."
  },
  // New 2026-11-27 -- "plumber toilet repair" 4,400/mo, KD 6%. No dedicated page existed for the head term; new blog post.
  "/blog/toilet-repair-dallas-fort-worth": {
    title: "Toilet Repair in DFW: Diagnose It Before You Call",
    description:
      "Toilet repair in Dallas-Fort Worth: a running toilet, a weak flush, a leak at the base, or a clog that will not clear — what causes each, what you can fix, and when to call a plumber. 1-844-397-8298."
  },
  // New 2026-11-27 -- "storm drain cleaning services" 4,400/mo, KD 5%. No dedicated page existed for the head term; new blog post.
  "/blog/storm-drain-cleaning-dallas-fort-worth": {
    title: "Storm Drain Cleaning in DFW: Before the Next Storm",
    description:
      "Storm drain cleaning in Dallas-Fort Worth: yard drains, catch basins, and area drains — what clogs them, how they are cleaned, and when to book before the next big storm. Call 1-844-397-8298."
  },
  // Batch #1 (2026-12-07, D-11): the blog shared the service page's exact
  // title. Retitled to informational intent -- signs, safety steps, who to
  // call -- so the service page owns "gas leak detection" and the blog
  // answers the question. The blogPosts.ts title (H1) was retitled the same way.
  "/blog/gas-leak-detection-dallas-fort-worth": {
    title: "Gas Leak in DFW: Signs, Safety Steps & Who to Call",
    description:
      "Smell gas in Dallas-Fort Worth? The signs of a gas leak, the safety steps to take first, and who to call — 911 and Atmos Energy first."
  },
  // New 2026-11-27 -- "sewer line repair quote" GSC pos 3.9, 389 impr, 0 clicks. No dedicated page existed for the query; new blog post (complements the cost calculator).
  "/blog/sewer-line-repair-quote-dallas-fort-worth": {
    title: "Sewer Line Repair Quote in DFW: Read & Compare",
    description:
      "Sewer line repair quote in Dallas-Fort Worth: what a quote should include line by line, how to compare quotes, and the red flags that mean walk away. Get the price before work starts: 1-844-397-8298."
  },
  // New 2026-11-27 -- "commercial water heater repair" 1,900/mo, KD 5%. No dedicated page existed for the head term; new blog post.
  "/blog/commercial-water-heater-repair-dallas-fort-worth": {
    title: "Commercial Water Heater Repair in DFW: Downtime",
    description:
      "Commercial water heater repair in Dallas-Fort Worth: restaurants, offices, apartments, and gyms — the common failures, what downtime costs, and how to get a local licensed plumber fast. Call 1-844-397-8298."
  },

  // Batch #1 (2026-12-07, D-01): this Dec 3 blog post outranked the
  // water-heater service page because it matched "emergency water heater
  // repair" in title AND H1 while the service page's H1 missed the phrase.
  // De-optimised to informational intent -- what breaks, what it costs --
  // with the exact money phrase out of the title and H1, and a call-out at
  // the top of the post linking to the service page. The blogPosts.ts title
  // (H1) was retitled the same way. The service page is the winner.
  "/blog/emergency-water-heater-repair-dallas-fort-worth": {
    title: "Water Heater Repair in DFW: What Breaks, What It Costs",
    description:
      "Water heater repair in Dallas-Fort Worth: what breaks, what it costs, and when to call — no hot water, leaks, and gas smells explained. Call 1-844-397-8298."
  },

  // L-11 (Batch C-ML, 2026-12-02): the post was retitled in blogPosts.ts
  // (title no longer carries the "near-me" phrasing) and the slug is pinned
  // there, so the URL is unchanged and no redirect is needed. This override
  // now carries only the hand-written meta description.
  "/blog/emergency-plumber-near-me-open-now-before-help-arrives": {
    title: "Emergency Plumber Near Me in DFW — Open Now",
    description:
      "Emergency plumber near you in DFW? Shut off water, then call 1-844-397-8298. Free referral to a local plumbing company, day or night."
  },

  // Batch #1 (2026-12-07, D-05): page-1/edge snippet fixes for the 3-month
  // GSC pages at positions 1-20 with 0 clicks. Titles stay as the templates
  // set them (Task197's hub titles are deliberate); only the descriptions
  // are rewritten, phone-first and query-led, except Mansfield, whose title
  // did not lead with the query "emergency drain cleaning".
  // Batch #4 (2026-12-07, A-PH-2): description-only combo pushes. Dallas
  // 24-hour combo front-loads "dallas tx emergency plumber" (260/mo, KD 14%);
  // its title stays "24 Hour Plumber in Dallas, TX: Nights & Weekends"
  // (already the "24 hour plumber dallas" page). Austin 24-hour combo is
  // meta-only by design — the meta supports the 24-hour service page rather
  // than competing with it (cannibalisation-sensitive combo).
  "/cities/dallas/24-hour-emergency-plumber": {
    title: "24 Hour Plumber in Dallas — Call Now, Nights Too",
    description:
      "Need a 24 hour plumber in Dallas for a leak or backup? Call 1-844-397-8298. Free referral to a local plumbing company, nights and weekends."
  },
  "/cities/austin/24-hour-emergency-plumber": {
    title: "Emergency Plumber in Austin, TX | 24 Hour Help",
    description:
      "Emergency plumber in Austin, TX for burst pipes, leaks and sewer backups, nights and weekends. Free referral: call 1-844-397-8298."
  },
  "/cities/mansfield/emergency-drain-cleaning": {
    title: "Emergency Drain Cleaning in Mansfield, TX | 24/7",
    description:
      "Emergency drain cleaning in Mansfield, TX for sewage backups and main-line clogs. Free referral: call 1-844-397-8298, day or night."
  },
  "/cities/carrollton": {
    title: "Emergency Plumber in Carrollton, TX: 24/7 Help",
    description:
      "Emergency plumber in Carrollton, TX: 24/7 help for leaks, burst pipes, sewer backups and drain cleaning. Call 1-844-397-8298 — no form to fill in."
  },
  "/cities/richardson": {
    title: "Emergency Plumber in Richardson, TX: 24/7 Help",
    description:
      "Emergency plumber in Richardson, TX for drain backups, leaks and water heater failures. Free referral service — call 1-844-397-8298."
  },
  "/cities/frisco": {
    title: "Emergency Plumber in Frisco, TX: 24/7 Help",
    description:
      "Emergency plumber in Frisco, TX for tankless failures, leaks and backups. Free referral service — call 1-844-397-8298, day or night."
  },
  "/cities/garland": {
    title: "Emergency Plumber in Garland, TX: 24/7 Help",
    description:
      "Emergency plumber in Garland, TX for water heater failures, drain backups and burst pipes. Free referral service — call 1-844-397-8298."
  },
  // CTR audit 2026-12-16 (STAGED, not pushed). GSC 3 months to 2026-12-03
  // unless noted; near-me excluded. Referral wording only; no price, review
  // or licence claim. Titles <= 60 chars, descriptions <= 158 chars.
  // /services: "24 hour plumber dallas" pos ~6, 351 impr, 0% CTR (known,
  // Dec 2026); "emergency plumbing services" 851 @ 10.8, 0 clicks (3m).
  // 22 Dec 2026 preview CTR test B1 (14-day read; preview recommends first).
  // GSC 13th 28 Dec 2026 single-variable CTR test: /services 0 clicks /
  // 1,878 imp / pos 7.47 (28d to 26 Dec). DESCRIPTION ONLY changed;
  // title unchanged. Read 14 days, judge clicks/CTR at pos 4-15.
  "/services": {
    title: "Plumbing Services in Dallas-Fort Worth | PlumbingHands",
    description:
      "Emergency plumbing services in DFW: compare drain, sewer, water heater and 24-hour help, then call 1-844-397-8298. Free referral, not a plumbing company."
  },
  // 4,077 impr / 0% / pos 12.1 (page); "emergency plumber mckinney" 874 @ 16.0.
  "/cities/mckinney": {
    title: "Emergency Plumber in McKinney, TX: 24/7 Help",
    description:
      "Emergency plumber in McKinney, TX for leaking water heaters, burst pipes and sewer backups. Free referral service — call 1-844-397-8298."
  },
  // 2,618 impr / 0% / pos 11.8 (page).
  "/cities/lewisville": {
    title: "Emergency Plumber in Lewisville, TX: 24/7 Help",
    description:
      "Emergency plumber in Lewisville, TX: 24/7 help for burst pipes, drain cleaning, sewer backups and overflowing toilets. Call 1-844-397-8298."
  },
  // 2,402 impr / 0.1% / pos 12.6 (page).
  "/cities/denton": {
    title: "Emergency Plumber in Denton, TX: 24/7 Help",
    description:
      "Emergency plumber in Denton, TX: 24/7 help for active leaks, backed-up drains, sewer backups and water heater failures. Call 1-844-397-8298."
  },
  // CTR batch 2, premium lane A (STAGED 2026-12-16, not pushed). Next
  // top-impression pages not in batch 1 (PR #85). GSC 3 months to
  // 2026-12-03; near-me excluded. Referral wording only; no licence
  // claim, no price figure, no review. Titles <= 60, descriptions <= 158.
  // Combo pages are meta-only by design (template title "24 Hour Plumber
  // in {city}, TX: Nights & Weekends" kept) to avoid duplicating the
  // city-hub titles fixed in batch 1.
  // 4,391 impr / 0% / pos 20.8 (page).
  "/cities/houston/24-hour-emergency-plumber": {
    title: "24 Hour Plumber in Houston, TX | Emergency Help",
    description:
      "24 hour plumber in Houston, TX for leaks, burst pipes and sewer backups, nights and weekends. Free referral: call 1-844-397-8298."
  },
  // 3,030 impr / 0% / pos 23.2 (page); "emergency plumber fort worth tx"
  // 679 @ 19.5, "emergency plumbing fort worth tx" 543 @ 19.5.
  "/cities/fort-worth/24-hour-emergency-plumber": {
    title: "Emergency Plumber in Fort Worth, TX | 24 Hour",
    description:
      "Emergency plumber in Fort Worth, TX for leaks, burst pipes and sewer backups, day or night. Free referral: call 1-844-397-8298."
  },
  // 2,908 impr / 0.1% / pos 25.1 (page).
  "/cities/san-antonio/24-hour-emergency-plumber": {
    title: "Emergency Plumber in San Antonio | 24 Hour Help",
    description:
      "Emergency plumber in San Antonio, TX for leaks, burst pipes and sewer backups, day or night. Free referral: call 1-844-397-8298."
  },
  // 1,942 impr / 0% / pos 29.6 (page); "emergency plumber plano tx" 484 @ 23.3.
  // 17 Dec GSC 3mo: 2,387 impr / 0 clk / pos 34.63; "emergency plumber plano" 555 @ 16.17.
  "/cities/plano/24-hour-emergency-plumber": {
    title: "Emergency Plumber in Plano, TX | 24 Hour Help",
    description:
      "Emergency plumber in Plano, TX: 24 hour help for leaks, burst pipes and sewer backups. Free referral: call 1-844-397-8298, nights and weekends."
  },
  // 1,903 impr / 0% / pos 28.2 (page); McKinney TX variants 402+397+374 impr.
  // 17 Dec GSC 3mo: 1,655 impr / 0 clk / pos 28.66; "emergency plumber mckinney tx" 867 @ 22.33.
  "/cities/mckinney/24-hour-emergency-plumber": {
    title: "Emergency Plumber in McKinney, TX | 24 Hour",
    description:
      "Emergency plumber in McKinney, TX: 24 hour help for leaks, burst pipes and sewer backups. Free referral: call 1-844-397-8298, nights and weekends."
  },
  // 1,817 impr / 0% / pos 33.5 (page); "burst pipe repair cost" 452 @ 30.7.
  // Meta only; live title already query-led. No price figure in snippet.
  "/cost-guides/burst-pipe-emergency-cost-guide": {
    title: "Burst Pipe Repair Cost Guide for DFW Homes",
    description:
      "Burst pipe repair cost depends on location, access and timing. See the drivers, then call 1-844-397-8298. Free referral service."
  },
  // 1,756 impr / 0% / pos 43.9 (page). Template title had no emergency
  // or plumber query term and the meta had no phone or referral wording.
  "/cities": {
    title: "Emergency Plumber Service Areas in Texas",
    description:
      "Browse Texas service areas across DFW, Houston, Austin and San Antonio. Free referral service: call 1-844-397-8298 for a local plumber."
  },
  // Low-rank premium lane5 (16 Dec 2026): trenchless quote CTR.
  "/cost-guides/sewer-line-repair-trenchless-cost": {
    title: "Trenchless Sewer Repair Quote in DFW — Cost Guide",
    description:
      "Get a trenchless sewer repair quote in DFW: lining vs bursting and what drives cost. Call 1-844-397-8298 - free referral to a local company."
  },
  // 17 Dec GSC 3mo low-rank premium batch: arlington24 1,949/0/pos30.28,
  // frisco24 1,013/0/pos29.27, carrollton24 695/0/pos31.00,
  // mansfield drain 3,132/0/0%/pos9.53 (page-1 CTR failure).
  "/cities/arlington/24-hour-emergency-plumber": {
    title: "Emergency Plumber in Arlington, TX | 24 Hour",
    description:
      "Emergency plumber in Arlington, TX: 24 hour help for burst pipes, slab leaks and sewer backups. Free referral: call 1-844-397-8298."
  },
  "/cities/frisco/24-hour-emergency-plumber": {
    title: "Emergency Plumber in Frisco, TX | 24 Hour Help",
    description:
      "Emergency plumber in Frisco, TX: 24 hour help for PEX leaks, tankless failures and backups. Free referral: call 1-844-397-8298."
  },
  "/cities/carrollton/24-hour-emergency-plumber": {
    title: "Emergency Plumber in Carrollton, TX | 24 Hour",
    description:
      "Emergency plumber in Carrollton, TX: 24 hour help for slab leaks, burst pipes and backups. Free referral: call 1-844-397-8298."
  },
  // 18 Dec GSC 3mo: 2,075 impr / 9 clk / 0.43% CTR / pos 24.36.
  "/tools/repipe-cost-calculator": {
    title: "Whole-House Repipe Cost Calculator — Free Referral",
    description:
      "Whole-house repipe cost calculator for DFW homes: PEX vs copper scope factors, no obligation. Free referral service — call 1-844-397-8298."
  },
  // 18 Dec evening low-rank staging.
  "/cities/irving": {
    title: "Emergency Plumber in Irving, TX: 24/7 Help",
    description:
      "Emergency plumber in Irving, TX for drain backups, leaks and water heater failures. Free referral service — call 1-844-397-8298."
  },
  // 18 Dec evening low-rank staging.
  "/cities/san-marcos": {
    title: "Emergency Plumber in San Marcos, TX: 24/7 Help",
    description:
      "Emergency plumber in San Marcos, TX for drain backups, leaks and burst pipes. Free referral service — call 1-844-397-8298."
  },
  // 18 Dec evening low-rank staging.
  "/services/emergency-drain-cleaning": {
    title: "Emergency Drain Cleaning in DFW: 24/7 Help",
    description:
      "Emergency drain cleaning in DFW for clogged drains and sewer backups, hydrojet or snake. Free referral service — call 1-844-397-8298."
  },
  "/guides/dfw-emergency-plumbing-costs": {
    title: "Emergency Plumber Cost in DFW: Free Referral Guide",
    description:
      "Emergency plumber cost in Dallas-Fort Worth explained: call-out, after-hours and quote drivers. Free referral: call 1-844-397-8298."
  },
  "/blog/can-homeowners-legally-do-their-own-plumbing-in-texas": {
    title: "Can Texas Homeowners Do Their Own Plumbing?",
    description:
      "Texas homeowner plumbing rules in plain terms: permits, scope limits and when to call a pro. Free referral: call 1-844-397-8298."
  },
  "/guides/dfw-water-shutoff-freeze-checklist": {
    title: "DFW Water Shutoff & Freeze Checklist for Homeowners",
    description:
      "Find, test and photograph your main shutoff before a DFW freeze. Hose bibs, attic pipes, burst steps. Free referral: call 1-844-397-8298."
  },
};
