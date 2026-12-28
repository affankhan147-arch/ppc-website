// Keyword evidence (existing Ahrefs file only, 2026-12-14, plumbinghands.com
// comprehensive KD 0-20 / volume 5k CSV in workspace your_files): bathtub drain
// 6,400/mo KD 0 and tub drain 6,600/mo KD 0 support the bathtub spoke; sewer
// camera 48,000/mo KD 8 supports the sewer spoke; how to clean shower drain
// 69,000/mo KD 0 supports the sink-and-shower hub; bathroom plumbing 6,700/mo
// KD 3 supports /services. No qualifying KD<10 + volume>5,000 owner term was
// found in that file for fort-worth, 24-hour, restaurant, scalding, freeze,
// polybutylene, costs or licence (drain flies 60,000/mo is KD 18; pex plumbing
// 7,500/mo KD 6 is a repipe material, not the polybutylene owner term), so
// no keyword point is claimed for those pages. Volumes are never invented.
// Koray topical-authority hub wiring, within the scheduled 50-day plan only.
// Existing priority pages only: no new pages, no new clusters, no out-of-sequence
// expansion. Each hub has one owner page; spokes link up to the hub and across
// to siblings with distinct keyword anchors. PlumbingHands is a free referral
// service, not a plumbing company; nothing here claims licensing, reviews or prices.
export type TopicHubLink = { href: string; anchor: string; note: string; scope: string; boundary: string; boundaryHref: string; boundaryAnchor: string };
export type TopicHub = { id: string; title: string; ownerIntent: string; hub: TopicHubLink; spokes: TopicHubLink[] };

export const topicHubs: TopicHub[] = [
  {
    id: "emergency-plumbing-dfw",
    title: "Emergency plumbing in Dallas-Fort Worth",
    ownerIntent: "the metro-wide 24-hour emergency request",
    hub: { href: "/services/24-hour-emergency-plumber", anchor: "24-hour emergency plumber in DFW", note: "What counts as an emergency and what to do before you call.", scope: "Owns the metro-wide emergency request; city pages own their local version.", boundary: "the metro-wide emergency request, not choosing between service categories", boundaryHref: "/services", boundaryAnchor: "DFW plumbing services compared" },
    spokes: [
      { href: "/services", anchor: "DFW plumbing services compared", note: "Emergency, drain, sewer and water-heater help side by side.", scope: "Owns choosing between services, not any single emergency request.", boundary: "choosing between service categories, not the metro-wide emergency request itself", boundaryHref: "/services/24-hour-emergency-plumber", boundaryAnchor: "24-hour emergency plumber in DFW" },
      { href: "/cities/fort-worth", anchor: "emergency plumber in Fort Worth, TX", note: "Fort Worth housing, clay soil and first checks by home type.", scope: "Owns Fort Worth local intent only; the hub owns metro-wide DFW.", boundary: "Fort Worth local intent only, not the metro-wide DFW emergency request", boundaryHref: "/services/24-hour-emergency-plumber", boundaryAnchor: "24-hour emergency plumber in DFW" },
      { href: "/guides/dfw-emergency-plumbing-costs", anchor: "DFW emergency plumbing costs guide", note: "What drives an emergency quote and what to get in writing.", scope: "Owns quote factors; no price is promised by PlumbingHands.", boundary: "quote factors and what to get in writing, not the emergency request itself", boundaryHref: "/services/24-hour-emergency-plumber", boundaryAnchor: "24-hour emergency plumber in DFW" },
    ],
  },
  {
    id: "drain-and-sewer-backups",
    title: "Drain and sewer backups",
    ownerIntent: "several fixtures backing up together",
    hub: { href: "/services/sink-and-shower-drain-backup", anchor: "sink and shower drain backup help", note: "When several fixtures back up together, start here.", scope: "Owns the shared branch/main-line backup request.", boundary: "several fixtures backing up together, not one bathtub symptom on its own", boundaryHref: "/blog/bathtub-backing-up-when-toilet-flushes-what-causes-it", boundaryAnchor: "how to clean a bathtub drain" },
    spokes: [
      { href: "/blog/drain-backup-in-a-restaurant-what-owners-should-do-first", anchor: "restaurant drain backup: what owners do first", note: "Grease, floor drains and health-code first steps for owners.", scope: "Owns commercial kitchen and grease-trap intent only.", boundary: "commercial kitchen and grease-trap backups only, not a home shared-drain backup", boundaryHref: "/services/sink-and-shower-drain-backup", boundaryAnchor: "sink and shower drain backup help" },
      { href: "/blog/bathtub-backing-up-when-toilet-flushes-what-causes-it", anchor: "how to clean a bathtub drain", note: "Bathtub won't drain (590/mo KD8, v3): vent and main-line causes behind this symptom.", scope: "Owns this one symptom pattern, not the backup request itself.", boundary: "this one symptom pattern only, not the shared-drain backup request", boundaryHref: "/services/sink-and-shower-drain-backup", boundaryAnchor: "sink and shower drain backup help" },
      { href: "/blog/sewer-camera-inspection-cost-dallas-fort-worth-what-it-finds", anchor: "sewer camera inspection in Dallas-Fort Worth", note: "Sewer camera inspection price and worth-it checks (v3): what a camera finds before anyone quotes a repair.", scope: "Owns camera diagnosis before a repair quote.", boundary: "camera diagnosis before a repair quote, not the backup request itself", boundaryHref: "/services/sink-and-shower-drain-backup", boundaryAnchor: "sink and shower drain backup help" },
    ],
  },
  {
    id: "freeze-and-water-safety",
    title: "Freeze protection and water safety",
    ownerIntent: "shutoff, freeze prep and burst-pipe first steps",
    hub: { href: "/guides/dfw-water-shutoff-freeze-checklist", anchor: "DFW water shutoff and freeze checklist", note: "Find, test and photograph your shutoff before a freeze.", scope: "Owns the shutoff and freeze routine for DFW homes.", boundary: "the shutoff and freeze routine, not polybutylene identification or repipe planning", boundaryHref: "/guides/dfw-polybutylene-pipe-replacement", boundaryAnchor: "polybutylene pipe replacement in DFW" },
    spokes: [
      { href: "/blog/shower-water-suddenly-scalding-or-freezing-what-it-means", anchor: "shower water suddenly scalding or freezing", note: "Hot shower temperature and shower-only-hot-water causes (v3): pressure-balance valve and scald risk.", scope: "Owns shower temperature swings and valve causes only.", boundary: "shower temperature swings and valve causes only, not the freeze shutoff routine", boundaryHref: "/guides/dfw-water-shutoff-freeze-checklist", boundaryAnchor: "DFW water shutoff and freeze checklist" },
      { href: "/guides/how-to-verify-a-texas-plumber-license", anchor: "how to verify a Texas plumber license", note: "Texas plumber license verification (70/mo KD0, v3): TSBPE lookup fields and stop signs before work starts.", scope: "Owns verifying the independent provider; PlumbingHands needs no licence as a referral service.", boundary: "verifying the provider licence only, not freeze shutoff steps", boundaryHref: "/guides/dfw-water-shutoff-freeze-checklist", boundaryAnchor: "DFW water shutoff and freeze checklist" },
      { href: "/guides/dfw-polybutylene-pipe-replacement", anchor: "polybutylene pipe replacement in DFW", note: "How to identify polybutylene and plan a repipe.", scope: "Owns PB2110 identification, insurance and repipe planning.", boundary: "PB2110 identification, insurance and repipe planning, not the freeze shutoff routine", boundaryHref: "/guides/dfw-water-shutoff-freeze-checklist", boundaryAnchor: "DFW water shutoff and freeze checklist" },
    ],
  },
];

