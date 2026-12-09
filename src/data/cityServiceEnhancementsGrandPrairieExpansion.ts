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
  "grand-prairie/main-sewer-line-clog": {
    decisionTitle: "Main Sewer Line Clogs in Grand Prairie",
    decisionIntro:
      "A main sewer line clog in Grand Prairie can involve groundwater infiltration during heavy storms in Trinity River or Johnson Creek floodplain-adjacent properties, cast-iron pipe deterioration in older 1950s-1970s neighborhoods, or construction debris in the city's newer growth areas.",
    decisionItems: [
      "Mention whether your property is near the Trinity River or Johnson Creek floodplain",
      "Describe whether the issue coincided with recent heavy rain",
      "Older 1950s-1970s neighborhoods should consider cast-iron pipe deterioration",
      "A camera inspection confirms the exact cause before any digging is proposed",
    ],
    providerTitle: "What a Grand Prairie Plumber Checks First",
    providerItems: [
      "Groundwater infiltration likelihood given floodplain proximity",
      "Cast-iron drain line condition in older neighborhoods",
      "Construction-era-appropriate pipe material given the city's varied growth pattern",
      "Camera inspection findings before recommending repair",
    ],
    safetyTitle: "Sewage Backup Safety",
    safetyItems: [
      "Stop using water in the home until the line is cleared",
      "Avoid contact with backed-up wastewater",
      "Ventilate the area if sewer gas odor is present",
    ],
  },
  "grand-prairie/water-heater-emergency": {
    decisionTitle: "Water Heater Emergencies in Grand Prairie",
    decisionIntro:
      "Because Grand Prairie's rapid growth spans several distinct plumbing-material generations, water heater age and expected failure patterns vary significantly by neighborhood era, with older 1950s-1970s homes more likely dealing with an aging unit than newer construction.",
    decisionItems: [
      "Mention your home's approximate construction era when requesting service",
      "Older 1950s-1970s homes should consider the water heater's overall age first",
      "Newer construction homes should check for tankless error codes if applicable",
      "Reduced hot water output or inconsistent temperature often points to an aging tank",
    ],
    providerTitle: "What a Grand Prairie Plumber Checks First",
    providerItems: [
      "Tank age and corrosion appropriate to the home's construction era",
      "Sediment buildup common in aging tank units from older neighborhoods",
      "Tankless error codes in newer construction where applicable",
      "Venting and ignition condition appropriate to the unit type",
    ],
    safetyTitle: "Water Heater Safety",
    safetyItems: [
      "Shut off gas or electric supply if you smell gas or see sparking",
      "Don't attempt to relight a tankless unit's ignition system yourself",
      "Watch for scalding water from a malfunctioning thermostat",
    ],
  },
  "grand-prairie/toilet-overflow-emergency": {
    decisionTitle: "Toilet Overflow Emergencies in Grand Prairie",
    decisionIntro:
      "In Grand Prairie properties near the Trinity River or Johnson Creek floodplain, elevated groundwater pressure during heavy storms can occasionally push into the sewer system and show up as a toilet overflowing without an obvious clog, which calls for different handling than a standard fixture-level blockage.",
    decisionItems: [
      "Note whether the overflow happened during or shortly after heavy rainfall",
      "Floodplain-adjacent properties with no visible clog may be experiencing groundwater pressure effects",
      "Older 1950s-1970s homes should check original supply line and shutoff valve condition",
      "Multiple fixtures overflowing at once points to a broader line issue, not just the toilet",
    ],
    providerTitle: "What a Grand Prairie Plumber Checks First",
    providerItems: [
      "Whether the overflow coincides with heavy rainfall and floodplain-related groundwater pressure",
      "Shutoff valve condition on older supply lines",
      "Fixture-level clog versus broader line issue",
      "Backflow prevention status for properties with repeated storm-related issues",
    ],
    safetyTitle: "Overflow Safety",
    safetyItems: [
      "Shut off the toilet's supply valve immediately to stop the overflow",
      "Avoid flushing again until the cause is identified",
      "Clean up standing water promptly to prevent flooring damage",
    ],
  },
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
  "grand-prairie/sewer-backup-help": {
    decisionTitle: "Sewer Backup Help for Grand Prairie Homeowners",
    decisionIntro:
      "Sewer backups in Grand Prairie's Trinity River and Johnson Creek floodplain-adjacent properties often relate to groundwater infiltration during heavy storms, while older neighborhoods with cast-iron drain lines from the 1950s-1970s era face material deterioration risk regardless of weather.",
    decisionItems: [
      "Floodplain-adjacent properties should consider groundwater infiltration first, especially after heavy rain",
      "Older 1950s-1970s neighborhoods should consider cast-iron pipe deterioration",
      "A backup that recurs after storms suggests infiltration rather than a standard blockage",
      "A camera inspection identifies the exact cause before repairs are proposed",
    ],
    providerTitle: "What a Grand Prairie Plumber Checks First",
    providerItems: [
      "Groundwater infiltration likelihood given floodplain proximity",
      "Cast-iron drain line deterioration in older neighborhoods",
      "Whether backflow prevention is warranted for repeated storm-related backups",
      "Root intrusion likelihood in mature, established areas",
    ],
    safetyTitle: "Sewage Backup Safety",
    safetyItems: [
      "Avoid using water in the home until the backup is cleared",
      "Stay away from contact with backed-up wastewater",
      "Ventilate the area if sewer gas odor is present",
    ],
  },
  "grand-prairie/commercial-emergency-plumbing": {
    decisionTitle: "Commercial Emergency Plumbing in Grand Prairie",
    decisionIntro:
      "Grand Prairie's commercial properties span the same varied construction eras as its housing stock, with older buildings needing aging-infrastructure assessment and floodplain-adjacent commercial properties near the Trinity River or Johnson Creek facing added groundwater-related risk during heavy storms.",
    decisionItems: [
      "Older commercial buildings should have aging supply and drain lines assessed periodically",
      "Floodplain-adjacent commercial properties should consider backflow prevention given storm-related risk",
      "Newer commercial buildouts may have warranty coverage worth checking",
      "Multi-tenant buildings may need property management coordination before access",
    ],
    providerTitle: "What a Grand Prairie Commercial Plumber Checks First",
    providerItems: [
      "Aging supply and drain line condition in older commercial buildings",
      "Backflow prevention status for floodplain-adjacent properties",
      "Contractor warranty status for newer commercial buildouts",
      "Backflow prevention and code compliance appropriate to the building's age",
    ],
    safetyTitle: "Commercial Plumbing Safety",
    safetyItems: [
      "Shut off water to the affected fixture or area to limit damage",
      "Post appropriate signage to keep customers or employees away from hazards",
      "Document the issue for property management or insurance records",
    ],
  },
  "grand-prairie/same-day-plumber-connection": {
    decisionTitle: "Same-Day Plumber Connection for Grand Prairie Homeowners",
    decisionIntro:
      "Because Grand Prairie spans several distinct plumbing-material generations and includes floodplain-adjacent zones near the Trinity River and Johnson Creek, a same-day plumber visit often starts by identifying your neighborhood's construction era and flood-zone proximity so the right diagnostic approach is ready.",
    decisionItems: [
      "Mention your home's approximate construction era when requesting service",
      "Note whether your property is near the Trinity River or Johnson Creek floodplain",
      "Describe whether recent heavy rain coincided with the issue",
      "Same-day scheduling helps limit water damage while these details are sorted out",
    ],
    providerTitle: "What a Grand Prairie Plumber Confirms Before Arrival",
    providerItems: [
      "Neighborhood construction era and likely plumbing materials",
      "Floodplain proximity and recent storm activity",
      "Whether backflow prevention is already in place",
      "Severity level to prioritize same-day dispatch appropriately",
    ],
    safetyTitle: "While You Wait",
    safetyItems: [
      "Shut off water to the affected fixture if safe to do so",
      "Keep documentation and photos ready for any insurance claim",
      "Avoid using the affected fixture until the plumber arrives",
    ],
  },
  "grand-prairie/sink-and-shower-drain-backup": {
    decisionTitle: "Sink and Shower Drain Backups in Grand Prairie",
    decisionIntro:
      "In Grand Prairie's older 1950s-1970s neighborhoods, sink and shower drain backups often relate to aging cast-iron fixture drains, while newer construction and floodplain-adjacent properties can see additional factors like construction debris or storm-related groundwater effects.",
    decisionItems: [
      "Older 1950s-1970s homes should consider aging cast-iron fixture drain material as a factor",
      "Newer construction homes should rule out leftover construction debris first",
      "Floodplain-adjacent properties should note whether issues coincide with heavy rain",
      "A slow drain that worsens over days usually means a building clog, not a sudden blockage",
    ],
    providerTitle: "What a Grand Prairie Plumber Checks First",
    providerItems: [
      "Aging cast-iron fixture drain material in older 1950s-1970s homes",
      "Construction debris in drains of recently built or renovated homes",
      "Storm-related groundwater effects in floodplain-adjacent properties",
      "Whether the issue is isolated to one fixture or affects multiple drains",
    ],
    safetyTitle: "Drain Backup Safety",
    safetyItems: [
      "Avoid chemical drain cleaners, which can damage aging pipe materials and newer fittings alike",
      "Stop using the affected fixture until the clog is cleared",
      "Watch for water damage under sinks or around shower bases",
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
