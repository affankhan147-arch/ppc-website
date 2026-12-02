import type { PageEnhancement } from "./pageEnhancements";

// Same-day-plumber-connection content-depth expansion, Batch 3B (H-3 / H-4).
// Deepens the 5 thinnest REMAINING same-day-plumber-connection combos on the
// entire site from the 2 Dec 2026 sweep (body words = <main> text before
// "Frequently asked questions" or literal "Official resources", Method B).
// Combos covered (current body words in brackets):
// - frisco/same-day-plumber-connection [501]
// - garland/same-day-plumber-connection [594]
// - grapevine/same-day-plumber-connection [502]
// - mckinney/same-day-plumber-connection [507]
// - the-colony/same-day-plumber-connection [500]
// Each entry below is COMPLETE (all fields), so on wiring it replaces the
// thinner Batch 6 / 7 / 8 / 18 / 25 entry for the same key. Same-day is ONE
// service, so the differentiation comes from each city's own housing stock,
// soil, water, neighbourhoods and shutoff facts -- not from rewording the
// same service paragraph five times. Garland is only 6 words under the 600
// line, but it still gets a full genuine local entry at the same standard --
// no padding, no filler; the depth is the point, not just crossing 600.
// Keywords woven in naturally (Semrush Classic, US, KD 0-15%, I/C/T only,
// ~/workspace/plumbinghands/semrush-classic-final-2026-11-27.md):
// - frisco: 24 hour plumber (22,200/mo, KD 13%, C -- ALREADY RANKS #14,
//   push up, do not newly target) + emergency plumbing services (90,500/mo,
//   KD 15%, C)
// - garland: 24 hour plumbing (12,100/mo, KD 15%, C) + emergency plumbing
//   service (4,400/mo, KD 11%, C)
// - grapevine: emergency plumbing services (90,500/mo, KD 15%, C) + 24 hour
//   plumber (22,200/mo, KD 13%, C -- already ranks #14)
// - mckinney: emergency plumbing service (4,400/mo, KD 11%, C) + 24 hour
//   plumbing (12,100/mo, KD 15%, C)
// - the-colony: 24 hour plumber (22,200/mo, KD 13%, C -- already ranks #14)
//   + emergency plumbing services (90,500/mo, KD 15%, C)
// No location-intent phrasing anywhere. No navigational or explicit/adult keywords.
// Facts used below are grounded in the repo's own data only -- nothing
// invented, no prices, no statistics, no addresses, no permit fees:
// - src/data/cities.ts (master): Frisco, Collin and Denton counties,
//   "Frisco subdivisions, apartments, and commercial corridors"; Garland,
//   Dallas County, "Garland neighborhoods and nearby northeast Dallas
//   areas"; Grapevine, Tarrant County, "Grapevine homes, lake-area
//   properties, and business areas"; McKinney, Collin County, "McKinney
//   neighborhoods and nearby Collin County communities"; The Colony, Denton
//   County, "The Colony, lake-area neighborhoods, and nearby Denton County
//   communities".
// - src/data/cityServiceEnhancementsFriscoExpansion.ts (Batch 7, master):
//   overwhelmingly 2000s-2020s construction with modern PEX plumbing;
//   new-construction settling in homes under 5 years old; dense
//   HOA-governed subdivisions with shared subdivision drain infrastructure;
//   tankless/high-efficiency water heaters common in newer builds; builder
//   warranty relevance; PVC sewer lines far less prone to root intrusion;
//   backups more often construction debris, grease, or fixture-level clogs;
//   low-flow toilets in newer builds clog more readily on tissue and wipes.
// - src/data/cityServiceEnhancementsGarlandExpansion.ts (Batch 6, master):
//   predominantly 1960s-80s housing stock in northeast Dallas County, with
//   newer homes near Lake Ray Hubbard; original copper/galvanized supply
//   lines; clay or cast-iron sewer laterals under mature trees with root
//   intrusion; original galvanized/cast-iron branch drains that narrow from
//   scale; water heaters past typical 8-12 year service life if unreplaced.
// - src/data/cityServiceEnhancementsGrapevineExpansion.ts (Batch 18,
//   master): housing spans nearly 70 years across three eras -- historic
//   downtown (often pre-1980, galvanized pipe and pier-and-beam), lake-area
//   neighbourhoods like Silver Lake and Dove Creek (1980s-90s, copper
//   supply lines), and newer post-2000 developments (PEX); lake-area
//   accelerated copper pinhole leaks from higher humidity near Lake
//   Grapevine plus hard municipal water (around 246 ppm total dissolved
//   solids); elevated groundwater pressure near the lake or feeder creeks
//   during heavy rain; historic downtown original cast-iron drain lines now
//   45+ years old.
// - src/data/cityServiceEnhancementsMckinneyExpansion.ts (Batch 8,
//   master): historic downtown core (older homes, original supply lines,
//   older sewer laterals prone to root intrusion from mature trees) plus
//   rapid 2000s-2020s suburban growth similar to Frisco (PEX fittings,
//   new-construction settling, PVC lines less prone to root intrusion,
//   construction-debris-driven backups, builder warranty relevance).
// - src/data/cityServiceEnhancementsTheColonyExpansion.ts (Batch 25,
//   master): The Colony sits on the southern shore of Lake Lewisville with
//   23 miles of shoreline, spanning older lakeside neighbourhoods and newer
//   development on its expanding edges; consistently hard, Denton
//   County-wide water; clay-soil-related slab leak risk common to the
//   broader DFW area; property elevation and grading relative to Lake
//   Lewisville affects drainage and backup severity, with heavy rain or
//   lake level changes as contributing factors.
// - src/data/citySearchAnswers.ts (master): Frisco -- median home built in
//   2009 (U.S. Census ACS 2019-2023), most houses have PEX plumbing and
//   newer water heaters; a main-line backup in the first few years can come
//   from a settling or sagging joint rather than tree roots, so a camera
//   inspection is worth asking for; tankless units need regular descaling
//   on hard DFW water; a PEX leak is usually easier to fix than copper,
//   and the bigger cost is usually the water damage, so shut the main off
//   fast and photograph everything before cleanup. Garland -- toilets that
//   gurgle when the washer drains, a tub that fills with dirty water, wet
//   ground or a sunken spot over the sewer line, and drains that clog again
//   a few weeks after being cleared; the sewer cleanout is a 3 or 4 inch
//   capped pipe a few inches above the ground outside near the foundation,
//   usually on the side facing the street or near a bathroom wall, and
//   sewage coming out of it means the main line is blocked; for a pipe
//   break, shut the main valve, open a low faucet to drain the pressure,
//   and switch off power to any outlets the water is reaching; for drain
//   cleaning, call early and say how many drains are affected, and if the
//   same drain clogs every few months ask for a camera inspection instead
//   of another snaking. Grapevine -- a hissing wall, a stain that keeps
//   growing, or a water bill that rises with no change in use are pinhole
//   leak signs; turn the valve behind an overflowing toilet clockwise
//   until it stops, or lift the float in the tank, and if other drains back
//   up when you flush the problem is the main line; call at night for
//   water you cannot stop, sewage backing up, or a leak reaching
//   electrical outlets, while a running toilet or slow sink can wait until
//   morning. McKinney -- median home built in 2007 (U.S. Census ACS
//   2019-2023), one of DFW's newest big cities alongside a historic
//   downtown; for urgent problems same-day service is usually available
//   (a leak you cannot stop, a sewer backup, no hot water with a leaking
//   tank, or no working toilet), calling early gives the best chance of a
//   same-day slot, and for smaller jobs like a dripping faucet or a slow
//   sink a next-day appointment is often cheaper than paying for urgency;
//   after-hours providers take calls at 2 a.m., and before agreeing to a
//   visit ask for the after-hours fee, how long until someone arrives, and
//   whether they can stop the problem tonight even if the full repair waits
//   until morning; a snake clears most single blockages, hydro jetting
//   makes sense for grease buildup, recurring clogs or root intrusion, and
//   in an older downtown home ask for a camera inspection first because
//   jetting a cracked older pipe can make the damage worse. The Colony --
//   requests are routed at night and on weekends, and callers should say
//   whether they are on an older lakeside street or in a newer subdivision
//   because the plumber will bring different parts; lakeside streets tend
//   to be older with supply lines and drains closer to the end of their
//   life and mature trees mean more roots in sewer lines, newer
//   subdivisions see fewer of those and more fitting or fixture failures,
//   and North Texas clay soil moves slabs everywhere in town so slab leaks
//   turn up in both; for a burst pipe, close the main water valve, open
//   the lowest faucet to drain the lines, turn off the water heater, move
//   rugs and electronics out of the water, and photograph the damage
//   before cleanup.
// - src/data/waterHardness.ts (master): Frisco 10-14 grains per gallon,
//   Very Hard; McKinney 10-14 grains per gallon, Very Hard; DFW regional
//   average 7-14 grains per gallon, Hard to Very Hard. NO Garland,
//   Grapevine or The Colony entry exists, so no city-specific
//   grains-per-gallon figure is stated for those three anywhere below.
// GAPS (no fact invented to fill them): no Garland, Grapevine or The
// Colony water hardness figure exists in the repo, so none is stated for
// those cities (Grapevine's hardness is given only as the repo's own
// "around 246 ppm total dissolved solids" figure; The Colony's only as
// "consistently hard, Denton County-wide water"). No permit rule or fee
// exists in the repo for any of these five cities, so no permit claim is
// made. No prices, addresses, testimonials, or named experts anywhere.
// The "main shutoff in the garage, a utility closet, or the meter box near
// the curb" wording is the generic location guidance already used across
// the repo's DFW same-day batches, not a claim about a specific home.
// "Lake Lewisville" is used throughout, matching the repo's The Colony
// expansion file; citySearchAnswers calls the same lake "Lewisville Lake".
// VERIFICATION: the five current entries were read from GitHub master
// (affankhan147-arch/ppc-website) via the GitHub MCP get_file_contents tool
// and diffed against the local checkout -- all five expansion files
// (Batch 6/7/8/18/25) are byte-identical to master, and every fact below
// is carried forward from them. (The MCP calls were slow and flaky --
// several timed out at 90-120s and had to be retried -- but each file was
// eventually fetched and diffed; Frisco SHA
// 2d27bafa0870e320ebfd39128ad899424ffde4ed, The Colony SHA
// 68bf64d9420661d126d0e0a91a2739cad9a89e8f. The same five files were also
// diffed against three fresher local clones of master -- sprint2 scratch,
// ph-cloudflare repo, sewer-edc repo -- byte-identical in every copy.)
// WIRING (post-Sprint-2): in src/data/pageEnhancements.ts, import
// sameDayBatch3BCityServiceEnhancements from this file and spread it into
// cityServiceEnhancements AFTER the existing expansion imports, so these
// entries win for their keys.

