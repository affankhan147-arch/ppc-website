// PH-C-F7: review dates for the city and city-service templates. These are
// NOT first-published dates — contentDates.ts covers those for blog, guides,
// problems and tools. City and combo pages are template-driven and have no
// contentPublished entry, so they show a "Last reviewed" date instead.
//
// Dates are real git-history dates on master (last content commit touching
// each data source), not invented:
// - City pages: src/data/cities.ts last changed 2026-11-22
//   (commit 4497e80f, "KD gap fix: San Marcos, TX city page + 10 service
//   combos"). The pageEnhancements city entries are Sprint 2 staged work
//   (not yet on master); the city template itself is unchanged since the
//   Sprint 1 merge (2026-11-25) — but the city *data* was last reviewed on
//   2026-11-22, so that is the honest date.
// - City-service (combo) pages: src/data/services.ts last changed 2026-11-25
//   (commit 2c3f400f, Sprint 1).
// Do not hand-edit these to look fresh — update them only when the underlying
// city/combo data is actually re-reviewed.
export const cityPagesReviewed = "2026-11-22";
export const cityServicePagesReviewed = "2026-11-25";

export function reviewLabel(date: string): string {
  return new Date(`${date}T12:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC"
  });
}
