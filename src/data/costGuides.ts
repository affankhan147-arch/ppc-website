export type CostGuide = {
  slug: string;
  title: string;
  seoTitle?: string;
  seoDescription?: string;
  directAnswer: string;
  rangeGuidance: string;
  factors: string[];
  questionsToAsk: string[];
  relatedServiceSlug: string;
  relatedProblemSlugs: string[];
};

// Task208 (2026-10-08): "emergency-plumbing-cost-dfw" was removed here and 301'd to
// /guides/dfw-emergency-plumbing-costs (next.config.mjs). GSC showed both pages splitting
// "emergency plumber cost / rates / call-out fee" queries; the guide has the real price table.
export const costGuides: CostGuide[] = [
  {
    slug: "drain-cleaning-cost-dfw",
    title: "Drain cleaning cost in Dallas-Fort Worth",
    seoTitle: "Drain & Sewer Line Cleaning Cost in DFW",
    seoDescription: "What drain and sewer line cleaning costs in Dallas-Fort Worth depends on: one fixture vs. the main line, cable vs. hydro equipment, camera inspection, and timing.",
    directAnswer: "How much does drain cleaning cost? It depends on whether the clog is in one fixture, a shared branch line, or the main sewer line, plus whether it's an emergency same-day call, along with the equipment and access needed.",
    rangeGuidance: "A simple fixture clog is usually different from a main line issue, and emergency drain cleaning cost or 24 hour drain cleaning cost can run higher than a scheduled visit. Costs can change if camera inspection, heavy equipment, repeat blockage diagnosis, or after-hours service is needed.",
    factors: ["fixture versus main line", "cable or hydro equipment", "camera inspection", "repeat clogs", "same-day timing", "cleanout access"],
    questionsToAsk: ["Is the quote for one fixture or the main line?", "What equipment is included?", "Is camera inspection separate?", "What happens if the clog returns quickly?"],
    relatedServiceSlug: "emergency-drain-cleaning",
    relatedProblemSlugs: ["kitchen-sink-backing-up", "bathtub-drain-backing-up", "washing-machine-drain-backing-up"]
  },
  {
    slug: "sewer-line-clog-cost-guide",
    title: "Sewer line clog cost guide",
    directAnswer: "Sewer line clog cost varies because clearing the blockage, inspecting the cause, and handling contaminated backup can be separate steps.",
    rangeGuidance: "Main line work can cost more than a basic fixture clog because access, line length, roots, cleanout condition, and inspection needs matter. Cleanup is often separate from plumbing work.",
    factors: ["backup size", "main line access", "root intrusion", "cleanup needs", "inspection needs", "line depth or condition"],
    questionsToAsk: ["Is this main line clearing or fixture drain cleaning?", "Is camera inspection included?", "What if roots or a broken line are found?", "Is cleanup part of the plumbing visit?"],
    relatedServiceSlug: "main-sewer-line-clog",
    relatedProblemSlugs: ["main-sewer-line-signs", "outdoor-cleanout-overflowing", "water-backing-up-in-shower-and-toilet"]
  },
  {
    slug: "water-heater-emergency-cost-guide",
    title: "Water Heater Repair Cost in Dallas-Fort Worth",
    seoTitle: "Water Heater Repair Cost in DFW: Repair vs Replace",
    seoDescription: "Water heater repair cost in DFW: what drives the bill when a heater fails -- a repairable part, a leaking connection or a failed tank. Questions to ask before you approve the work.",
    directAnswer: "Water heater repair cost in Dallas-Fort Worth depends on whether the problem is a repairable part, a leaking connection, a failed tank, or a full replacement. Plumbing Hands is a referral service; the matched local provider confirms the price before work starts. A no-hot-water call that turns out to be a thermostat or igniter is a very different bill from a tank that is leaking from the bottom.",
    rangeGuidance: "Age, capacity, fuel type, access, code requirements, and whether the tank is actively leaking all affect cost. Confirm repair versus replacement options before approving work.",
    factors: ["tank age", "leak source", "part availability", "replacement size", "fuel type", "code requirements"],
    questionsToAsk: ["Is the tank itself leaking?", "Can the issue be repaired safely?", "What size and type is being priced?", "Are code upgrades or disposal separate?"],
    relatedServiceSlug: "water-heater-emergency",
    relatedProblemSlugs: ["water-heater-leaking-emergency", "no-hot-water-emergency"]
  },
  {
    slug: "burst-pipe-emergency-cost-guide",
    title: "Burst pipe repair cost guide",
    seoTitle: "Burst Pipe Repair Cost: What It Costs to Fix a Burst Pipe",
    seoDescription: "Burst pipe repair cost in DFW: about $125 to $2,500+ for one damaged section. Where it broke, wall or slab access and after-hours timing set the price.",
    // Keyword overhaul (2026-11-15): "burst pipe repair cost" 344 impressions, "cost of repairing a burst pipe" 93,
    // "cost to fix burst pipe" 79 (GSC 3 months, positions 44-56). The answer now states the range up front; it is the
    // same sourced range used in /guides/dfw-emergency-plumbing-costs (HomeAdvisor and other published cost data).
    directAnswer: "Fixing one burst section of pipe in Dallas-Fort Worth commonly costs about $125 to $2,500 or more. Burst pipe repair cost depends mostly on two things. Where did the pipe break? How hard is it to reach? A split line under a sink is a small job. So is a break in an open garage wall. A break behind finished drywall costs far more. So does a break above a ceiling, or under a slab. The plumber must open the surface, then close it up again. Pipe material also moves the price. So do running water and after-hours timing.",
    rangeGuidance: "Visible pipe repairs are different from leaks hidden behind drywall, under slab, or above ceilings. Water mitigation, drywall, and restoration may be separate from plumbing repair.",
    factors: ["pipe location", "material", "access", "water shutoff", "surface repair coordination", "after-hours timing"],
    questionsToAsk: ["Is water fully shut off?", "What access is needed?", "Is restoration included or separate?", "What caused the break if known?"],
    relatedServiceSlug: "burst-pipe-emergency",
    relatedProblemSlugs: ["burst-pipe-first-steps", "ceiling-leak-from-plumbing"]
  },
  {
    slug: "emergency-leak-repair-cost-dfw",
    title: "Emergency leak repair cost in Dallas-Fort Worth",
    directAnswer: "Emergency leak repair cost depends on whether water is still running, where the leak is, what has to be opened to reach it, and whether a failed shutoff valve also needs replacing.",
    rangeGuidance: "A visible supply-line leak, a failed shutoff valve, a ceiling leak, and a hidden wall or slab leak can involve different diagnosis and access work. Restoration, drying, drywall, and flooring are usually separate from plumbing repair.",
    factors: ["active water status", "shutoff valve condition", "leak location", "wall or ceiling access", "pipe material", "after-hours timing"],
    questionsToAsk: ["Can the water be isolated safely?", "Is leak access included or separate?", "Is this a temporary stop or a permanent repair?", "What restoration work is outside the plumbing scope?"],
    relatedServiceSlug: "water-leak-repair",
    relatedProblemSlugs: ["water-shutoff-valve-will-not-close", "ceiling-leak-from-plumbing", "burst-pipe-first-steps"]
  },
  {
    slug: "tankless-water-heater-installation-cost",
    title: "Tankless water heater installation cost",
    directAnswer: "Tankless water heater installation cost depends heavily on whether it's a direct swap for an existing tankless unit or a conversion from a tank system, since a conversion often requires gas line upsizing, new venting, and electrical work that a like-for-like swap does not.",
    rangeGuidance: "A straightforward tankless-to-tankless replacement is usually simpler than a tank-to-tankless conversion. Unit capacity (GPM), gas versus electric, venting changes, gas line sizing, and old tank removal or disposal all affect the final cost -- ask which of these apply to your home before comparing quotes.",
    factors: ["tank-to-tankless conversion vs. direct swap", "unit capacity (GPM) needed for household size", "gas line upsizing", "new venting requirements", "electrical requirements for electric units", "old tank removal and disposal", "permit and code compliance"],
    questionsToAsk: ["Is this a direct swap or a conversion from a tank?", "What GPM size is being quoted for my household?", "Does the gas line need to be upsized?", "Is a permit included, and who pulls it?", "Is removal and disposal of the old unit included?"],
    relatedServiceSlug: "water-heater-emergency",
    relatedProblemSlugs: ["no-hot-water-emergency", "water-heater-leaking-emergency"]
  },
  // B3-PH-7 (2026-12-07): new cost guide for "hydro jetting cost" --
  // the 10 differentiated hubs (B3-PH-1) already link this slug, and the
  // hydro-jetting service page auto-links it via relatedServiceSlug.
  // Range reuses the published national range already on the hydro-jetting
  // service page: roughly $350-$600 for a standard residential visit.
  {
    slug: "hydro-jetting-cost-dfw",
    title: "Hydro jetting cost in Dallas-Fort Worth",
    seoTitle: "Hydro Jetting Cost in DFW: What a Hydro Jetting Job Runs",
    seoDescription: "Hydro jetting a DFW sewer line runs roughly $350-$600 for a standard residential visit. Call {phone} for hydro jetting help in Dallas-Fort Worth.",
    directAnswer: "Hydro jetting a Dallas-Fort Worth sewer or drain line runs roughly $350 to $600 for a standard residential visit, based on the published national range for the service. The final price depends on cleanout access, line length and condition, how bad the blockage is, and whether a camera inspection is included before and after the jetting.",
    rangeGuidance: "A straightforward hydro jetting visit on an accessible cleanout with a single blockage sits at the low end of the range. A job that needs a camera inspection first, a long or heavily scaled line, live oak roots, or a line with no accessible cleanout costs more, because the crew spends more time on setup, access, and verification. Ask the provider to say whether the quoted price includes the camera inspection and the post-jetting camera check, because those are the two items most often billed separately. Jetting is the right call when the same drain keeps clogging after snaking, or several fixtures slow at once -- a snake only punches a hole through the blockage, while jetting scours the full inside wall of the pipe.",
    factors: ["cleanout access -- an accessible cleanout is cheaper than digging or pulling a toilet", "line length and condition", "blockage severity -- grease, scale, or tree roots", "whether a camera inspection is included before and after", "whether the line needs a second pass", "after-hours timing"],
    questionsToAsk: ["Is a camera inspection included before and after the jetting?", "Is the cleanout accessible, or will access work add to the bill?", "How many passes are included in the quoted price?", "Will you show me the post-jetting camera footage?", "Is the quote for the whole line or per foot?"],
    relatedServiceSlug: "hydro-jetting",
    relatedProblemSlugs: ["kitchen-sink-backing-up", "bathtub-drain-backing-up", "washing-machine-drain-backing-up"]
  },
  {
    // Batch #4 (2026-12-07, B-PH-4): "sewer line repair trenchless"
    // (6,600/mo, Low, SD 7 — Ubersuggest). Every figure comes from the
    // sewer-line calculator's own FAQs (lining $135-$150/linear ft, bursting
    // $150-$190, traditional excavation $50-$250) — nothing invented.
    // Keyword Planner volume check still pending (Planner blocked on the
    // payments profile). relatedServiceSlug "sewer-line-repair" makes the
    // service page and its city combos link this guide automatically.
    slug: "sewer-line-repair-trenchless-cost",
    title: "Trenchless sewer line repair cost in Dallas-Fort Worth",
    seoTitle: "Trenchless Sewer Line Repair Cost in DFW",
    seoDescription: "Trenchless sewer line repair cost in DFW: lining $135–$150 per linear foot, bursting $150–$190. When trenchless works — and when it does not.",
    directAnswer: "Trenchless sewer line repair in Dallas-Fort Worth commonly costs about $135 to $190 per linear foot. The method sets the price. Pipe lining runs about $135-$150 per linear foot. Pipe bursting runs about $150-$190. Traditional excavation runs $50-$250 per linear foot. Depth, access, and yard restoration move that price. Trenchless avoids the yard-restoration cost that digging adds. But it only works when the pipe has not fully collapsed. It also fails with significant bellies. A sewer camera inspection confirms both points.",
    rangeGuidance: "The method sets most of the range, but length, depth, access, and the pipe's condition matter too. A short, shallow, easily reached section can cost less by excavation than by trenchless — the saving disappears once yard restoration is added. Lining and bursting both need a camera inspection first, and a collapsed or badly bellied section rules out trenchless for that stretch. Confirm what the quote includes — inspection, cleaning, access, repair, reconnections, restoration, permits and a final camera check — before comparing prices.",
    factors: ["method -- lining vs. bursting vs. traditional excavation", "line length", "pipe condition -- collapsed or bellied sections rule out trenchless", "depth and access", "yard restoration avoided by trenchless", "camera inspection before quoting"],
    questionsToAsk: ["Is my line a candidate for trenchless, or does it need excavation?", "Is the quote per linear foot, and for which method?", "Does the price include the camera inspection?", "What happens if the line is collapsed or bellied once work starts?"],
    relatedServiceSlug: "sewer-line-repair",
    relatedProblemSlugs: ["main-sewer-line-signs", "outdoor-cleanout-overflowing", "water-backing-up-in-shower-and-toilet"]
  }
];