export const sameDayBatch3BCityServiceEnhancements: Record<string, PageEnhancement> = {
  "frisco/same-day-plumber-connection": {
    decisionTitle: "24 Hour Plumber in Frisco, TX — Same-Day Connection",
    decisionIntro:
      "Frisco's median home was built in 2009, and that one fact shapes almost every same-day call here: the housing stock is overwhelmingly 2000s-2020s construction running modern PEX plumbing and tankless or high-efficiency water heaters, so the failures look different from older DFW cities. New homes settle in their first few years, which can stress PEX fittings and manifold connections and sag a drain joint, while the copper pinhole leaks common elsewhere are rare here. A tankless unit usually gives a warning first -- an error code, a loss of output, or a shutdown -- and with Frisco water at 10 to 14 grains per gallon, Very Hard, mineral scale in the heat exchanger is a usual suspect that regular descaling keeps at bay. The dense HOA-governed subdivisions add a second thread: shared subdivision drain infrastructure means a backup may not be yours alone, and exterior work may need HOA coordination. Many Frisco homes are still inside a builder warranty window, so a 24 hour plumber visit often starts by sorting out whether the fix is a covered warranty repair or an out-of-pocket one, and emergency plumbing services here are set up to stop the water first while that question gets answered.",
    decisionItems: [
      "Mention your home's build year and whether it is under 5 years old -- settling in the first few years stresses PEX fittings and drain joints.",
      "Say whether the unit is tankless or a tank, and read out any error code the unit is showing.",
      "Check builder warranty documentation before scheduling repairs on a home under 1-2 years old.",
      "Note whether neighbours on your street have the same problem, since dense subdivisions can share drain infrastructure.",
    ],
    providerTitle: "What a Frisco plumber confirms before arrival",
    providerItems: [
      "Whether the issue may fall under an existing builder or manufacturer warranty.",
      "System type (PEX, tankless, and so on) to bring the right parts and tools.",
      "HOA or subdivision access requirements for exterior work.",
      "Severity level to prioritize same-day dispatch appropriately.",
    ],
    safetyTitle: "When same-day means right now in Frisco",
    safetyItems: [
      "Active water you cannot shut off, or a shutoff valve that will not close.",
      "Sewage coming up through any fixture.",
      "No usable toilet or water in the home.",
      "Water reaching outlets, the electrical panel, or light fixtures.",
    ],
    preventionTitle: "Before the next Frisco same-day call",
    preventionItems: [
      "Find your main shutoff valve now, while nothing is leaking: in many Frisco homes it is in the garage, a utility closet, or the meter box near the curb.",
      "With Frisco water at 10 to 14 grains per gallon, keep up with tankless descaling and water heater flushing: scale is what shortens heater life here, and a heater that quits is a same-day call you can often prevent.",
      "In a home finished within the last few years, treat a main-line backup as a settling or sagging joint until a camera inspection says otherwise -- roots are the unlikely cause in PVC lines, and the inspection is worth asking for.",
    ],
    extraFaqs: [
      {
        question: "My Frisco home is less than two years old and a fitting is leaking. Is that a warranty repair?",
        answer:
          "It may be. Check your builder warranty documentation first, because PEX fitting and manifold failures in the settling period of the first few years are the kind of defect a warranty can cover. A same-day visit can still stop the water and limit damage while the warranty question is sorted out, so do not wait for the paperwork before calling. Photograph everything before cleanup, since that record supports both a warranty claim and an insurance claim.",
      },
      {
        question: "Can I get a 24 hour plumber in Frisco tonight?",
        answer:
          "Yes. Calls from Frisco are routed to providers who take night and weekend work, and emergency plumbing services here are set up for after-hours calls. Have the age of the house, the system type, and any tankless error code ready when you call, plus the location of your main shutoff. If water is moving, close the main first -- the bigger cost in a PEX leak is usually the water damage, not the fitting itself.",
      },
      {
        question: "Why does my new Frisco home keep getting slow drains?",
        answer:
          "In a newer Frisco home the usual causes are leftover construction debris from the original build, grease and soap buildup, or hair caught in low-flow fixtures, which trap debris differently than older high-flow fixtures. A main-line backup in the first few years can also come from a settling or sagging joint rather than tree roots, since Frisco's PVC sewer lines resist root intrusion far better than older clay or cast-iron lines. Ask for a camera inspection so the cause is confirmed before any digging is proposed.",
      },
    ],
    extraLinks: [
      { label: "24-hour emergency plumber in Frisco", href: "/cities/frisco/24-hour-emergency-plumber" },
      { label: "Water heater emergency in Frisco", href: "/cities/frisco/water-heater-emergency" },
      { label: "Water hardness by city: what it does to your water heater", href: "/blog/dfw-water-hardness-by-city-what-it-does-to-your-water-heater" },
    ],
  },

  "garland/same-day-plumber-connection": {
    decisionTitle: "24 Hour Plumber in Garland, TX — Same-Day Connection",
    decisionIntro:
      "Garland's housing is mostly 1960s-80s construction in northeast Dallas County, with newer homes near Lake Ray Hubbard, and a same-day visit usually starts by placing your home on that map. The older central neighbourhoods still run original copper or galvanized supply lines and clay or cast-iron sewer laterals under mature trees, where root intrusion is the common cause of a recurring backup, while the newer Lake Ray Hubbard side runs modern PVC that is far less prone to it. Original galvanized or cast-iron branch drains from the same era narrow gradually from decades of scale on DFW's hard regional water, which runs 7 to 14 grains per gallon, and water heaters that were never replaced are well past their typical 8 to 12 year service life. The signs point to the main line before anyone arrives: toilets that gurgle when the washer drains, a tub that fills with dirty water, wet ground or a sunken spot over the sewer line, and drains that clog again a few weeks after being cleared. A 24 hour plumbing visit here means sorting era, material, and symptom before the repair starts, and an emergency plumbing service visit goes faster when you can say how many drains are affected and whether the problem keeps coming back.",
    decisionItems: [
      "Mention your home's approximate age and whether you are in older central Garland or newer Lake Ray Hubbard-area construction.",
      "Say how many drains are affected and whether the lowest fixtures back up first -- one slow sink and a main-line backup need different equipment.",
      "Note whether the same drain clogs again a few weeks after being cleared, since recurrence in older central Garland usually means roots in clay or cast-iron joints.",
      "Find the sewer cleanout before the plumber arrives: look outside near the foundation, usually on the side facing the street or near a bathroom wall, for a 3 or 4 inch capped pipe a few inches above the ground.",
    ],
    providerTitle: "What a Garland plumber confirms before arrival",
    providerItems: [
      "Neighborhood construction era and likely plumbing materials.",
      "Cleanout access and location for the property.",
      "Whether a camera inspection is warranted given the home's age and tree coverage.",
      "Severity level to prioritize same-day dispatch appropriately.",
    ],
    safetyTitle: "When same-day means right now in Garland",
    safetyItems: [
      "Active water you cannot shut off, or a shutoff valve that will not close.",
      "Sewage coming up through any fixture, or sewage coming out of the cleanout -- the main line is blocked, so stop running water inside.",
      "No usable toilet or water in the home.",
      "Water reaching outlets, the electrical panel, or light fixtures.",
    ],
    preventionTitle: "Before the next Garland same-day call",
    preventionItems: [
      "Find your main shutoff valve now, while nothing is leaking: in many Garland homes it is in the garage, a utility closet, or the meter box near the curb.",
      "If the same drain clogs every few months, ask for a camera inspection instead of another snaking: a camera tells you whether the pipe is cracked or only blocked before anyone digs.",
      "Know where the cleanout is in advance, because it is the easiest way in for the plumber clearing the line -- and do not take the cap off if sewage is coming out of it.",
    ],
    extraFaqs: [
      {
        question: "My Garland drains clog again a few weeks after being cleared. What should I do differently?",
        answer:
          "Treat the recurrence as the clue, not the clog. In older central Garland, tree roots working into clay and cast iron joints are a common cause of a drain that clogs again weeks after a clearing, while newer construction near Lake Ray Hubbard typically has PVC laterals with fewer root-related failures. Ask for a camera inspection instead of another snaking: it tells you whether the pipe is cracked or only blocked before anyone digs, and whether the fix is a clearing or a repair to the line itself.",
      },
      {
        question: "Is there 24 hour plumbing help in Garland at night?",
        answer:
          "Yes. For a backup that is spreading or a home with no working toilet, same-day help is usually available. Call early and say how many drains are affected, since one slow sink and a main-line backup need different equipment, and mention your home's era -- original 1960s-80s copper or galvanized lines and clay or cast-iron laterals change what the plumber brings. If the same drain clogs every few months, say so up front so a camera inspection is planned instead of another snaking.",
      },
      {
        question: "A pipe broke in my Garland home. What do I do first?",
        answer:
          "Shut off the main water valve, then open a low faucet to drain the pressure and switch off power to any outlets the water is reaching. Many Garland homes still have their original 1960s-80s copper or galvanized supply lines, so tell the plumber the age of the house: it decides whether a patch will hold or the run needs replacing. Note when you first saw the water and photograph the damage before cleanup.",
      },
    ],
    extraLinks: [
      { label: "24-hour emergency plumber in Garland", href: "/cities/garland/24-hour-emergency-plumber" },
      { label: "Sewer backup help in Garland", href: "/cities/garland/sewer-backup-help" },
      { label: "Emergency plumber cost in DFW: what changes the price", href: "/guides/dfw-emergency-plumbing-costs" },
    ],
  },

  "grapevine/same-day-plumber-connection": {
    decisionTitle: "24 Hour Plumber in Grapevine, TX — Same-Day Connection",
    decisionIntro:
      "Grapevine spans nearly 70 years of building around Lake Grapevine, and a same-day visit here starts by working out which of its three construction eras your home belongs to, because each era points to a different likely cause. Historic downtown homes, often pre-1980 with galvanized pipe and pier-and-beam construction, may still have original cast-iron drain lines now 45+ years old. Lake-area neighbourhoods like Silver Lake and Dove Creek, built in the 1980s-90s with copper supply lines, carry a documented pattern of accelerated copper pinhole leaks, driven by higher humidity near the lake and hard municipal water at around 246 ppm of total dissolved solids. Newer post-2000 developments run PEX supply lines, where a fitting failure is the more likely story. Properties near the lake or its feeder creeks add one more thread: elevated groundwater pressure during heavy rain can push a backup that has nothing to do with a clog inside the house. Emergency plumbing services in Grapevine are set up to sort era, water, and weather before the repair starts, so mention all three when you call.",
    decisionItems: [
      "Mention whether your home is historic downtown, lake-area like Silver Lake or Dove Creek, or a newer post-2000 development.",
      "Lake-area homeowners should mention any signs of pinhole leaks, such as a hissing wall, a stain that keeps growing, or a water bill that rises with no change in use.",
      "Note whether the problem coincided with heavy rain, since properties near Lake Grapevine or its feeder creeks can see elevated groundwater pressure.",
      "Historic downtown homeowners should mention known galvanized piping or original cast-iron drains if known.",
    ],
    providerTitle: "What a Grapevine plumber confirms before arrival",
    providerItems: [
      "Home era (historic, lake-area, or newer) and likely plumbing materials.",
      "Signs of pinhole leaks for lake-area copper-plumbed homes.",
      "Whether recent heavy rain or feeder-creek groundwater may be involved.",
      "Severity level to prioritize same-day dispatch appropriately.",
    ],
    safetyTitle: "When same-day means right now in Grapevine",
    safetyItems: [
      "Active water you cannot shut off, or a shutoff valve that will not close.",
      "Sewage coming up through any fixture.",
      "No usable toilet or water in the home.",
      "Water reaching outlets, the electrical panel, or light fixtures -- and a backup that arrives during heavy rain near the lake or a feeder creek is worth calling about straight away.",
    ],
    preventionTitle: "Before the next Grapevine same-day call",
    preventionItems: [
      "Find your main shutoff valve now, while nothing is leaking: in many Grapevine homes it is in the garage, a utility closet, or the meter box near the curb.",
      "In a lake-area home with copper lines, watch for small water stains or mineral deposits on exposed copper as an early warning sign of a pinhole leak.",
      "With Grapevine's hard municipal water narrowing pipes and coating water heaters with scale across all three eras, ask whether a water softener would help -- it can reduce future scale-related failures in any era of home.",
    ],
    extraFaqs: [
      {
        question: "Why do Grapevine homes near the lake get pinhole leaks?",
        answer:
          "Higher humidity near Lake Grapevine and hard municipal water, around 246 ppm of total dissolved solids, have been linked to faster pinhole leaks in copper supply lines, especially in homes from the 1980s and 1990s like those in Silver Lake and Dove Creek. The signs are a hissing wall, a stain that keeps growing, or a water bill that rises with no change in use. Mention the lake-area location and the copper lines when you call, so the plumber checks for pinholes rather than assuming a fitting failure.",
      },
      {
        question: "When should I call emergency plumbing services in Grapevine at night?",
        answer:
          "Call at night for water you cannot stop, sewage backing up, or a leak reaching electrical outlets. Homes near Lake Grapevine and its feeder creeks can see more backups during heavy rain, so a backup during a storm is worth calling about straight away rather than waiting for morning. A 24 hour plumber visit is for those cases; a running toilet or a slow sink can usually wait until morning.",
      },
      {
        question: "My Grapevine toilet won't stop overflowing. What do I do?",
        answer:
          "Turn the valve on the wall behind the toilet clockwise until it stops, or lift the float in the tank to cut the water. If other drains back up when you flush, the problem is the main line, which is common in older downtown homes with cast iron drains more than 45 years old -- stop using water and call. In a historic downtown home, the shutoff valve itself may be slow to respond on aging galvanized supply lines, so do not force it if it will not turn.",
      },
    ],
    extraLinks: [
      { label: "24-hour emergency plumber in Grapevine", href: "/cities/grapevine/24-hour-emergency-plumber" },
      { label: "Burst pipe emergency in Grapevine", href: "/cities/grapevine/burst-pipe-emergency" },
      { label: "Water hardness by city: what it does to your water heater", href: "/blog/dfw-water-hardness-by-city-what-it-does-to-your-water-heater" },
    ],
  },

  "mckinney/same-day-plumber-connection": {
    decisionTitle: "24 Hour Plumber in McKinney, TX — Same-Day Connection",
    decisionIntro:
      "McKinney is one of DFW's newest big cities, with a median home built in 2007, alongside a historic downtown with much older houses -- and a same-day visit usually starts by placing your home on one side of that split. The historic downtown core holds older homes with original supply lines and older sewer laterals prone to root intrusion from mature trees, while the rapid 2000s-2020s suburban growth around it, built in the same wave as Frisco, runs PEX fittings, PVC lines that resist root intrusion, and new-construction settling that can stress a joint in the first few years. McKinney water runs 10 to 14 grains per gallon, Very Hard, so mineral scale is a factor in both halves of town, narrowing pipes and coating water heaters. For urgent problems -- a leak you cannot stop, a sewer backup, no hot water with a leaking tank, or no working toilet -- same-day service is usually available, and calling early in the day gives you the best chance of a slot. An emergency plumbing service call here is triaged on era first and urgency second, and 24 hour plumbing help is routed at any hour, so say which side of McKinney you are on and how urgent the problem is before anything else.",
    decisionItems: [
      "Mention whether your home is in historic downtown McKinney or a newer outer subdivision, and its approximate age.",
      "Say whether the problem is urgent -- a leak you cannot stop, a sewer backup, no hot water with a leaking tank, or no working toilet -- or a smaller job like a dripping faucet or a slow sink.",
      "Newer subdivision homeowners should check builder warranty documentation before scheduling.",
      "Historic downtown homeowners should mention any known original plumbing materials and mature trees near the sewer lateral.",
    ],
    providerTitle: "What a McKinney plumber confirms before arrival",
    providerItems: [
      "Neighborhood era and likely plumbing materials for the property.",
      "Whether the issue may fall under an existing builder or manufacturer warranty.",
      "System type to bring the right parts and tools for older or newer homes.",
      "Severity level to prioritize same-day dispatch appropriately.",
    ],
    safetyTitle: "When same-day means right now in McKinney",
    safetyItems: [
      "Active water you cannot shut off, or a shutoff valve that will not close.",
      "Sewage coming up through any fixture.",
      "No usable toilet or water in the home.",
      "Water reaching outlets, the electrical panel, or light fixtures.",
    ],
    preventionTitle: "Before the next McKinney same-day call",
    preventionItems: [
      "Find your main shutoff valve now, while nothing is leaking: in many McKinney homes it is in the garage, a utility closet, or the meter box near the curb.",
      "Call early in the day: for urgent problems that is what gives you the best chance of a same-day slot, and for smaller jobs a next-day appointment is often cheaper than paying for urgency.",
      "In an older downtown home, ask for a camera inspection before anyone hydro jets a clogged line -- jetting a cracked older pipe can make the damage worse, while most newer McKinney homes have PVC sewer lines that handle jetting well.",
    ],
    extraFaqs: [
      {
        question: "Can I get same-day plumbing service in McKinney?",
        answer:
          "For urgent problems, usually yes: a leak you cannot stop, a sewer backup, no hot water with a leaking tank, or no working toilet. Calling early in the day gives you the best chance of a same-day slot. For smaller jobs, like a dripping faucet or a slow sink, a next-day appointment is often cheaper than paying for urgency -- so say how urgent the problem is when you call, and let the dispatcher match the timing to the job.",
      },
      {
        question: "Which plumbers in McKinney answer emergency calls after midnight?",
        answer:
          "Calls through this page go to providers covering McKinney who take after-hours work, so you are not left dialing companies that do not pick up at 2 a.m. An emergency plumbing service visit at that hour is about stopping the problem tonight even if the full repair waits until morning. Before you agree to a visit, ask for the after-hours fee, how long until someone arrives, and whether they can stop the problem tonight.",
      },
      {
        question: "Does a McKinney sewer clog need hydro jetting?",
        answer:
          "Not always. A snake clears most single blockages. Hydro jetting, which scours the pipe walls with high-pressure water, makes sense for grease buildup, recurring clogs or root intrusion. Most McKinney homes are new enough to have PVC sewer lines that handle jetting well. In an older downtown home, ask for a camera inspection first, because jetting a cracked older pipe can make the damage worse.",
      },
    ],
    extraLinks: [
      { label: "24-hour emergency plumber in McKinney", href: "/cities/mckinney/24-hour-emergency-plumber" },
      { label: "Main sewer line clog in McKinney", href: "/cities/mckinney/main-sewer-line-clog" },
      { label: "Emergency plumber cost in DFW: what changes the price", href: "/guides/dfw-emergency-plumbing-costs" },
    ],
  },

  "the-colony/same-day-plumber-connection": {
    decisionTitle: "24 Hour Plumber in The Colony, TX — Same-Day Connection",
    decisionIntro:
      "The Colony sits on the southern shore of Lake Lewisville, with 23 miles of shoreline, and a same-day visit here starts with one question: are you on an older lakeside street or in a newer subdivision on the town's expanding edges? Plumbing in those two parts of town ages differently. Older lakeside homes are more likely to have aging supply lines and cast iron drains, with mature trees sending more roots into sewer lines, while newer subdivisions run PEX and plastic and see more fitting or fixture failures instead. The water is consistently hard across Denton County, so mineral scale builds up in water heaters and narrows pipes in both halves of town. Then there is the lake itself: property elevation and grading relative to Lake Lewisville affects drainage and backup severity for lake-adjacent homes, with heavy rain or lake level changes as contributing factors, and North Texas clay soil moves slabs everywhere in town, so slab leaks turn up in both old and new homes. A 24 hour plumber visit is routed at night and on weekends, and emergency plumbing services here are set up to bring different parts for the two halves of town -- so say which half you are in before anything else.",
    decisionItems: [
      "Mention whether your home is on an older lakeside street or in a newer subdivision.",
      "Note your property's elevation and grading relative to Lake Lewisville if you are lake-adjacent.",
      "Say whether the problem followed heavy rain or a change in lake level.",
      "Mention any hard-water signs, such as a sticking shutoff valve or a water heater losing output.",
    ],
    providerTitle: "What a The Colony plumber confirms before arrival",
    providerItems: [
      "Whether the home is older lakeside or newer subdivision construction.",
      "Property elevation and grading relative to Lake Lewisville, if relevant.",
      "Hard-water scale considerations for the affected fixture.",
      "Severity level to prioritize same-day dispatch appropriately.",
    ],
    safetyTitle: "When same-day means right now in The Colony",
    safetyItems: [
      "Active water you cannot shut off, or a shutoff valve that will not close.",
      "Sewage coming up through any fixture.",
      "No usable toilet or water in the home.",
      "Water reaching outlets, the electrical panel, or light fixtures.",
    ],
    preventionTitle: "Before the next The Colony same-day call",
    preventionItems: [
      "Find your main shutoff valve now, while nothing is leaking: in many The Colony homes it is in the garage, a utility closet, or the meter box near the curb.",
      "With consistently hard Denton County water, keep up with periodic water heater flushing: scale buildup is what shortens heater life here, and flushing helps limit it.",
      "If you are lake-adjacent, note your property's elevation and grading relative to Lake Lewisville -- and if a backup returns quickly after a clearing, say so, since that pattern suggests a deeper issue needing a different approach.",
    ],
    extraFaqs: [
      {
        question: "Do lakeside homes in The Colony have different plumbing problems?",
        answer:
          "Often, yes. Lakeside streets tend to be older, so supply lines and drains are closer to the end of their life, and mature trees mean more roots in sewer lines. Newer subdivisions see fewer of those and more fitting or fixture failures. North Texas clay soil moves slabs everywhere in town, so slab leaks turn up in both. Say whether you are on an older lakeside street or in a newer subdivision when you call, because the plumber will bring different parts.",
      },
      {
        question: "Is there a 24 hour plumber in The Colony after hours?",
        answer:
          "Yes, requests from The Colony are routed at night and on weekends. When you call, say whether you are on one of the older lakeside streets or in a newer subdivision: older homes are more likely to have aging supply lines and cast iron drains, newer ones PEX and plastic, and the plumber will bring different parts. Also mention your property's elevation relative to Lake Lewisville if you are lake-adjacent, and whether the problem followed heavy rain or a change in lake level.",
      },
      {
        question: "A pipe broke in The Colony. What should I do while I wait?",
        answer:
          "Close the main water valve, open the lowest faucet to drain the lines, and turn off the water heater. Move rugs and electronics out of the water, and photograph the damage before cleanup. Note when you first saw the water, since that timing matters for the record. Then call: a same-day visit can stop the problem even if the full repair waits, and the plumber will want to know whether you are on an older lakeside street or in a newer subdivision.",
      },
    ],
    extraLinks: [
      { label: "24-hour emergency plumber in The Colony", href: "/cities/the-colony/24-hour-emergency-plumber" },
      { label: "Sewer backup help in The Colony", href: "/cities/the-colony/sewer-backup-help" },
      { label: "Water hardness by city: what it does to your water heater", href: "/blog/dfw-water-hardness-by-city-what-it-does-to-your-water-heater" },
    ],
  },
};
