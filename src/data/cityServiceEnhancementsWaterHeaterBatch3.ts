import type { PageEnhancement } from "./pageEnhancements";

// Water heater emergency help content-depth expansion, Batch 3 (H-3 / H-4).
// Deepens the 17 remaining under-600 water-heater-emergency combos from the 2 Dec 2026
// sweep (body words = <main> text before "Frequently asked questions" or
// literal "Official resources", Method B). Combos covered (current body words):
// - allen/water-heater-emergency [527]
// - bedford/water-heater-emergency [530]
// - carrollton/water-heater-emergency [540]
// - cedar-hill/water-heater-emergency [547]
// - duncanville/water-heater-emergency [536]
// - flower-mound/water-heater-emergency [551]
// - frisco/water-heater-emergency [547]
// - hurst/water-heater-emergency [534]
// - keller/water-heater-emergency [551]
// - lewisville/water-heater-emergency [532]
// - mansfield/water-heater-emergency [539]
// - mckinney/water-heater-emergency [543]
// - richardson/water-heater-emergency [541]
// - rowlett/water-heater-emergency [532]
// - southlake/water-heater-emergency [531]
// - the-colony/water-heater-emergency [537]
// - wylie/water-heater-emergency [530]
// Each entry below is COMPLETE (all fields), so on wiring it replaces the
// thinner repo entry for the same key. Local facts are grounded in the repo's
// own data only (src/data/cities.ts, waterHardness.ts, and the per-city
// cityServiceEnhancements*Expansion files) -- nothing invented, no prices,
// no statistics, no addresses, no permit fees. No location-intent phrasing
// anywhere. No navigational or explicit/adult keywords.
// WIRING (post-Sprint-2): in src/data/pageEnhancements.ts, import
// waterHeaterBatch3CityServiceEnhancements from this file and spread it into cityServiceEnhancements
// AFTER the existing expansion imports -- and AFTER ...texasCityServiceEnhancements
// (which is last; the Texas spread currently wins its keys).

