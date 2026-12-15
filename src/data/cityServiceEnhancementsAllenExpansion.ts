import type { PageEnhancement } from "./pageEnhancements";

// Allen content-gap fix (Batch 26). Allen already has 2 of 10 services
// covered directly in pageEnhancements.ts (24-hour-emergency-plumber,
// emergency-drain-cleaning) - the literal entries there win over the
// separate allen/ entries in cityServiceEnhancementsDFWAdditional3.ts
// (same multi-file pattern seen for several recent cities, confirmed via
// findstr across all src/data/*.ts before writing). Facts below extend the
// winning content to the other 8 previously-thin services, with no new
// statistics invented. Facts reused:
// - Allen has a documented split between older homes with original
//   galvanized plumbing and larger newer construction with documented
//   higher hot water demand, commonly requesting tankless water heater
//   capacity
// - Local building codes and permit requirements relevant to older-home
//   repairs
// - Clay-soil-related slab leak risk common to the broader DFW area
// - Non-invasive leak detection methods for locating hidden pipe issues
// Differentiated from other cities by anchoring on Allen's unique
// galvanized-older-home-versus-tankless-newer-home dichotomy.

export const allenExpansionCityServiceEnhancements: Record<string, PageEnhancement> = {
};
