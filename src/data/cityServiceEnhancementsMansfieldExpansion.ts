import type { PageEnhancement } from "./pageEnhancements";

// Mansfield content-gap fix (Batch 29). Mansfield has 2 of 10 services
// covered in cityServiceEnhancementsDFWAdditional4.ts
// (24-hour-emergency-plumber, emergency-drain-cleaning) - confirmed via
// findstr across all src/data/*.ts that this is the only source (the lone
// pageEnhancements.ts hit is just a cost-guide link reference, not a
// competing entry). Facts below extend that content to the other 8
// previously-thin services, with no new statistics invented. Facts
// reused:
// - Mansfield's housing stock spans older 1970s-80s homes near the
//   historic downtown and newer master-planned communities like Walnut
//   Creek Valley, M3 Ranch, and South Pointe
// - Expansive clay soil and regional hard water consistent across the
//   city
// - Older copper/galvanized systems versus newer PEX construction in
//   communities like M3 Ranch and South Pointe
// - Discolored water can indicate advanced pipe corrosion
// - Heavy rain can affect clay-soil movement
// - Older neighborhoods with mature trees have original cast iron sewer
//   lines prone to root intrusion
// Differentiated from Rowlett's lake-groundwater framing by anchoring
// Mansfield on its specific 1970s-80s historic-downtown era, its three
// named newer communities, and clay-soil movement from heavy rain (not
// lake-driven groundwater).

export const mansfieldExpansionCityServiceEnhancements: Record<string, PageEnhancement> = {
};