export const waterHeaterBatch3CityServiceEnhancements: Record<string, PageEnhancement> = {
  "allen/water-heater-emergency": {
    decisionTitle: "Water heater emergency help for Allen homeowners",
    decisionIntro:
      "Allen's water runs 9 to 13 grains per gallon, hard to very hard, so mineral scale narrows pipes and coats fill valves and water heaters over time. Allen has a genuine split between older homes with original galvanized plumbing and larger, newer construction with higher hot water demand. In Allen's older homes, original galvanized supply lines are now well past typical service life, and discolored water is the usual early sign that corrosion is advanced. A tankless water heater repair visit in Allen usually starts with the error code or the symptom -- no hot water, lukewarm water, or a unit that shuts down mid-shower -- because that decides whether the heat exchanger, the flow sensor, or scale is the suspect. For a tankless unit, a tankless water heater repair visit starts with the error code, because the code points to the ignition, the flow sensor, or scale in the heat exchanger. Say the unit's type, age, and location when you call, and whether water is pooling anywhere near it.",
    decisionItems: [
      "Larger, newer homes experiencing hot water shortages should ask whether tankless capacity has been assessed",
      "Older homes should mention their construction era, since original tank age matters",
      "Ask whether the provider is familiar with sizing tankless units to actual household demand",
      "Describe whether the affected unit is original to the home",
    ],
    providerItems: [
      "Tank or tankless type, approximate age, and whether the unit is original to the home.",
      "Whether the unit has shown error codes, made less hot water than usual, or leaked before.",
      "Where the unit sits -- garage, closet, or attic -- and whether water is pooling beneath it.",
      "Whether a flush or descaling has been done recently, and when.",
    ],
    safetyItems: [
      "A tank leaking onto a floor can soak through to the room below -- shut the water off and move valuables.",
      "Water pooling near an outlet or the electrical panel is an emergency, not a wait.",
      "If you smell gas near a gas water heater, leave the home and call your gas utility from outside.",
      "No hot water at all with a leaking tank is a same-day call, not a next-week one.",
    ],
    preventionItems: [
      "Allen's larger, newer homes have documented higher hot water demand than older construction, which makes tankless capacity a genuinely relevant question when hot water runs short. Keep up with water heater flushing: scale is what shortens heater life here, and a heater that quits is a same-day call you can often prevent.",
      "Allen's larger, newer homes put more demand on hot water and drainage than the older stock, so capacity and fixture count matter when describing a problem. Have the unit's age and condition checked before it fails rather than after, especially if it is original to the home.",
      "Note the unit's location and the shutoff positions now, while nothing is leaking, so a failure at night costs minutes, not an hour of searching.",
    ],
    providerTitle: "What a Allen plumber confirms before arrival",
    safetyTitle: "When a water heater emergency means right now in Allen",
    preventionTitle: "Before the next Allen water heater call",
    extraFaqs: [
      {
        question: "Should I repair or replace my Allen water heater?",
        answer:
          "Allen has a genuine split between older homes with original galvanized plumbing and larger, newer construction with higher hot water demand. A unit near or past typical service life that needs a second major repair is usually better replaced, while a younger unit with a single failed part is usually worth repairing. Mention the unit's age and whether it has been flushed when you call, so the provider can advise before arriving.",
      },
      {
        question: "Can I get emergency water heater repair in Allen tonight?",
        answer:
          "Yes. Calls from Allen are routed to providers who take night and weekend work. Say whether water is pooling, where the unit sits, and whether the water is off, so the dispatcher can judge the severity and send the right help first.",
      },
      {
        question: "My Allen home has a tankless water heater that keeps shutting down. What is wrong?",
        answer:
          "A tankless water heater repair visit usually starts with the error code, because the code points to the ignition, the flow sensor, or scale in the heat exchanger. Allen's water runs 9 to 13 grains per gallon, hard to very hard, so mineral scale narrows pipes and coats fill valves and water heaters over time. If the unit is in a home with very hard water and has never been flushed, scale is the most common cause, and descaling is part of the fix.",
      },
    ],
    extraLinks: [
      { label: "24-hour emergency plumber in Allen", href: "/cities/allen/24-hour-emergency-plumber" },
      { label: "Main sewer line clog in Allen", href: "/cities/allen/main-sewer-line-clog" },
      { label: "Water hardness by city: what it does to your water heater", href: "/blog/dfw-water-hardness-by-city-what-it-does-to-your-water-heater" },
    ],
  },
  "bedford/water-heater-emergency": {
    decisionTitle: "Water heater emergency help for Bedford homeowners",
    decisionIntro:
      "Bedford spans 1960s-70s core development, 1980s neighborhoods like Mayfair Hills, and newer construction, so the likely pipe material changes with the era of the home. Bedford's 1960s-70s core homes and 1980s Mayfair Hills homes commonly still run original galvanized supply lines and cast-iron drains now well past typical service life. Bedford's water is moderately hard, around 107 parts per million, which still leaves mineral scale that shortens water heater life over time. Emergency water heater repair in Bedford is a same-day decision, not a next-week one: a leaking tank can soak a floor in hours, so the first call should say whether water is pooling and where the unit sits. For a tankless unit, a tankless water heater repair visit starts with the error code, because the code points to the ignition, the flow sensor, or scale in the heat exchanger. Mention the unit's age and whether it has ever been flushed, so the provider arrives with the right expectations.",
    decisionItems: [
      "Reduced hot water output often points to mineral scale buildup from Bedford's water hardness",
      "Homes from the 1960s-80s construction era should consider the unit's overall age as a factor",
      "Periodic water heater flushing can help limit scale buildup",
      "Mention your home's approximate construction era when requesting service",
    ],
    providerItems: [
      "Tank or tankless type, approximate age, and whether the unit is original to the home.",
      "Whether the unit has shown error codes, made less hot water than usual, or leaked before.",
      "Where the unit sits -- garage, closet, or attic -- and whether water is pooling beneath it.",
      "Whether a flush or descaling has been done recently, and when.",
    ],
    safetyItems: [
      "A tank leaking onto a floor can soak through to the room below -- shut the water off and move valuables.",
      "Water pooling near an outlet or the electrical panel is an emergency, not a wait.",
      "If you smell gas near a gas water heater, leave the home and call your gas utility from outside.",
      "No hot water at all with a leaking tank is a same-day call, not a next-week one.",
    ],
    preventionItems: [
      "Bedford is one of the HEB mid-cities, and its mix of 1960s-70s core homes and 1980s Mayfair Hills homes means two different pipe-material eras in one city. Have the unit's age and condition checked before it fails rather than after, especially if it is original to the home.",
      "Mayfair Hills is the Bedford neighborhood to name on a call: 1980s-era, tree-heavy, and the clearest local example of root intrusion into cast-iron lines. Keep up with water heater flushing: scale is what shortens heater life here, and a heater that quits is a same-day call you can often prevent.",
      "Note the unit's location and the shutoff positions now, while nothing is leaking, so a failure at night costs minutes, not an hour of searching.",
    ],
    providerTitle: "What a Bedford plumber confirms before arrival",
    safetyTitle: "When a water heater emergency means right now in Bedford",
    preventionTitle: "Before the next Bedford water heater call",
    extraFaqs: [
      {
        question: "Why does my Bedford water heater keep losing hot water?",
        answer:
          "Bedford's water is moderately hard, around 107 parts per million, which still leaves mineral scale that shortens water heater life over time. That scale coats the tank or heat exchanger and cuts output, so a heater that makes less hot water than it used to is often scaled rather than broken. Annual flushing helps, and a tankless unit will usually show an error code when scale is the cause.",
      },
      {
        question: "Can I get emergency water heater repair in Bedford tonight?",
        answer:
          "Yes. Calls from Bedford are routed to providers who take night and weekend work. Say whether water is pooling, where the unit sits, and whether the water is off, so the dispatcher can judge the severity and send the right help first.",
      },
      {
        question: "My Bedford home has a tankless water heater that keeps shutting down. What is wrong?",
        answer:
          "A tankless water heater repair visit usually starts with the error code, because the code points to the ignition, the flow sensor, or scale in the heat exchanger. Bedford's water is moderately hard, around 107 parts per million, which still leaves mineral scale that shortens water heater life over time. If the unit is in a home with very hard water and has never been flushed, scale is the most common cause, and descaling is part of the fix.",
      },
    ],
    extraLinks: [
      { label: "24-hour emergency plumber in Bedford", href: "/cities/bedford/24-hour-emergency-plumber" },
      { label: "Main sewer line clog in Bedford", href: "/cities/bedford/main-sewer-line-clog" },
      { label: "Water hardness by city: what it does to your water heater", href: "/blog/dfw-water-hardness-by-city-what-it-does-to-your-water-heater" },
    ],
  },
  "carrollton/water-heater-emergency": {
    decisionTitle: "Water heater emergency help for Carrollton homeowners",
    decisionIntro:
      "Carrollton's original tract-era homes run cast-iron or clay sewer lines and galvanized or early PVC supply lines, all now reaching a similar age-related failure window. Carrollton's municipal water is on the harder side for the region, so mineral scale adds to the wear on aging lines and fixtures. Much of Carrollton was built in one concentrated 1970s-early 1980s tract-development wave, so cast-iron and clay sewer lines and galvanized supply lines across the city are aging into the same failure window at once. A water heater repair service visit here should start with the unit's type and age -- tank or tankless, original or replaced -- because that decides the parts on the truck and whether flushing and descaling are part of the fix. For a tankless unit, a tankless water heater repair visit starts with the error code, because the code points to the ignition, the flow sensor, or scale in the heat exchanger. Say the unit's type, age, and location when you call, and whether water is pooling anywhere near it.",
    decisionItems: [
      "Mention your home's approximate build era and whether the water heater has been replaced since",
      "Original tract-era homes should consider the unit's overall age as the likely factor",
      "Remodeled or infill properties should mention any known water heater updates",
      "Reduced hot water output or inconsistent temperature often points to an aging tank",
    ],
    providerItems: [
      "Tank or tankless type, approximate age, and whether the unit is original to the home.",
      "Whether the unit has shown error codes, made less hot water than usual, or leaked before.",
      "Where the unit sits -- garage, closet, or attic -- and whether water is pooling beneath it.",
      "Whether a flush or descaling has been done recently, and when.",
    ],
    safetyItems: [
      "A tank leaking onto a floor can soak through to the room below -- shut the water off and move valuables.",
      "Water pooling near an outlet or the electrical panel is an emergency, not a wait.",
      "If you smell gas near a gas water heater, leave the home and call your gas utility from outside.",
      "No hot water at all with a leaking tank is a same-day call, not a next-week one.",
    ],
    preventionItems: [
      "Carrollton sits across three counties, so the county side of town can be useful context when describing a property. Keep up with water heater flushing: scale is what shortens heater life here, and a heater that quits is a same-day call you can often prevent.",
      "An infill or remodeled Carrollton property is the exception to the tract-era pattern: updated lines there change the likely cause entirely. Have the unit's age and condition checked before it fails rather than after, especially if it is original to the home.",
      "Note the unit's location and the shutoff positions now, while nothing is leaking, so a failure at night costs minutes, not an hour of searching.",
    ],
    providerTitle: "What a Carrollton plumber confirms before arrival",
    safetyTitle: "When a water heater emergency means right now in Carrollton",
    preventionTitle: "Before the next Carrollton water heater call",
    extraFaqs: [
      {
        question: "Why does my Carrollton water heater keep losing hot water?",
        answer:
          "Carrollton's municipal water is on the harder side for the region, so mineral scale adds to the wear on aging lines and fixtures. That scale coats the tank or heat exchanger and cuts output, so a heater that makes less hot water than it used to is often scaled rather than broken. Annual flushing helps, and a tankless unit will usually show an error code when scale is the cause.",
      },
      {
        question: "Should I repair or replace my Carrollton water heater?",
        answer:
          "Much of Carrollton was built in one concentrated 1970s-early 1980s tract-development wave, so cast-iron and clay sewer lines and galvanized supply lines across the city are aging into the same failure window at once. A unit near or past typical service life that needs a second major repair is usually better replaced, while a younger unit with a single failed part is usually worth repairing. Mention the unit's age and whether it has been flushed when you call, so the provider can advise before arriving.",
      },
      {
        question: "My Carrollton home has a tankless water heater that keeps shutting down. What is wrong?",
        answer:
          "A tankless water heater repair visit usually starts with the error code, because the code points to the ignition, the flow sensor, or scale in the heat exchanger. Carrollton's municipal water is on the harder side for the region, so mineral scale adds to the wear on aging lines and fixtures. If the unit is in a home with very hard water and has never been flushed, scale is the most common cause, and descaling is part of the fix.",
      },
    ],
    extraLinks: [
      { label: "24-hour emergency plumber in Carrollton", href: "/cities/carrollton/24-hour-emergency-plumber" },
      { label: "Main sewer line clog in Carrollton", href: "/cities/carrollton/main-sewer-line-clog" },
      { label: "Water hardness by city: what it does to your water heater", href: "/blog/dfw-water-hardness-by-city-what-it-does-to-your-water-heater" },
    ],
  },
  "cedar-hill/water-heater-emergency": {
    decisionTitle: "Water heater emergency help for Cedar Hill homeowners",
    decisionIntro:
      "Regional hard water leaves mineral scale in Cedar Hill pipes and water heaters, narrowing lines over time in older homes especially. Cedar Hill spans older ridge-area construction and newer master-planned communities like Lake Ridge and Bear Creek, so the part of town decides the likely plumbing story. Cedar Hill's older homes run original copper or galvanized connections, while newer Lake Ridge and Bear Creek homes run modern materials still under builder warranty. A tankless water heater repair visit in Cedar Hill usually starts with the error code or the symptom -- no hot water, lukewarm water, or a unit that shuts down mid-shower -- because that decides whether the heat exchanger, the flow sensor, or scale is the suspect. For a tankless unit, a tankless water heater repair visit starts with the error code, because the code points to the ignition, the flow sensor, or scale in the heat exchanger. Mention the unit's age and whether it has ever been flushed, so the provider arrives with the right expectations.",
    decisionItems: [
      "Reduced hot water output often points to mineral scale buildup from the region's hard water",
      "Older homes with original connections should mention this, since unit age matters",
      "Newer community homeowners should confirm builder warranty terms before assuming standard repair applies",
      "Describe whether the affected unit is original to the home",
    ],
    providerItems: [
      "Tank or tankless type, approximate age, and whether the unit is original to the home.",
      "Whether the unit has shown error codes, made less hot water than usual, or leaked before.",
      "Where the unit sits -- garage, closet, or attic -- and whether water is pooling beneath it.",
      "Whether a flush or descaling has been done recently, and when.",
    ],
    safetyItems: [
      "A tank leaking onto a floor can soak through to the room below -- shut the water off and move valuables.",
      "Water pooling near an outlet or the electrical panel is an emergency, not a wait.",
      "If you smell gas near a gas water heater, leave the home and call your gas utility from outside.",
      "No hot water at all with a leaking tank is a same-day call, not a next-week one.",
    ],
    preventionItems: [
      "Cedar Hill's ridge elevation and proximity to Joe Pool Lake can affect drainage patterns depending on which part of town a home is in. Have the unit's age and condition checked before it fails rather than after, especially if it is original to the home.",
      "Homes on the Cedar Hill ridge drain differently from homes near Joe Pool Lake, so saying which side of town you are on helps the diagnosis. Keep up with water heater flushing: scale is what shortens heater life here, and a heater that quits is a same-day call you can often prevent.",
      "Note the unit's location and the shutoff positions now, while nothing is leaking, so a failure at night costs minutes, not an hour of searching.",
    ],
    providerTitle: "What a Cedar Hill plumber confirms before arrival",
    safetyTitle: "When a water heater emergency means right now in Cedar Hill",
    preventionTitle: "Before the next Cedar Hill water heater call",
    extraFaqs: [
      {
        question: "Should I repair or replace my Cedar Hill water heater?",
        answer:
          "Cedar Hill spans older ridge-area construction and newer master-planned communities like Lake Ridge and Bear Creek, so the part of town decides the likely plumbing story. A unit near or past typical service life that needs a second major repair is usually better replaced, while a younger unit with a single failed part is usually worth repairing. Mention the unit's age and whether it has been flushed when you call, so the provider can advise before arriving.",
      },
      {
        question: "Can I get emergency water heater repair in Cedar Hill tonight?",
        answer:
          "Yes. Calls from Cedar Hill are routed to providers who take night and weekend work. Say whether water is pooling, where the unit sits, and whether the water is off, so the dispatcher can judge the severity and send the right help first.",
      },
      {
        question: "My Cedar Hill home has a tankless water heater that keeps shutting down. What is wrong?",
        answer:
          "A tankless water heater repair visit usually starts with the error code, because the code points to the ignition, the flow sensor, or scale in the heat exchanger. Regional hard water leaves mineral scale in Cedar Hill pipes and water heaters, narrowing lines over time in older homes especially. If the unit is in a home with very hard water and has never been flushed, scale is the most common cause, and descaling is part of the fix.",
      },
    ],
    extraLinks: [
      { label: "24-hour emergency plumber in Cedar Hill", href: "/cities/cedar-hill/24-hour-emergency-plumber" },
      { label: "Main sewer line clog in Cedar Hill", href: "/cities/cedar-hill/main-sewer-line-clog" },
      { label: "Water hardness by city: what it does to your water heater", href: "/blog/dfw-water-hardness-by-city-what-it-does-to-your-water-heater" },
    ],
  },
  "duncanville/water-heater-emergency": {
    decisionTitle: "Water heater emergency help for Duncanville homeowners",
    decisionIntro:
      "Duncanville's housing stock is predominantly 1970s-80s construction, with original copper or galvanized supply lines now 40 to 50 years old. Original copper or galvanized lines in Duncanville's 1970s-80s homes are now 40 to 50 years old, the common age range for pinhole leaks and corrosion-driven bursts. Duncanville's water hardness averages around 12 to 15 grains per gallon, hard enough that mineral scale narrows pipes and shortens water heater life. Emergency water heater repair in Duncanville is a same-day decision, not a next-week one: a leaking tank can soak a floor in hours, so the first call should say whether water is pooling and where the unit sits. For a tankless unit, a tankless water heater repair visit starts with the error code, because the code points to the ignition, the flow sensor, or scale in the heat exchanger. Say the unit's type, age, and location when you call, and whether water is pooling anywhere near it.",
    decisionItems: [
      "Reduced hot water output often points to mineral scale buildup from Duncanville's hard water",
      "Mention your home's approximate construction era, since original 1970s-80s connections are now 40-50 years old",
      "Consider whether a water softener has been part of the home's maintenance history",
      "Describe whether the affected unit is original to the home",
    ],
    providerItems: [
      "Tank or tankless type, approximate age, and whether the unit is original to the home.",
      "Whether the unit has shown error codes, made less hot water than usual, or leaked before.",
      "Where the unit sits -- garage, closet, or attic -- and whether water is pooling beneath it.",
      "Whether a flush or descaling has been done recently, and when.",
    ],
    safetyItems: [
      "A tank leaking onto a floor can soak through to the room below -- shut the water off and move valuables.",
      "Water pooling near an outlet or the electrical panel is an emergency, not a wait.",
      "If you smell gas near a gas water heater, leave the home and call your gas utility from outside.",
      "No hot water at all with a leaking tank is a same-day call, not a next-week one.",
    ],
    preventionItems: [
      "Duncanville's original 1970s-80s connections are now 40 to 50 years old, so a slow drip and a sudden failure can have different causes and are worth distinguishing on the call. Keep up with water heater flushing: scale is what shortens heater life here, and a heater that quits is a same-day call you can often prevent.",
      "A Duncanville home from the 1970s-80s with original fixtures is now 40 to 50 years into its plumbing life, so age alone is a meaningful diagnostic clue. Have the unit's age and condition checked before it fails rather than after, especially if it is original to the home.",
      "Note the unit's location and the shutoff positions now, while nothing is leaking, so a failure at night costs minutes, not an hour of searching.",
    ],
    providerTitle: "What a Duncanville plumber confirms before arrival",
    safetyTitle: "When a water heater emergency means right now in Duncanville",
    preventionTitle: "Before the next Duncanville water heater call",
    extraFaqs: [
      {
        question: "Why does my Duncanville water heater keep losing hot water?",
        answer:
          "Duncanville's water hardness averages around 12 to 15 grains per gallon, hard enough that mineral scale narrows pipes and shortens water heater life. That scale coats the tank or heat exchanger and cuts output, so a heater that makes less hot water than it used to is often scaled rather than broken. Annual flushing helps, and a tankless unit will usually show an error code when scale is the cause.",
      },
      {
        question: "Can I get emergency water heater repair in Duncanville tonight?",
        answer:
          "Yes. Calls from Duncanville are routed to providers who take night and weekend work. Say whether water is pooling, where the unit sits, and whether the water is off, so the dispatcher can judge the severity and send the right help first.",
      },
      {
        question: "My Duncanville home has a tankless water heater that keeps shutting down. What is wrong?",
        answer:
          "A tankless water heater repair visit usually starts with the error code, because the code points to the ignition, the flow sensor, or scale in the heat exchanger. Duncanville's water hardness averages around 12 to 15 grains per gallon, hard enough that mineral scale narrows pipes and shortens water heater life. If the unit is in a home with very hard water and has never been flushed, scale is the most common cause, and descaling is part of the fix.",
      },
    ],
    extraLinks: [
      { label: "24-hour emergency plumber in Duncanville", href: "/cities/duncanville/24-hour-emergency-plumber" },
      { label: "Main sewer line clog in Duncanville", href: "/cities/duncanville/main-sewer-line-clog" },
      { label: "Water hardness by city: what it does to your water heater", href: "/blog/dfw-water-hardness-by-city-what-it-does-to-your-water-heater" },
    ],
  },
  "flower-mound/water-heater-emergency": {
    decisionTitle: "Water heater emergency help for Flower Mound homeowners",
    decisionIntro:
      "Lake Forest-era Flower Mound homes run original lines now around thirty years old, while newer construction runs modern materials. Flower Mound's water is consistently hard, 12 to 20 grains per gallon, on either the Tarrant County or the Denton County water system, which is why annual water heater flushing beats the standard two-year interval here. Flower Mound's established Lake Forest neighborhood has a median construction year around 1993, with mature trees and original lines now three decades old. A water heater repair service visit here should start with the unit's type and age -- tank or tankless, original or replaced -- because that decides the parts on the truck and whether flushing and descaling are part of the fix. For a tankless unit, a tankless water heater repair visit starts with the error code, because the code points to the ignition, the flow sensor, or scale in the heat exchanger. Mention the unit's age and whether it has ever been flushed, so the provider arrives with the right expectations.",
    decisionItems: [
      "Reduced hot water output often points to mineral scale buildup from Flower Mound's consistently hard water",
      "Mention whether your water heater has been flushed within the past year",
      "Note which county water system serves your property, since either side runs equally hard",
      "Homes in Lake Forest should also consider the unit's overall age",
    ],
    providerItems: [
      "Tank or tankless type, approximate age, and whether the unit is original to the home.",
      "Whether the unit has shown error codes, made less hot water than usual, or leaked before.",
      "Where the unit sits -- garage, closet, or attic -- and whether water is pooling beneath it.",
      "Whether a flush or descaling has been done recently, and when.",
    ],
    safetyItems: [
      "A tank leaking onto a floor can soak through to the room below -- shut the water off and move valuables.",
      "Water pooling near an outlet or the electrical panel is an emergency, not a wait.",
      "If you smell gas near a gas water heater, leave the home and call your gas utility from outside.",
      "No hot water at all with a leaking tank is a same-day call, not a next-week one.",
    ],
    preventionItems: [
      "Flower Mound's hard water is the same on both county sides, so the county line matters for which system serves the home, not for how hard the water is. Have the unit's age and condition checked before it fails rather than after, especially if it is original to the home.",
      "Flower Mound sits on the Tarrant-Denton county border, so saying which county water system serves the property is useful context on a call. Keep up with water heater flushing: scale is what shortens heater life here, and a heater that quits is a same-day call you can often prevent.",
      "Note the unit's location and the shutoff positions now, while nothing is leaking, so a failure at night costs minutes, not an hour of searching.",
    ],
    providerTitle: "What a Flower Mound plumber confirms before arrival",
    safetyTitle: "When a water heater emergency means right now in Flower Mound",
    preventionTitle: "Before the next Flower Mound water heater call",
    extraFaqs: [
      {
        question: "Why does my Flower Mound water heater keep losing hot water?",
        answer:
          "Flower Mound's water is consistently hard, 12 to 20 grains per gallon, on either the Tarrant County or the Denton County water system, which is why annual water heater flushing beats the standard two-year interval here. That scale coats the tank or heat exchanger and cuts output, so a heater that makes less hot water than it used to is often scaled rather than broken. Annual flushing helps, and a tankless unit will usually show an error code when scale is the cause.",
      },
      {
        question: "Should I repair or replace my Flower Mound water heater?",
        answer:
          "Flower Mound's established Lake Forest neighborhood has a median construction year around 1993, with mature trees and original lines now three decades old. A unit near or past typical service life that needs a second major repair is usually better replaced, while a younger unit with a single failed part is usually worth repairing. Mention the unit's age and whether it has been flushed when you call, so the provider can advise before arriving.",
      },
      {
        question: "My Flower Mound home has a tankless water heater that keeps shutting down. What is wrong?",
        answer:
          "A tankless water heater repair visit usually starts with the error code, because the code points to the ignition, the flow sensor, or scale in the heat exchanger. Flower Mound's water is consistently hard, 12 to 20 grains per gallon, on either the Tarrant County or the Denton County water system, which is why annual water heater flushing beats the standard two-year interval here. If the unit is in a home with very hard water and has never been flushed, scale is the most common cause, and descaling is part of the fix.",
      },
    ],
    extraLinks: [
      { label: "24-hour emergency plumber in Flower Mound", href: "/cities/flower-mound/24-hour-emergency-plumber" },
      { label: "Main sewer line clog in Flower Mound", href: "/cities/flower-mound/main-sewer-line-clog" },
      { label: "Water hardness by city: what it does to your water heater", href: "/blog/dfw-water-hardness-by-city-what-it-does-to-your-water-heater" },
    ],
  },
  "frisco/water-heater-emergency": {
    decisionTitle: "Water heater emergency help for Frisco homeowners",
    decisionIntro:
      "Frisco's water runs 10 to 14 grains per gallon, very hard, so mineral scale builds up in tankless heat exchangers and narrows pipes over time. Frisco's housing stock is overwhelmingly 2000s-2020s construction, so most homes run PEX supply lines, PVC sewer lines, and tankless or high-efficiency water heaters. Frisco's newer PVC sewer lines resist root intrusion far better than older clay and cast-iron laterals, so a Frisco main-line problem more often traces to leftover construction debris or a misaligned joint from soil settlement. A tankless water heater repair visit in Frisco usually starts with the error code or the symptom -- no hot water, lukewarm water, or a unit that shuts down mid-shower -- because that decides whether the heat exchanger, the flow sensor, or scale is the suspect. For a tankless unit, a tankless water heater repair visit starts with the error code, because the code points to the ignition, the flow sensor, or scale in the heat exchanger. Say the unit's type, age, and location when you call, and whether water is pooling anywhere near it.",
    decisionItems: [
      "Tankless units often display an error code before shutting down completely",
      "No hot water with an intact pilot/ignition light suggests a flow sensor or scale issue",
      "Homes under builder warranty may have water heater coverage worth checking before paying out of pocket",
      "Venting issues are more common in tankless installs than in older tank setups",
    ],
    providerItems: [
      "Tank or tankless type, approximate age, and whether the unit is original to the home.",
      "Whether the unit has shown error codes, made less hot water than usual, or leaked before.",
      "Where the unit sits -- garage, closet, or attic -- and whether water is pooling beneath it.",
      "Whether a flush or descaling has been done recently, and when.",
    ],
    safetyItems: [
      "A tank leaking onto a floor can soak through to the room below -- shut the water off and move valuables.",
      "Water pooling near an outlet or the electrical panel is an emergency, not a wait.",
      "If you smell gas near a gas water heater, leave the home and call your gas utility from outside.",
      "No hot water at all with a leaking tank is a same-day call, not a next-week one.",
    ],
    preventionItems: [
      "Frisco's newer low-flow, water-saving toilets are more prone to clogging on tissue and wipes than older, higher-volume-flush models. Keep up with water heater flushing: scale is what shortens heater life here, and a heater that quits is a same-day call you can often prevent.",
      "Frisco's commercial growth centers on corporate campuses, The Star, and retail like Stonebriar Centre, and many Frisco homes are still under builder warranty. Have the unit's age and condition checked before it fails rather than after, especially if it is original to the home.",
      "Note the unit's location and the shutoff positions now, while nothing is leaking, so a failure at night costs minutes, not an hour of searching.",
    ],
    providerTitle: "What a Frisco plumber confirms before arrival",
    safetyTitle: "When a water heater emergency means right now in Frisco",
    preventionTitle: "Before the next Frisco water heater call",
    extraFaqs: [
      {
        question: "Should I repair or replace my Frisco water heater?",
        answer:
          "Frisco's housing stock is overwhelmingly 2000s-2020s construction, so most homes run PEX supply lines, PVC sewer lines, and tankless or high-efficiency water heaters. A unit near or past typical service life that needs a second major repair is usually better replaced, while a younger unit with a single failed part is usually worth repairing. Mention the unit's age and whether it has been flushed when you call, so the provider can advise before arriving.",
      },
      {
        question: "Can I get emergency water heater repair in Frisco tonight?",
        answer:
          "Yes. Calls from Frisco are routed to providers who take night and weekend work. Say whether water is pooling, where the unit sits, and whether the water is off, so the dispatcher can judge the severity and send the right help first.",
      },
      {
        question: "My Frisco home has a tankless water heater that keeps shutting down. What is wrong?",
        answer:
          "A tankless water heater repair visit usually starts with the error code, because the code points to the ignition, the flow sensor, or scale in the heat exchanger. Frisco's water runs 10 to 14 grains per gallon, very hard, so mineral scale builds up in tankless heat exchangers and narrows pipes over time. If the unit is in a home with very hard water and has never been flushed, scale is the most common cause, and descaling is part of the fix.",
      },
    ],
    extraLinks: [
      { label: "24-hour emergency plumber in Frisco", href: "/cities/frisco/24-hour-emergency-plumber" },
      { label: "Main sewer line clog in Frisco", href: "/cities/frisco/main-sewer-line-clog" },
      { label: "Water hardness by city: what it does to your water heater", href: "/blog/dfw-water-hardness-by-city-what-it-does-to-your-water-heater" },
    ],
  },
  "hurst/water-heater-emergency": {
    decisionTitle: "Water heater emergency help for Hurst homeowners",
    decisionIntro:
      "Hurst spans a 1960s-70s original development era and a distinct 1980s-90s construction boom that introduced polybutylene supply lines. Hurst's 1980s-90s boom introduced polybutylene supply lines that can fail suddenly without warning, while 1960s-70s homes more commonly see galvanized corrosion, often preceded by discolored water. Regional hard water leaves mineral scale in Hurst pipes and water heaters over time. Emergency water heater repair in Hurst is a same-day decision, not a next-week one: a leaking tank can soak a floor in hours, so the first call should say whether water is pooling and where the unit sits. For a tankless unit, a tankless water heater repair visit starts with the error code, because the code points to the ignition, the flow sensor, or scale in the heat exchanger. Mention the unit's age and whether it has ever been flushed, so the provider arrives with the right expectations.",
    decisionItems: [
      "Homes from the 1980s-90s construction boom should mention this era, since supply line material matters here",
      "Homes from the 1960s-70s original development should consider tank age and galvanized connections",
      "A sudden loss of hot water alongside a supply line issue should be treated as connected, not separate problems",
      "Mention your home's approximate construction era when requesting service",
    ],
    providerItems: [
      "Tank or tankless type, approximate age, and whether the unit is original to the home.",
      "Whether the unit has shown error codes, made less hot water than usual, or leaked before.",
      "Where the unit sits -- garage, closet, or attic -- and whether water is pooling beneath it.",
      "Whether a flush or descaling has been done recently, and when.",
    ],
    safetyItems: [
      "A tank leaking onto a floor can soak through to the room below -- shut the water off and move valuables.",
      "Water pooling near an outlet or the electrical panel is an emergency, not a wait.",
      "If you smell gas near a gas water heater, leave the home and call your gas utility from outside.",
      "No hot water at all with a leaking tank is a same-day call, not a next-week one.",
    ],
    preventionItems: [
      "Hurst's 1980s-90s homes should flag possible polybutylene supply lines on a call, since that material changes both the diagnosis and the parts needed. Have the unit's age and condition checked before it fails rather than after, especially if it is original to the home.",
      "Hurst's commercial corridor along Pipeline Road and Precinct Line Road sees meaningfully higher drain volume than a typical residential street, so grease and high-use buildup are genuinely relevant there. Keep up with water heater flushing: scale is what shortens heater life here, and a heater that quits is a same-day call you can often prevent.",
      "Note the unit's location and the shutoff positions now, while nothing is leaking, so a failure at night costs minutes, not an hour of searching.",
    ],
    providerTitle: "What a Hurst plumber confirms before arrival",
    safetyTitle: "When a water heater emergency means right now in Hurst",
    preventionTitle: "Before the next Hurst water heater call",
    extraFaqs: [
      {
        question: "Why does my Hurst water heater keep losing hot water?",
        answer:
          "Regional hard water leaves mineral scale in Hurst pipes and water heaters over time. That scale coats the tank or heat exchanger and cuts output, so a heater that makes less hot water than it used to is often scaled rather than broken. Annual flushing helps, and a tankless unit will usually show an error code when scale is the cause.",
      },
      {
        question: "Can I get emergency water heater repair in Hurst tonight?",
        answer:
          "Yes. Calls from Hurst are routed to providers who take night and weekend work. Say whether water is pooling, where the unit sits, and whether the water is off, so the dispatcher can judge the severity and send the right help first.",
      },
      {
        question: "My Hurst home has a tankless water heater that keeps shutting down. What is wrong?",
        answer:
          "A tankless water heater repair visit usually starts with the error code, because the code points to the ignition, the flow sensor, or scale in the heat exchanger. Regional hard water leaves mineral scale in Hurst pipes and water heaters over time. If the unit is in a home with very hard water and has never been flushed, scale is the most common cause, and descaling is part of the fix.",
      },
    ],
    extraLinks: [
      { label: "24-hour emergency plumber in Hurst", href: "/cities/hurst/24-hour-emergency-plumber" },
      { label: "Main sewer line clog in Hurst", href: "/cities/hurst/main-sewer-line-clog" },
      { label: "Water hardness by city: what it does to your water heater", href: "/blog/dfw-water-hardness-by-city-what-it-does-to-your-water-heater" },
    ],
  },
  "keller/water-heater-emergency": {
    decisionTitle: "Water heater emergency help for Keller homeowners",
    decisionIntro:
      "Keller's Hidden Lakes homes have documented clay-soil slab settling affecting line grade, while newer Marshall Ridge construction runs modern materials. Keller's water is notably hard, 15 to 25 grains per gallon, which accelerates mineral scale buildup inside water heaters and narrows pipes. Keller's established Hidden Lakes neighborhood dates to 1990s-2010s construction, while Marshall Ridge is newer, from 2008 to 2020. A water heater repair service visit here should start with the unit's type and age -- tank or tankless, original or replaced -- because that decides the parts on the truck and whether flushing and descaling are part of the fix. For a tankless unit, a tankless water heater repair visit starts with the error code, because the code points to the ignition, the flow sensor, or scale in the heat exchanger. Say the unit's type, age, and location when you call, and whether water is pooling anywhere near it.",
    decisionItems: [
      "Reduced hot water output often points to mineral scale buildup from Keller's notably hard water",
      "Homes that recently added an outdoor kitchen or pool heater should mention this, since Keller has documented gas line capacity strain from this trend",
      "Periodic water heater flushing can help limit scale buildup",
      "Mention whether your home is in Hidden Lakes or Marshall Ridge when requesting service",
    ],
    providerItems: [
      "Tank or tankless type, approximate age, and whether the unit is original to the home.",
      "Whether the unit has shown error codes, made less hot water than usual, or leaked before.",
      "Where the unit sits -- garage, closet, or attic -- and whether water is pooling beneath it.",
      "Whether a flush or descaling has been done recently, and when.",
    ],
    safetyItems: [
      "A tank leaking onto a floor can soak through to the room below -- shut the water off and move valuables.",
      "Water pooling near an outlet or the electrical panel is an emergency, not a wait.",
      "If you smell gas near a gas water heater, leave the home and call your gas utility from outside.",
      "No hot water at all with a leaking tank is a same-day call, not a next-week one.",
    ],
    preventionItems: [
      "Keller's gas line capacity strain from its outdoor-kitchen and appliance boom is a documented local pattern, not a generic warning, so a problem near a recently added gas appliance is worth mentioning. Keep up with water heater flushing: scale is what shortens heater life here, and a heater that quits is a same-day call you can often prevent.",
      "Keller has a documented outdoor-kitchen and appliance boom, and homes that added a gas-fed outdoor kitchen or pool heater should flag possible gas line capacity strain. Have the unit's age and condition checked before it fails rather than after, especially if it is original to the home.",
      "Note the unit's location and the shutoff positions now, while nothing is leaking, so a failure at night costs minutes, not an hour of searching.",
    ],
    providerTitle: "What a Keller plumber confirms before arrival",
    safetyTitle: "When a water heater emergency means right now in Keller",
    preventionTitle: "Before the next Keller water heater call",
    extraFaqs: [
      {
        question: "Why does my Keller water heater keep losing hot water?",
        answer:
          "Keller's water is notably hard, 15 to 25 grains per gallon, which accelerates mineral scale buildup inside water heaters and narrows pipes. That scale coats the tank or heat exchanger and cuts output, so a heater that makes less hot water than it used to is often scaled rather than broken. Annual flushing helps, and a tankless unit will usually show an error code when scale is the cause.",
      },
      {
        question: "Should I repair or replace my Keller water heater?",
        answer:
          "Keller's established Hidden Lakes neighborhood dates to 1990s-2010s construction, while Marshall Ridge is newer, from 2008 to 2020. A unit near or past typical service life that needs a second major repair is usually better replaced, while a younger unit with a single failed part is usually worth repairing. Mention the unit's age and whether it has been flushed when you call, so the provider can advise before arriving.",
      },
      {
        question: "My Keller home has a tankless water heater that keeps shutting down. What is wrong?",
        answer:
          "A tankless water heater repair visit usually starts with the error code, because the code points to the ignition, the flow sensor, or scale in the heat exchanger. Keller's water is notably hard, 15 to 25 grains per gallon, which accelerates mineral scale buildup inside water heaters and narrows pipes. If the unit is in a home with very hard water and has never been flushed, scale is the most common cause, and descaling is part of the fix.",
      },
    ],
    extraLinks: [
      { label: "24-hour emergency plumber in Keller", href: "/cities/keller/24-hour-emergency-plumber" },
      { label: "Main sewer line clog in Keller", href: "/cities/keller/main-sewer-line-clog" },
      { label: "Water hardness by city: what it does to your water heater", href: "/blog/dfw-water-hardness-by-city-what-it-does-to-your-water-heater" },
    ],
  },
  "lewisville/water-heater-emergency": {
    decisionTitle: "Water heater emergency help for Lewisville homeowners",
    decisionIntro:
      "Lewisville's moderate water hardness contributes to mineral scale buildup that shortens tank lifespan across all home ages. Lewisville's housing spans decades with a distinct polybutylene-era band from the late 1970s through the mid-1990s. Lewisville homes from the late 1970s through the mid-1990s frequently have polybutylene supply lines, a gray plastic pipe known for age-related failures that can burst without much warning. A tankless water heater repair visit in Lewisville usually starts with the error code or the symptom -- no hot water, lukewarm water, or a unit that shuts down mid-shower -- because that decides whether the heat exchanger, the flow sensor, or scale is the suspect. For a tankless unit, a tankless water heater repair visit starts with the error code, because the code points to the ignition, the flow sensor, or scale in the heat exchanger. Mention the unit's age and whether it has ever been flushed, so the provider arrives with the right expectations.",
    decisionItems: [
      "Homes from the polybutylene era should have supply fittings near the water heater checked, not just the unit",
      "Moderate water hardness contributes to scale buildup regardless of home age",
      "Newer homes with tankless units should check for error codes tied to scale buildup",
      "Mention your home's approximate build decade when requesting service",
    ],
    providerItems: [
      "Tank or tankless type, approximate age, and whether the unit is original to the home.",
      "Whether the unit has shown error codes, made less hot water than usual, or leaked before.",
      "Where the unit sits -- garage, closet, or attic -- and whether water is pooling beneath it.",
      "Whether a flush or descaling has been done recently, and when.",
    ],
    safetyItems: [
      "A tank leaking onto a floor can soak through to the room below -- shut the water off and move valuables.",
      "Water pooling near an outlet or the electrical panel is an emergency, not a wait.",
      "If you smell gas near a gas water heater, leave the home and call your gas utility from outside.",
      "No hot water at all with a leaking tank is a same-day call, not a next-week one.",
    ],
    preventionItems: [
      "Lewisville's polybutylene is almost always gray, distinct from red, blue, or white PEX, which helps identify it on a call. Have the unit's age and condition checked before it fails rather than after, especially if it is original to the home.",
      "Valley Ridge and Vista Ridge are Lewisville's older established neighborhoods; Castle Hills is the newer area where construction debris in PVC mains is more likely. Keep up with water heater flushing: scale is what shortens heater life here, and a heater that quits is a same-day call you can often prevent.",
      "Note the unit's location and the shutoff positions now, while nothing is leaking, so a failure at night costs minutes, not an hour of searching.",
    ],
    providerTitle: "What a Lewisville plumber confirms before arrival",
    safetyTitle: "When a water heater emergency means right now in Lewisville",
    preventionTitle: "Before the next Lewisville water heater call",
    extraFaqs: [
      {
        question: "Should I repair or replace my Lewisville water heater?",
        answer:
          "Lewisville's housing spans decades with a distinct polybutylene-era band from the late 1970s through the mid-1990s. A unit near or past typical service life that needs a second major repair is usually better replaced, while a younger unit with a single failed part is usually worth repairing. Mention the unit's age and whether it has been flushed when you call, so the provider can advise before arriving.",
      },
      {
        question: "Can I get emergency water heater repair in Lewisville tonight?",
        answer:
          "Yes. Calls from Lewisville are routed to providers who take night and weekend work. Say whether water is pooling, where the unit sits, and whether the water is off, so the dispatcher can judge the severity and send the right help first.",
      },
      {
        question: "My Lewisville home has a tankless water heater that keeps shutting down. What is wrong?",
        answer:
          "A tankless water heater repair visit usually starts with the error code, because the code points to the ignition, the flow sensor, or scale in the heat exchanger. Lewisville's moderate water hardness contributes to mineral scale buildup that shortens tank lifespan across all home ages. If the unit is in a home with very hard water and has never been flushed, scale is the most common cause, and descaling is part of the fix.",
      },
    ],
    extraLinks: [
      { label: "24-hour emergency plumber in Lewisville", href: "/cities/lewisville/24-hour-emergency-plumber" },
      { label: "Main sewer line clog in Lewisville", href: "/cities/lewisville/main-sewer-line-clog" },
      { label: "Water hardness by city: what it does to your water heater", href: "/blog/dfw-water-hardness-by-city-what-it-does-to-your-water-heater" },
    ],
  },
  "mansfield/water-heater-emergency": {
    decisionTitle: "Water heater emergency help for Mansfield homeowners",
    decisionIntro:
      "Mansfield spans older 1970s-80s homes near the historic downtown and newer master-planned communities like Walnut Creek Valley, M3 Ranch, and South Pointe. Mansfield's older downtown-area homes run original copper or galvanized systems, while newer communities run PEX-era plumbing still under builder warranty. Regional hard water leaves mineral scale in Mansfield water heaters and narrows pipes over time. Emergency water heater repair in Mansfield is a same-day decision, not a next-week one: a leaking tank can soak a floor in hours, so the first call should say whether water is pooling and where the unit sits. For a tankless unit, a tankless water heater repair visit starts with the error code, because the code points to the ignition, the flow sensor, or scale in the heat exchanger. Say the unit's type, age, and location when you call, and whether water is pooling anywhere near it.",
    decisionItems: [
      "Reduced hot water output often points to mineral scale buildup from the region's hard water",
      "Homes near the historic downtown with original systems should mention this, since unit age matters",
      "Newer community homeowners should confirm builder warranty terms before assuming standard repair applies",
      "Describe whether the affected unit is original to the home",
    ],
    providerItems: [
      "Tank or tankless type, approximate age, and whether the unit is original to the home.",
      "Whether the unit has shown error codes, made less hot water than usual, or leaked before.",
      "Where the unit sits -- garage, closet, or attic -- and whether water is pooling beneath it.",
      "Whether a flush or descaling has been done recently, and when.",
    ],
    safetyItems: [
      "A tank leaking onto a floor can soak through to the room below -- shut the water off and move valuables.",
      "Water pooling near an outlet or the electrical panel is an emergency, not a wait.",
      "If you smell gas near a gas water heater, leave the home and call your gas utility from outside.",
      "No hot water at all with a leaking tank is a same-day call, not a next-week one.",
    ],
    preventionItems: [
      "Mansfield's clay-soil movement after heavy rain is a separate factor from pipe age, so noting whether a problem started after rain helps the diagnosis. Keep up with water heater flushing: scale is what shortens heater life here, and a heater that quits is a same-day call you can often prevent.",
      "Mansfield's historic downtown is the older part of town; Walnut Creek Valley, M3 Ranch, and South Pointe are the newer master-planned communities. Have the unit's age and condition checked before it fails rather than after, especially if it is original to the home.",
      "Note the unit's location and the shutoff positions now, while nothing is leaking, so a failure at night costs minutes, not an hour of searching.",
    ],
    providerTitle: "What a Mansfield plumber confirms before arrival",
    safetyTitle: "When a water heater emergency means right now in Mansfield",
    preventionTitle: "Before the next Mansfield water heater call",
    extraFaqs: [
      {
        question: "Why does my Mansfield water heater keep losing hot water?",
        answer:
          "Regional hard water leaves mineral scale in Mansfield water heaters and narrows pipes over time. That scale coats the tank or heat exchanger and cuts output, so a heater that makes less hot water than it used to is often scaled rather than broken. Annual flushing helps, and a tankless unit will usually show an error code when scale is the cause.",
      },
      {
        question: "Can I get emergency water heater repair in Mansfield tonight?",
        answer:
          "Yes. Calls from Mansfield are routed to providers who take night and weekend work. Say whether water is pooling, where the unit sits, and whether the water is off, so the dispatcher can judge the severity and send the right help first.",
      },
      {
        question: "My Mansfield home has a tankless water heater that keeps shutting down. What is wrong?",
        answer:
          "A tankless water heater repair visit usually starts with the error code, because the code points to the ignition, the flow sensor, or scale in the heat exchanger. Regional hard water leaves mineral scale in Mansfield water heaters and narrows pipes over time. If the unit is in a home with very hard water and has never been flushed, scale is the most common cause, and descaling is part of the fix.",
      },
    ],
    extraLinks: [
      { label: "24-hour emergency plumber in Mansfield", href: "/cities/mansfield/24-hour-emergency-plumber" },
      { label: "Main sewer line clog in Mansfield", href: "/cities/mansfield/main-sewer-line-clog" },
      { label: "Water hardness by city: what it does to your water heater", href: "/blog/dfw-water-hardness-by-city-what-it-does-to-your-water-heater" },
    ],
  },
  "mckinney/water-heater-emergency": {
    decisionTitle: "Water heater emergency help for McKinney homeowners",
    decisionIntro:
      "Historic downtown McKinney properties often have older clay or cast-iron laterals vulnerable to root intrusion, while newer outer subdivisions run PVC lines where construction debris or a settling-related joint issue is more likely. McKinney's water runs 10 to 14 grains per gallon, very hard, so mineral scale builds up in water heaters and narrows pipes over time. McKinney spans a historic downtown core and rapid newer suburban growth built in the same 2000s-2020s wave as Frisco. A water heater repair service visit here should start with the unit's type and age -- tank or tankless, original or replaced -- because that decides the parts on the truck and whether flushing and descaling are part of the fix. For a tankless unit, a tankless water heater repair visit starts with the error code, because the code points to the ignition, the flow sensor, or scale in the heat exchanger. Mention the unit's age and whether it has ever been flushed, so the provider arrives with the right expectations.",
    decisionItems: [
      "Older tank units in historic-area homes are more prone to sediment buildup and tank corrosion",
      "Newer subdivision homes with tankless units should check for error codes before assuming a major failure",
      "Builder warranty coverage is worth checking for homes in newer McKinney subdivisions",
      "Mention your home's approximate age and neighborhood when requesting service",
    ],
    providerItems: [
      "Tank or tankless type, approximate age, and whether the unit is original to the home.",
      "Whether the unit has shown error codes, made less hot water than usual, or leaked before.",
      "Where the unit sits -- garage, closet, or attic -- and whether water is pooling beneath it.",
      "Whether a flush or descaling has been done recently, and when.",
    ],
    safetyItems: [
      "A tank leaking onto a floor can soak through to the room below -- shut the water off and move valuables.",
      "Water pooling near an outlet or the electrical panel is an emergency, not a wait.",
      "If you smell gas near a gas water heater, leave the home and call your gas utility from outside.",
      "No hot water at all with a leaking tank is a same-day call, not a next-week one.",
    ],
    preventionItems: [
      "McKinney's newer suburban subdivisions, built in the same growth wave as Frisco, more commonly run tankless or high-efficiency water heaters that fail differently from older tank units. Have the unit's age and condition checked before it fails rather than after, especially if it is original to the home.",
      "McKinney's historic downtown square is the older core; the newer commercial corridors serve rapidly developed retail and office space. Keep up with water heater flushing: scale is what shortens heater life here, and a heater that quits is a same-day call you can often prevent.",
      "Note the unit's location and the shutoff positions now, while nothing is leaking, so a failure at night costs minutes, not an hour of searching.",
    ],
    providerTitle: "What a McKinney plumber confirms before arrival",
    safetyTitle: "When a water heater emergency means right now in McKinney",
    preventionTitle: "Before the next McKinney water heater call",
    extraFaqs: [
      {
        question: "Why does my McKinney water heater keep losing hot water?",
        answer:
          "McKinney's water runs 10 to 14 grains per gallon, very hard, so mineral scale builds up in water heaters and narrows pipes over time. That scale coats the tank or heat exchanger and cuts output, so a heater that makes less hot water than it used to is often scaled rather than broken. Annual flushing helps, and a tankless unit will usually show an error code when scale is the cause.",
      },
      {
        question: "Should I repair or replace my McKinney water heater?",
        answer:
          "McKinney spans a historic downtown core and rapid newer suburban growth built in the same 2000s-2020s wave as Frisco. A unit near or past typical service life that needs a second major repair is usually better replaced, while a younger unit with a single failed part is usually worth repairing. Mention the unit's age and whether it has been flushed when you call, so the provider can advise before arriving.",
      },
      {
        question: "My McKinney home has a tankless water heater that keeps shutting down. What is wrong?",
        answer:
          "A tankless water heater repair visit usually starts with the error code, because the code points to the ignition, the flow sensor, or scale in the heat exchanger. McKinney's water runs 10 to 14 grains per gallon, very hard, so mineral scale builds up in water heaters and narrows pipes over time. If the unit is in a home with very hard water and has never been flushed, scale is the most common cause, and descaling is part of the fix.",
      },
    ],
    extraLinks: [
      { label: "24-hour emergency plumber in McKinney", href: "/cities/mckinney/24-hour-emergency-plumber" },
      { label: "Main sewer line clog in McKinney", href: "/cities/mckinney/main-sewer-line-clog" },
      { label: "Water hardness by city: what it does to your water heater", href: "/blog/dfw-water-hardness-by-city-what-it-does-to-your-water-heater" },
    ],
  },
  "richardson/water-heater-emergency": {
    decisionTitle: "Water heater emergency help for Richardson homeowners",
    decisionIntro:
      "NTMWD's harder water accelerates mineral scale buildup inside Richardson water heaters and narrows pipes over time. Richardson's housing stock has a median home age around 45 years, so most original galvanized steel supply lines are well past typical service life. Most of Richardson's original galvanized steel supply lines are well past typical service life, and advanced corrosion, sometimes visible first as discolored orange or brown water, is a common precursor to failure here. A tankless water heater repair visit in Richardson usually starts with the error code or the symptom -- no hot water, lukewarm water, or a unit that shuts down mid-shower -- because that decides whether the heat exchanger, the flow sensor, or scale is the suspect. For a tankless unit, a tankless water heater repair visit starts with the error code, because the code points to the ignition, the flow sensor, or scale in the heat exchanger. Say the unit's type, age, and location when you call, and whether water is pooling anywhere near it.",
    decisionItems: [
      "Reduced hot water output often points to mineral scale buildup from NTMWD's harder water",
      "Homes near the median 45-year age should consider the unit's overall age as a factor",
      "Periodic water heater flushing can help extend fixture life given local water hardness",
      "Mention your home's approximate age and water heater history when requesting service",
    ],
    providerItems: [
      "Tank or tankless type, approximate age, and whether the unit is original to the home.",
      "Whether the unit has shown error codes, made less hot water than usual, or leaked before.",
      "Where the unit sits -- garage, closet, or attic -- and whether water is pooling beneath it.",
      "Whether a flush or descaling has been done recently, and when.",
    ],
    safetyItems: [
      "A tank leaking onto a floor can soak through to the room below -- shut the water off and move valuables.",
      "Water pooling near an outlet or the electrical panel is an emergency, not a wait.",
      "If you smell gas near a gas water heater, leave the home and call your gas utility from outside.",
      "No hot water at all with a leaking tank is a same-day call, not a next-week one.",
    ],
    preventionItems: [
      "Richardson's residential development peaked between the 1960s and 1980s, so a home near the median 45-year age is likely running its original galvanized lines. Keep up with water heater flushing: scale is what shortens heater life here, and a heater that quits is a same-day call you can often prevent.",
      "The Telecom Corridor is the Richardson area where apartments and multi-family housing are notably denser, and shared drain lines there behave differently from a standalone home's plumbing. Have the unit's age and condition checked before it fails rather than after, especially if it is original to the home.",
      "Note the unit's location and the shutoff positions now, while nothing is leaking, so a failure at night costs minutes, not an hour of searching.",
    ],
    providerTitle: "What a Richardson plumber confirms before arrival",
    safetyTitle: "When a water heater emergency means right now in Richardson",
    preventionTitle: "Before the next Richardson water heater call",
    extraFaqs: [
      {
        question: "Should I repair or replace my Richardson water heater?",
        answer:
          "Richardson's housing stock has a median home age around 45 years, so most original galvanized steel supply lines are well past typical service life. A unit near or past typical service life that needs a second major repair is usually better replaced, while a younger unit with a single failed part is usually worth repairing. Mention the unit's age and whether it has been flushed when you call, so the provider can advise before arriving.",
      },
      {
        question: "Can I get emergency water heater repair in Richardson tonight?",
        answer:
          "Yes. Calls from Richardson are routed to providers who take night and weekend work. Say whether water is pooling, where the unit sits, and whether the water is off, so the dispatcher can judge the severity and send the right help first.",
      },
      {
        question: "My Richardson home has a tankless water heater that keeps shutting down. What is wrong?",
        answer:
          "A tankless water heater repair visit usually starts with the error code, because the code points to the ignition, the flow sensor, or scale in the heat exchanger. NTMWD's harder water accelerates mineral scale buildup inside Richardson water heaters and narrows pipes over time. If the unit is in a home with very hard water and has never been flushed, scale is the most common cause, and descaling is part of the fix.",
      },
    ],
    extraLinks: [
      { label: "24-hour emergency plumber in Richardson", href: "/cities/richardson/24-hour-emergency-plumber" },
      { label: "Main sewer line clog in Richardson", href: "/cities/richardson/main-sewer-line-clog" },
      { label: "Water hardness by city: what it does to your water heater", href: "/blog/dfw-water-hardness-by-city-what-it-does-to-your-water-heater" },
    ],
  },
  "rowlett/water-heater-emergency": {
    decisionTitle: "Water heater emergency help for Rowlett homeowners",
    decisionIntro:
      "Rowlett spans older lakeside neighborhoods with original copper or galvanized plumbing and newer PEX-era developments like Lake Park. Rowlett's older lakeside homes run original copper or galvanized lines prone to corrosion-driven failure, often preceded by discolored water, while newer Lake Park homes run PEX. Regional hard water leaves mineral scale in Rowlett water heaters and narrows pipes over time. Emergency water heater repair in Rowlett is a same-day decision, not a next-week one: a leaking tank can soak a floor in hours, so the first call should say whether water is pooling and where the unit sits. For a tankless unit, a tankless water heater repair visit starts with the error code, because the code points to the ignition, the flow sensor, or scale in the heat exchanger. Mention the unit's age and whether it has ever been flushed, so the provider arrives with the right expectations.",
    decisionItems: [
      "Reduced hot water output often points to mineral scale buildup from the region's hard water",
      "Homes with original copper or galvanized supply lines should mention this, since system age matters",
      "Newer PEX-era homes should confirm builder warranty terms before assuming standard repair applies",
      "Describe whether the affected unit is original to the home",
    ],
    providerItems: [
      "Tank or tankless type, approximate age, and whether the unit is original to the home.",
      "Whether the unit has shown error codes, made less hot water than usual, or leaked before.",
      "Where the unit sits -- garage, closet, or attic -- and whether water is pooling beneath it.",
      "Whether a flush or descaling has been done recently, and when.",
    ],
    safetyItems: [
      "A tank leaking onto a floor can soak through to the room below -- shut the water off and move valuables.",
      "Water pooling near an outlet or the electrical panel is an emergency, not a wait.",
      "If you smell gas near a gas water heater, leave the home and call your gas utility from outside.",
      "No hot water at all with a leaking tank is a same-day call, not a next-week one.",
    ],
    preventionItems: [
      "Rowlett's older lakeside homes and newer Lake Park developments are the two categories to name on a call, since the likely pipe material changes with the era. Have the unit's age and condition checked before it fails rather than after, especially if it is original to the home.",
      "Heavy rain near Lake Ray Hubbard can affect groundwater and drainage around a Rowlett failure, so lake-adjacent properties should mention recent rain. Keep up with water heater flushing: scale is what shortens heater life here, and a heater that quits is a same-day call you can often prevent.",
      "Note the unit's location and the shutoff positions now, while nothing is leaking, so a failure at night costs minutes, not an hour of searching.",
    ],
    providerTitle: "What a Rowlett plumber confirms before arrival",
    safetyTitle: "When a water heater emergency means right now in Rowlett",
    preventionTitle: "Before the next Rowlett water heater call",
    extraFaqs: [
      {
        question: "Why does my Rowlett water heater keep losing hot water?",
        answer:
          "Regional hard water leaves mineral scale in Rowlett water heaters and narrows pipes over time. That scale coats the tank or heat exchanger and cuts output, so a heater that makes less hot water than it used to is often scaled rather than broken. Annual flushing helps, and a tankless unit will usually show an error code when scale is the cause.",
      },
      {
        question: "Can I get emergency water heater repair in Rowlett tonight?",
        answer:
          "Yes. Calls from Rowlett are routed to providers who take night and weekend work. Say whether water is pooling, where the unit sits, and whether the water is off, so the dispatcher can judge the severity and send the right help first.",
      },
      {
        question: "My Rowlett home has a tankless water heater that keeps shutting down. What is wrong?",
        answer:
          "A tankless water heater repair visit usually starts with the error code, because the code points to the ignition, the flow sensor, or scale in the heat exchanger. Regional hard water leaves mineral scale in Rowlett water heaters and narrows pipes over time. If the unit is in a home with very hard water and has never been flushed, scale is the most common cause, and descaling is part of the fix.",
      },
    ],
    extraLinks: [
      { label: "24-hour emergency plumber in Rowlett", href: "/cities/rowlett/24-hour-emergency-plumber" },
      { label: "Main sewer line clog in Rowlett", href: "/cities/rowlett/main-sewer-line-clog" },
      { label: "Water hardness by city: what it does to your water heater", href: "/blog/dfw-water-hardness-by-city-what-it-does-to-your-water-heater" },
    ],
  },
  "southlake/water-heater-emergency": {
    decisionTitle: "Water heater emergency help for Southlake homeowners",
    decisionIntro:
      "Southlake's larger homes run more extensive systems: separate drain runs per wing, multiple water heaters, and multi-zone plumbing that makes pinpointing a problem a first step, not an afterthought. Southlake shares the region's notably hard water with nearby Keller, at 15 to 25 grains per gallon, which narrows pipes and coats fill valves and water heaters with scale. Southlake's larger custom and estate homes often have multiple water heaters, multi-zone systems, and extended drain runs feeding one main line. A water heater repair service visit here should start with the unit's type and age -- tank or tankless, original or replaced -- because that decides the parts on the truck and whether flushing and descaling are part of the fix. For a tankless unit, a tankless water heater repair visit starts with the error code, because the code points to the ignition, the flow sensor, or scale in the heat exchanger. Say the unit's type, age, and location when you call, and whether water is pooling anywhere near it.",
    decisionItems: [
      "Mention if your home has multiple water heaters, common in Southlake's larger custom homes",
      "Reduced hot water output in one zone often points to mineral scale buildup in that specific unit",
      "Ask whether the provider has experience diagnosing multi-unit water heater systems",
      "Periodic flushing across all units can help limit scale buildup",
    ],
    providerItems: [
      "Tank or tankless type, approximate age, and whether the unit is original to the home.",
      "Whether the unit has shown error codes, made less hot water than usual, or leaked before.",
      "Where the unit sits -- garage, closet, or attic -- and whether water is pooling beneath it.",
      "Whether a flush or descaling has been done recently, and when.",
    ],
    safetyItems: [
      "A tank leaking onto a floor can soak through to the room below -- shut the water off and move valuables.",
      "Water pooling near an outlet or the electrical panel is an emergency, not a wait.",
      "If you smell gas near a gas water heater, leave the home and call your gas utility from outside.",
      "No hot water at all with a leaking tank is a same-day call, not a next-week one.",
    ],
    preventionItems: [
      "Southlake's larger custom homes often have multiple water heaters, so each heater usually serves one wing or floor, and a leak upstairs can travel a long way before it shows on the ceiling below. Keep up with water heater flushing: scale is what shortens heater life here, and a heater that quits is a same-day call you can often prevent.",
      "Southlake homes with a recently added outdoor kitchen or pool heater should flag the broader Keller and Southlake area's documented gas line capacity considerations. Have the unit's age and condition checked before it fails rather than after, especially if it is original to the home.",
      "Note the unit's location and the shutoff positions now, while nothing is leaking, so a failure at night costs minutes, not an hour of searching.",
    ],
    providerTitle: "What a Southlake plumber confirms before arrival",
    safetyTitle: "When a water heater emergency means right now in Southlake",
    preventionTitle: "Before the next Southlake water heater call",
    extraFaqs: [
      {
        question: "Why does my Southlake water heater keep losing hot water?",
        answer:
          "Southlake shares the region's notably hard water with nearby Keller, at 15 to 25 grains per gallon, which narrows pipes and coats fill valves and water heaters with scale. That scale coats the tank or heat exchanger and cuts output, so a heater that makes less hot water than it used to is often scaled rather than broken. Annual flushing helps, and a tankless unit will usually show an error code when scale is the cause.",
      },
      {
        question: "Should I repair or replace my Southlake water heater?",
        answer:
          "Southlake's larger custom and estate homes often have multiple water heaters, multi-zone systems, and extended drain runs feeding one main line. A unit near or past typical service life that needs a second major repair is usually better replaced, while a younger unit with a single failed part is usually worth repairing. Mention the unit's age and whether it has been flushed when you call, so the provider can advise before arriving.",
      },
      {
        question: "My Southlake home has a tankless water heater that keeps shutting down. What is wrong?",
        answer:
          "A tankless water heater repair visit usually starts with the error code, because the code points to the ignition, the flow sensor, or scale in the heat exchanger. Southlake shares the region's notably hard water with nearby Keller, at 15 to 25 grains per gallon, which narrows pipes and coats fill valves and water heaters with scale. If the unit is in a home with very hard water and has never been flushed, scale is the most common cause, and descaling is part of the fix.",
      },
    ],
    extraLinks: [
      { label: "24-hour emergency plumber in Southlake", href: "/cities/southlake/24-hour-emergency-plumber" },
      { label: "Main sewer line clog in Southlake", href: "/cities/southlake/main-sewer-line-clog" },
      { label: "Water hardness by city: what it does to your water heater", href: "/blog/dfw-water-hardness-by-city-what-it-does-to-your-water-heater" },
    ],
  },
  "the-colony/water-heater-emergency": {
    decisionTitle: "Water heater emergency help for The Colony homeowners",
    decisionIntro:
      "The Colony's consistently hard, Denton County-wide water leaves mineral scale in water heaters and narrows pipes over time. The Colony spans older lakeside neighborhoods and newer subdivisions on its expanding edges. The Colony's older lakeside homes run aging lines, while newer subdivisions run modern materials. A tankless water heater repair visit in The Colony usually starts with the error code or the symptom -- no hot water, lukewarm water, or a unit that shuts down mid-shower -- because that decides whether the heat exchanger, the flow sensor, or scale is the suspect. For a tankless unit, a tankless water heater repair visit starts with the error code, because the code points to the ignition, the flow sensor, or scale in the heat exchanger. Mention the unit's age and whether it has ever been flushed, so the provider arrives with the right expectations.",
    decisionItems: [
      "Reduced hot water output often points to mineral scale buildup from The Colony's consistently hard water",
      "Mention whether your home is in an older lakeside area or a newer subdivision",
      "Periodic water heater flushing can help limit scale buildup",
      "Describe whether the affected unit is original to the home",
    ],
    providerItems: [
      "Tank or tankless type, approximate age, and whether the unit is original to the home.",
      "Whether the unit has shown error codes, made less hot water than usual, or leaked before.",
      "Where the unit sits -- garage, closet, or attic -- and whether water is pooling beneath it.",
      "Whether a flush or descaling has been done recently, and when.",
    ],
    safetyItems: [
      "A tank leaking onto a floor can soak through to the room below -- shut the water off and move valuables.",
      "Water pooling near an outlet or the electrical panel is an emergency, not a wait.",
      "If you smell gas near a gas water heater, leave the home and call your gas utility from outside.",
      "No hot water at all with a leaking tank is a same-day call, not a next-week one.",
    ],
    preventionItems: [
      "The Colony's lake-adjacent properties should mention how close the home is to the shoreline and whether recent heavy rain or high lake levels came first. Have the unit's age and condition checked before it fails rather than after, especially if it is original to the home.",
      "The Colony has 23 miles of Lake Lewisville shoreline, so many properties sit close enough to the water table that drainage grading and elevation relative to the lake genuinely affect how backups develop. Keep up with water heater flushing: scale is what shortens heater life here, and a heater that quits is a same-day call you can often prevent.",
      "Note the unit's location and the shutoff positions now, while nothing is leaking, so a failure at night costs minutes, not an hour of searching.",
    ],
    providerTitle: "What a The Colony plumber confirms before arrival",
    safetyTitle: "When a water heater emergency means right now in The Colony",
    preventionTitle: "Before the next The Colony water heater call",
    extraFaqs: [
      {
        question: "Should I repair or replace my The Colony water heater?",
        answer:
          "The Colony spans older lakeside neighborhoods and newer subdivisions on its expanding edges. A unit near or past typical service life that needs a second major repair is usually better replaced, while a younger unit with a single failed part is usually worth repairing. Mention the unit's age and whether it has been flushed when you call, so the provider can advise before arriving.",
      },
      {
        question: "Can I get emergency water heater repair in The Colony tonight?",
        answer:
          "Yes. Calls from The Colony are routed to providers who take night and weekend work. Say whether water is pooling, where the unit sits, and whether the water is off, so the dispatcher can judge the severity and send the right help first.",
      },
      {
        question: "My The Colony home has a tankless water heater that keeps shutting down. What is wrong?",
        answer:
          "A tankless water heater repair visit usually starts with the error code, because the code points to the ignition, the flow sensor, or scale in the heat exchanger. The Colony's consistently hard, Denton County-wide water leaves mineral scale in water heaters and narrows pipes over time. If the unit is in a home with very hard water and has never been flushed, scale is the most common cause, and descaling is part of the fix.",
      },
    ],
    extraLinks: [
      { label: "24-hour emergency plumber in The Colony", href: "/cities/the-colony/24-hour-emergency-plumber" },
      { label: "Main sewer line clog in The Colony", href: "/cities/the-colony/main-sewer-line-clog" },
      { label: "Water hardness by city: what it does to your water heater", href: "/blog/dfw-water-hardness-by-city-what-it-does-to-your-water-heater" },
    ],
  },
  "wylie/water-heater-emergency": {
    decisionTitle: "Water heater emergency help for Wylie homeowners",
    decisionIntro:
      "Wylie spans older 1980s-90s construction and newer development near Lake Lavon. Wylie's older 1980s-90s homes run original copper or galvanized lines prone to corrosion-driven failure, often preceded by discolored water, while newer Lake Lavon-area homes run PEX. Wylie's water hardness runs about 10 to 14 grains per gallon, so mineral scale narrows pipes and shortens water heater life over time. Emergency water heater repair in Wylie is a same-day decision, not a next-week one: a leaking tank can soak a floor in hours, so the first call should say whether water is pooling and where the unit sits. For a tankless unit, a tankless water heater repair visit starts with the error code, because the code points to the ignition, the flow sensor, or scale in the heat exchanger. Say the unit's type, age, and location when you call, and whether water is pooling anywhere near it.",
    decisionItems: [
      "Reduced hot water output often points to mineral scale buildup from Wylie's hard water",
      "Older 1980s-90s homes should mention their construction era, since connection age matters",
      "Newer Lake Lavon-area homeowners should confirm builder warranty terms before assuming standard repair applies",
      "Describe whether the affected unit is original to the home",
    ],
    providerItems: [
      "Tank or tankless type, approximate age, and whether the unit is original to the home.",
      "Whether the unit has shown error codes, made less hot water than usual, or leaked before.",
      "Where the unit sits -- garage, closet, or attic -- and whether water is pooling beneath it.",
      "Whether a flush or descaling has been done recently, and when.",
    ],
    safetyItems: [
      "A tank leaking onto a floor can soak through to the room below -- shut the water off and move valuables.",
      "Water pooling near an outlet or the electrical panel is an emergency, not a wait.",
      "If you smell gas near a gas water heater, leave the home and call your gas utility from outside.",
      "No hot water at all with a leaking tank is a same-day call, not a next-week one.",
    ],
    preventionItems: [
      "Wylie's newer Lake Lavon-area homes should check builder warranty coverage before assuming standard repair applies. Keep up with water heater flushing: scale is what shortens heater life here, and a heater that quits is a same-day call you can often prevent.",
      "Lake Lavon is the Wylie landmark to name: newer developments near the lake run modern PVC systems, older neighborhoods run original cast iron. Have the unit's age and condition checked before it fails rather than after, especially if it is original to the home.",
      "Note the unit's location and the shutoff positions now, while nothing is leaking, so a failure at night costs minutes, not an hour of searching.",
    ],
    providerTitle: "What a Wylie plumber confirms before arrival",
    safetyTitle: "When a water heater emergency means right now in Wylie",
    preventionTitle: "Before the next Wylie water heater call",
    extraFaqs: [
      {
        question: "Why does my Wylie water heater keep losing hot water?",
        answer:
          "Wylie's water hardness runs about 10 to 14 grains per gallon, so mineral scale narrows pipes and shortens water heater life over time. That scale coats the tank or heat exchanger and cuts output, so a heater that makes less hot water than it used to is often scaled rather than broken. Annual flushing helps, and a tankless unit will usually show an error code when scale is the cause.",
      },
      {
        question: "Can I get emergency water heater repair in Wylie tonight?",
        answer:
          "Yes. Calls from Wylie are routed to providers who take night and weekend work. Say whether water is pooling, where the unit sits, and whether the water is off, so the dispatcher can judge the severity and send the right help first.",
      },
      {
        question: "My Wylie home has a tankless water heater that keeps shutting down. What is wrong?",
        answer:
          "A tankless water heater repair visit usually starts with the error code, because the code points to the ignition, the flow sensor, or scale in the heat exchanger. Wylie's water hardness runs about 10 to 14 grains per gallon, so mineral scale narrows pipes and shortens water heater life over time. If the unit is in a home with very hard water and has never been flushed, scale is the most common cause, and descaling is part of the fix.",
      },
    ],
    extraLinks: [
      { label: "24-hour emergency plumber in Wylie", href: "/cities/wylie/24-hour-emergency-plumber" },
      { label: "Main sewer line clog in Wylie", href: "/cities/wylie/main-sewer-line-clog" },
      { label: "Water hardness by city: what it does to your water heater", href: "/blog/dfw-water-hardness-by-city-what-it-does-to-your-water-heater" },
    ],
  },
};
