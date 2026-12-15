import type { PageEnhancement } from "./pageEnhancements";

// McKinney content-gap fix (Batch 8). Facts reused from mckinney/24-hour-emergency-plumber
// and mckinney/emergency-drain-cleaning (already live): McKinney combines a historic
// downtown core (older homes, original supply lines, older sewer laterals prone to root
// intrusion from mature trees) with rapid 2000s-2020s suburban growth similar to Frisco
// (PEX fittings, new-construction settling, PVC lines less prone to root intrusion,
// construction-debris-driven backups, builder warranty relevance). No new statistics
// invented.

export const mckinneyExpansionCityServiceEnhancements: Record<string, PageEnhancement> = {
  "mckinney/burst-pipe-emergency": {
    decisionTitle: "Burst Pipe Emergencies in McKinney's Old and New Neighborhoods",
    decisionIntro:
      "Historic downtown McKinney homes with original supply lines face burst-pipe risk from decades of aging and corrosion, while McKinney's newer subdivisions, built in the same growth wave as Frisco, more often see PEX fitting failures tied to new-construction settling in homes under a few years old.",
    decisionItems: [
      "Older downtown homes should suspect aging supply line corrosion first",
      "Newer subdivision homes under 5 years old should suspect a PEX fitting or joint failure from settling",
      "Builder warranty may cover plumbing defects in newer subdivision homes",
      "Mention your home's approximate age and neighborhood when requesting service",
    ],
    providerTitle: "What a McKinney Plumber Checks First",
    providerItems: [
      "Original supply line corrosion in historic downtown-era homes",
      "PEX manifold and fitting integrity in newer subdivision homes",
      "Whether settling-related stress caused a joint failure in newer construction",
      "Water shutoff and immediate damage mitigation regardless of neighborhood",
    ],
    safetyTitle: "Burst Pipe Safety",
    safetyItems: [
      "Shut off the main water supply immediately",
      "Turn off electricity to any affected areas near standing water",
      "Document damage with photos before cleanup for warranty or insurance claims",
    ],
    extraLinks: [
      { label: "24-hour emergency plumber in McKinney", href: "/cities/mckinney/24-hour-emergency-plumber" },
      { label: "Slab leak repair cost calculator", href: "/tools/slab-leak-repair-cost-calculator" },
      { label: "Emergency plumber cost in DFW: what changes the price", href: "/guides/dfw-emergency-plumbing-costs" },
    ],
  },
};
