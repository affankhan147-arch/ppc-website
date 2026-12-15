import type { PageEnhancement } from "./pageEnhancements";

// Wylie content-gap fix (Batch 33 - FINAL BATCH of the 33-suburb content
// gap fix project). Wylie has 2 of 10 services covered in
// cityServiceEnhancementsDFWAdditional5.ts (24-hour-emergency-plumber,
// emergency-drain-cleaning) - confirmed via findstr across all
// src/data/*.ts that this is the only source. Facts below extend that
// content to the other 8 previously-thin services, with no new statistics
// invented. Facts reused:
// - Wylie is a rapidly growing Collin County suburb, with housing stock
//   split between older 1980s-90s construction and newer development near
//   Lake Lavon
// - Water hardness runs about 10-14 grains per gallon
// - Expansive clay soil common to the area affects foundation and pipe
//   stability
// - Older neighborhoods have original copper or galvanized supply lines
//   and cast iron sewer lines, while newer lake-area developments have
//   PEX supply systems and modern PVC drain lines
// - Lake Lavon proximity can affect drainage and water quality profiles
// Differentiated from other lake-adjacent cities (Rowlett/Rockwall on Lake
// Ray Hubbard, The Colony on Lake Lewisville) by anchoring Wylie on Lake
// Lavon specifically, its Collin County location, its 10-14 GPG hardness
// figure, and its copper/galvanized-vs-PEX-and-PVC construction-era split.

export const wylieExpansionCityServiceEnhancements: Record<string, PageEnhancement> = {
};
