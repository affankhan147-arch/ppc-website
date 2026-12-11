// Prune decision — 11 Dec 2026 (user-approved, tracker task #60).
//
// These 46 city/service combo pages (23 small cities x commercial-emergency-
// plumbing + same-day-plumber-connection) are the weakest-demand subset of
// the zero-impression set from the 7 Dec 2026 diagnosis: Google never showed
// them in 3 months of Search Console data (6 Sep - 3 Dec 2026), and they are
// near-duplicates of their sibling combos (doorway risk). They are pruned
// from the index only: each page stays live (200) with content and internal
// links unchanged, emits robots noindex,follow, and is excluded from the
// sitemap. Fully reversible: empty this set (one edit) to restore indexing
// and sitemap inclusion for all 46.

const PRUNED_COMBO_KEYS = new Set<string>([
  "allen/commercial-emergency-plumbing",
  "allen/same-day-plumber-connection",
  "bedford/commercial-emergency-plumbing",
  "bedford/same-day-plumber-connection",
  "carrollton/commercial-emergency-plumbing",
  "carrollton/same-day-plumber-connection",
  "cedar-hill/commercial-emergency-plumbing",
  "cedar-hill/same-day-plumber-connection",
  "desoto/commercial-emergency-plumbing",
  "desoto/same-day-plumber-connection",
  "duncanville/commercial-emergency-plumbing",
  "duncanville/same-day-plumber-connection",
  "euless/commercial-emergency-plumbing",
  "euless/same-day-plumber-connection",
  "flower-mound/commercial-emergency-plumbing",
  "flower-mound/same-day-plumber-connection",
  "grand-prairie/commercial-emergency-plumbing",
  "grand-prairie/same-day-plumber-connection",
  "grapevine/commercial-emergency-plumbing",
  "grapevine/same-day-plumber-connection",
  "houston/commercial-emergency-plumbing",
  "houston/same-day-plumber-connection",
  "hurst/commercial-emergency-plumbing",
  "hurst/same-day-plumber-connection",
  "keller/commercial-emergency-plumbing",
  "keller/same-day-plumber-connection",
  "lewisville/commercial-emergency-plumbing",
  "lewisville/same-day-plumber-connection",
  "mansfield/commercial-emergency-plumbing",
  "mansfield/same-day-plumber-connection",
  "mesquite/commercial-emergency-plumbing",
  "mesquite/same-day-plumber-connection",
  "richardson/commercial-emergency-plumbing",
  "richardson/same-day-plumber-connection",
  "rockwall/commercial-emergency-plumbing",
  "rockwall/same-day-plumber-connection",
  "rowlett/commercial-emergency-plumbing",
  "rowlett/same-day-plumber-connection",
  "san-antonio/commercial-emergency-plumbing",
  "san-antonio/same-day-plumber-connection",
  "southlake/commercial-emergency-plumbing",
  "southlake/same-day-plumber-connection",
  "the-colony/commercial-emergency-plumbing",
  "the-colony/same-day-plumber-connection",
  "wylie/commercial-emergency-plumbing",
  "wylie/same-day-plumber-connection",
]);

export function isPrunedCombo(citySlug: string, serviceSlug: string): boolean {
  return PRUNED_COMBO_KEYS.has(`${citySlug}/${serviceSlug}`);
}

export function isPrunedComboPath(path: string): boolean {
  if (!path.startsWith("/cities/")) return false;
  return PRUNED_COMBO_KEYS.has(path.slice("/cities/".length));
}