export function hubForPath(path: string): TopicHub | undefined {
  return topicHubs.find(
    (hub) => hub.hub.href === path || hub.spokes.some((spoke) => spoke.href === path),
  );
}

// Koray partition audit 28 Dec 2026: core = owner intent; border = adjacent
// hub, link with boundary anchor only; outer = supporting query, never a page.
// Missing hubs (1009 file): water-heater, slab-leak, toilet, leak-detection
// have no owner in topicHubs yet — do NOT create pages ahead of 50-day plan;
// their terms stay outer/supporting on /services until plan sequence opens them.
export const clusterPartition: Record<string, { hub: string; zone: "core" | "border" | "outer"; anchor: string }> = {
  "/services/24-hour-emergency-plumber": { hub: "emergency-plumbing-dfw", zone: "core", anchor: "24-hour emergency plumber in DFW" },
  "/services": { hub: "emergency-plumbing-dfw", zone: "border", anchor: "DFW plumbing services compared" },
  "/cities/fort-worth": { hub: "emergency-plumbing-dfw", zone: "border", anchor: "emergency plumber in Fort Worth, TX" },
  "/guides/dfw-emergency-plumbing-costs": { hub: "emergency-plumbing-dfw", zone: "border", anchor: "DFW emergency plumbing costs guide" },
  "/services/sink-and-shower-drain-backup": { hub: "drain-and-sewer-backups", zone: "core", anchor: "sink and shower drain backup help" },
  "/blog/drain-backup-in-a-restaurant-what-owners-should-do-first": { hub: "drain-and-sewer-backups", zone: "border", anchor: "restaurant drain backup: what owners do first" },
  "/blog/bathtub-backing-up-when-toilet-flushes-what-causes-it": { hub: "drain-and-sewer-backups", zone: "border", anchor: "how to clean a bathtub drain" },
  "/blog/sewer-camera-inspection-cost-dallas-fort-worth-what-it-finds": { hub: "drain-and-sewer-backups", zone: "border", anchor: "sewer camera inspection in Dallas-Fort Worth" },
  "/guides/dfw-water-shutoff-freeze-checklist": { hub: "freeze-and-water-safety", zone: "core", anchor: "DFW water shutoff and freeze checklist" },
  "/blog/shower-water-suddenly-scalding-or-freezing-what-it-means": { hub: "freeze-and-water-safety", zone: "border", anchor: "shower water suddenly scalding or freezing" },
  "/guides/dfw-polybutylene-pipe-replacement": { hub: "freeze-and-water-safety", zone: "border", anchor: "polybutylene pipe replacement in DFW" },
  // Licence is trust/verification, NOT freeze: border link only, own cluster when plan opens it.
  "/guides/how-to-verify-a-texas-plumber-license": { hub: "freeze-and-water-safety", zone: "outer", anchor: "how to verify a Texas plumber license" },
};
