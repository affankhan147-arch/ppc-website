import type { PageEnhancement } from "./pageEnhancements";

// Grand Prairie content-gap fix (Batch 16). Grand Prairie already has 2 of
// 10 services covered directly in pageEnhancements.ts (24-hour-emergency-
// plumber, emergency-drain-cleaning) - facts below extend that existing
// content to the other 8 previously-thin services, with no new statistics
// invented. Facts reused from the existing entries:
// - Grand Prairie sits partly within the Trinity River and Johnson Creek
//   floodplain zones, meaning heavy-storm groundwater pressure is a genuine
//   factor here, distinct from typical clay-soil movement alone
// - The city's rapid growth spans several distinct plumbing-material
//   generations rather than one dominant construction era
// - Blackland Prairie clay soil contributes to slab leak risk
// - Cast-iron drain lines from the 1950s-1970s era are common in older
//   sections of the city
// Note: cityServiceEnhancementsDFWAdditional.ts also has grand-prairie/24-
// hour-emergency-plumber and grand-prairie/emergency-drain-cleaning entries,
// but the literal entries in pageEnhancements.ts win in the merge order and
// are what's actually live - those (read above) are the source of facts here.

export const grandPrairieExpansionCityServiceEnhancements: Record<string, PageEnhancement> = {
  "grand-prairie/burst-pipe-emergency": {
    decisionTitle: "Burst Pipe Emergencies in Grand Prairie",
    decisionIntro:
      "Because Grand Prairie's rapid growth spans several distinct plumbing-material generations, burst pipes here can stem from very different causes depending on your neighborhood's construction era: aging pipe corrosion in older sections, or newer fitting failures combined with Blackland Prairie clay-soil movement in more recently developed areas.",
    decisionItems: [
      "Mention your home's approximate construction era when requesting service",
      "Older neighborhoods should suspect aging pipe corrosion first",
      "Newer construction should suspect a fitting failure combined with clay-soil movement",
      "Document damage promptly for insurance purposes regardless of construction era",
    ],
    providerTitle: "What a Grand Prairie Plumber Checks First",
    providerItems: [
      "Pipe material and corrosion level appropriate to the home's construction era",
      "Clay-soil-related slab stress contributing to the failure",
      "Whether the property is in a floodplain-adjacent area with added groundwater factors",
      "Water shutoff and immediate damage mitigation",
    ],
    safetyTitle: "Burst Pipe Safety",
    safetyItems: [
      "Shut off the main water supply immediately",
      "Turn off electricity to any affected areas near standing water",
      "Document damage with photos before cleanup for insurance claims",
    ],
  },
};

// Grand Prairie city-overview enhancement (cityPageEnhancements entry, Batch #3).
// Wiring: add as the "grand-prairie" entry of cityPageEnhancements in
// src/data/pageEnhancements.ts. Facts reused from this file's combo
// enhancements and the Grand Prairie citySearchAnswers entry -- no new statistics.
export const grandPrairieCityPageEnhancement: PageEnhancement = {
  decisionTitle: "Grand Prairie emergency plumbing: storm water or a broken line?",
  decisionIntro:
    "Parts of Grand Prairie sit in or near the Trinity River and Johnson Creek floodplains, on the same expansive clay found across DFW. Heavy storms can push groundwater into cracked or older sewer lines and overload them, so drains that back up only when it pours usually mean the pipe itself is letting water in. The city's rapid growth spans several distinct plumbing-material generations -- cast-iron drain lines from the 1950s-1970s are common in older sections -- so the home's era matters as much as the symptom.",
  decisionItems: [
    "Drains that back up only when it pours usually mean storm groundwater entering a cracked sewer line",
    "Ask for a camera inspection once the line is clear, so you know whether the pipe itself is letting water in",
    "Older sections commonly have 1950s-1970s cast iron drain lines -- roots and corrosion, not grease, are the usual cause",
    "The home's construction era matters: several material generations exist across the city, and each fails differently",
    "Clay soil movement can shift lines -- say whether the problem started after heavy rain or a dry spell",
  ],
  providerTitle: "What a Grand Prairie plumber checks first",
  providerItems: [
    "Whether the backup follows heavy rain -- storm groundwater entering cracked lines near the floodplains",
    "Cast-iron drain line condition in older 1950s-1970s sections",
    "Camera findings before recommending repair -- the pipe's condition decides the fix",
    "Whether the home's pipe material matches its construction era",
    "Cleanout access -- older sections may have buried or missing cleanouts",
  ],
  safetyTitle: "When it can't wait until morning in Grand Prairie",
  safetyItems: [
    "Sewage coming up into a tub, shower, or floor drain, especially during or after a storm",
    "Water you cannot shut off, or water reaching outlets or the electrical panel",
    "A yard that stays soggy or a meter that keeps moving with every fixture off",
    "A burst pipe after a hard freeze -- check attic, garage, and exterior-wall pipes first",
  ],
  preventionTitle: "Grand Prairie-specific prevention notes",
  preventionItems: [
    "If backups only happen when it pours, get a camera inspection while the ground is dry -- it shows whether the pipe is letting storm water in",
    "In older sections, a camera check every couple of years catches cast-iron deterioration before it becomes a backup",
    "Know where the cleanout is -- older homes sometimes have it buried, and finding it during an emergency wastes time",
    "After a big storm, watch the lowest drains first; they show a sewer problem before the rest of the house does",
  ],
  extraFaqs: [
    {
      question: "My Grand Prairie home is near Johnson Creek. Does that change what the plumber does?",
      answer:
        "Yes -- homes near the Trinity River and Johnson Creek floodplains can see higher groundwater during big storms, and that water can seep into cracked or older sewer lines and overload them. Tell the plumber the home is near the floodplain and whether the backup only happens when it pours: that points to a camera inspection of the line itself rather than another round of snaking.",
    },
    {
      question: "How do I know what pipe material my Grand Prairie home has?",
      answer:
        "It follows the construction era: older sections commonly have cast-iron drain lines from the 1950s-1970s, while the city's rapid growth means several material generations exist side by side. If you know the build decade, say it when you call -- cast iron, clay, and PVC each fail differently, and the fix follows the material.",
    },
    {
      question: "My Grand Prairie drains are fine in dry weather but slow after storms. What is that?",
      answer:
        "That pattern usually means groundwater is getting into a cracked or older sewer line when the water table rises -- the line can handle normal flow but not the extra storm water. A camera inspection once the line is clear shows where water is entering; snaking alone will not fix it, because the pipe itself is the problem.",
    },
  ],
  extraLinks: [
    { label: "24-hour emergency plumber in Grand Prairie", href: "/cities/grand-prairie/24-hour-emergency-plumber" },
    { label: "Sewer backup help in Grand Prairie", href: "/cities/grand-prairie/sewer-backup-help" },
    { label: "Hydro jetting cost in DFW", href: "/cost-guides/hydro-jetting-cost-dfw" },
  ],
};
