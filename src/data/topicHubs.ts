// Koray topical-authority hub wiring, within the scheduled 50-day plan only.
// Existing priority pages only: no new pages, no new clusters, no out-of-sequence
// expansion. Each hub has one owner page; spokes link up to the hub and across
// to siblings with distinct keyword anchors. PlumbingHands is a free referral
// service, not a plumbing company; nothing here claims licensing, reviews or prices.
export type TopicHubLink = { href: string; anchor: string; note: string };
export type TopicHub = { id: string; title: string; hub: TopicHubLink; spokes: TopicHubLink[] };

export const topicHubs: TopicHub[] = [
  {
    id: "emergency-plumbing-dfw",
    title: "Emergency plumbing in Dallas-Fort Worth",
    hub: { href: "/services/24-hour-emergency-plumber", anchor: "24-hour emergency plumber in DFW", note: "What counts as an emergency and what to do before you call." },
    spokes: [
      { href: "/services", anchor: "DFW plumbing services compared", note: "Emergency, drain, sewer and water-heater help side by side." },
      { href: "/cities/fort-worth", anchor: "emergency plumber in Fort Worth, TX", note: "Fort Worth housing, clay soil and first checks by home type." },
      { href: "/guides/dfw-emergency-plumbing-costs", anchor: "DFW emergency plumbing costs guide", note: "What drives an emergency quote and what to get in writing." },
    ],
  },
  {
    id: "drain-and-sewer-backups",
    title: "Drain and sewer backups",
    hub: { href: "/services/sink-and-shower-drain-backup", anchor: "sink and shower drain backup help", note: "When several fixtures back up together, start here." },
    spokes: [
      { href: "/blog/drain-backup-in-a-restaurant-what-owners-should-do-first", anchor: "restaurant drain backup: what owners do first", note: "Grease, floor drains and health-code first steps for owners." },
      { href: "/blog/bathtub-backing-up-when-toilet-flushes-what-causes-it", anchor: "bathtub backing up when the toilet flushes", note: "The vent and main-line causes behind this symptom." },
      { href: "/blog/sewer-camera-inspection-cost-dallas-fort-worth-what-it-finds", anchor: "sewer camera inspection in Dallas-Fort Worth", note: "What a camera finds before anyone quotes a repair." },
    ],
  },
  {
    id: "freeze-and-water-safety",
    title: "Freeze protection and water safety",
    hub: { href: "/guides/dfw-water-shutoff-freeze-checklist", anchor: "DFW water shutoff and freeze checklist", note: "Find, test and photograph your shutoff before a freeze." },
    spokes: [
      { href: "/blog/shower-water-suddenly-scalding-or-freezing-what-it-means", anchor: "shower water suddenly scalding or freezing", note: "Pressure-balance and water-heater causes, and scald risk." },
      { href: "/guides/dfw-polybutylene-pipe-replacement", anchor: "polybutylene pipe replacement in DFW", note: "How to identify polybutylene and plan a repipe." },
    ],
  },
];

export function hubForPath(path: string): TopicHub | undefined {
  return topicHubs.find(
    (hub) => hub.hub.href === path || hub.spokes.some((spoke) => spoke.href === path),
  );
}
