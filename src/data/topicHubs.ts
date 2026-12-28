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
    hub: { href: "/guides/dfw-water-shutoff-freeze-checklist", anchor: "DFW water shutoff and freeze checklist", note: "Find, test and photograph your shutoff before a freeze.", scope: "Owns the shutoff and freeze routine for DFW homes.", boundary: "the shutoff and freeze routine, not burst-pipe repair after a pipe has split", boundaryHref: "/services/burst-pipe-emergency", boundaryAnchor: "burst pipe emergency help in DFW" },
    spokes: [
      { href: "/guides/dfw-freeze-history", anchor: "DFW freeze history and cold-snap pattern", note: "Past DFW freezes and what they did to home plumbing.", scope: "Owns freeze history and pattern context only.", boundary: "freeze history and pattern, not the shutoff routine itself", boundaryHref: "/guides/dfw-water-shutoff-freeze-checklist", boundaryAnchor: "DFW water shutoff and freeze checklist" },
      { href: "/tools/freeze-watch-widget", anchor: "DFW freeze watch widget", note: "Freeze-risk watch tool for DFW homes.", scope: "Owns the freeze-risk watch tool only.", boundary: "the freeze-risk watch tool, not burst-pipe repair", boundaryHref: "/services/burst-pipe-emergency", boundaryAnchor: "burst pipe emergency help in DFW" },
    ],
  },
  {
    id: "gutter-dfw",
    title: "Gutter services in Dallas-Fort Worth",
    ownerIntent: "gutter cleaning, repair, guards and installation as a plumbing-adjacent service",
    hub: { href: "/services/gutter-services", anchor: "gutter services in DFW", note: "Cleaning, repair, guards or installation: choose by symptom.", scope: "Owns choosing between gutter services; gutter work only, not roof repair.", boundary: "gutter work only, not roof repair", boundaryHref: "/services/gutter-repair", boundaryAnchor: "gutter repair in DFW" },
    spokes: [
      { href: "/services/gutter-cleaning-service", anchor: "gutter cleaning service in DFW", note: "Blocked, overflowing gutters cleared and checked.", scope: "Owns gutter cleaning intent only.", boundary: "gutter cleaning only, not gutter repair or replacement", boundaryHref: "/services/gutter-services", boundaryAnchor: "gutter services in DFW" },
      { href: "/services/gutter-repair", anchor: "gutter repair in DFW", note: "Leaks, sagging runs and joint failures repaired.", scope: "Owns gutter repair intent only; not roof repair.", boundary: "gutter repair only, not roof repair or full installation", boundaryHref: "/services/gutter-services", boundaryAnchor: "gutter services in DFW" },
      { href: "/services/gutter-guards", anchor: "gutter guards in DFW", note: "Guard types, fit and leaf-load limits.", scope: "Owns gutter guard choice and fitting intent only.", boundary: "gutter guards only, not cleaning or installation of new gutters", boundaryHref: "/services/gutter-services", boundaryAnchor: "gutter services in DFW" },
      { href: "/services/gutter-installation", anchor: "gutter installation in DFW", note: "New runs, sizing and downspout placement.", scope: "Owns new gutter installation intent only.", boundary: "new gutter installation only, not repair of existing runs", boundaryHref: "/services/gutter-services", boundaryAnchor: "gutter services in DFW" },
    ],
  },
  {
    id: "trust-verification-texas",
    title: "Verifying a Texas plumbing provider",
    ownerIntent: "licence verification and insurance-claim paperwork before work starts",
    hub: { href: "/guides/how-to-verify-a-texas-plumber-license", anchor: "how to verify a Texas plumber license", note: "Texas plumber license verification (70/mo KD0, v3): TSBPE lookup fields and stop signs before work starts.", scope: "Owns verifying the independent provider; PlumbingHands needs no licence as a referral service.", boundary: "verifying the provider, not freeze or emergency steps", boundaryHref: "/guides/texas-insurance-plumbing-claims", boundaryAnchor: "Texas plumbing insurance claims guide" },
    spokes: [
      { href: "/guides/texas-insurance-plumbing-claims", anchor: "Texas plumbing insurance claims guide", note: "Documentation and claim steps after plumbing damage in Texas.", scope: "Owns insurance-claim paperwork intent only; no claim outcome is promised.", boundary: "insurance-claim paperwork only, not verifying the provider licence", boundaryHref: "/guides/how-to-verify-a-texas-plumber-license", boundaryAnchor: "how to verify a Texas plumber license" },
    ],
  },
  {
    id: "water-heater-dfw",
    title: "Water heater help in Dallas-Fort Worth",
    ownerIntent: "no hot water, tankless and heater replacement decisions",
    hub: { href: "/services/water-heater-not-heating", anchor: "water heater not heating help in DFW", note: "No hot water: first checks before a repair or replacement quote.", scope: "Owns the no-hot-water request for tank and tankless homes.", boundary: "no hot water diagnosis, not shower-valve temperature swings", boundaryHref: "/blog/shower-water-suddenly-scalding-or-freezing-what-it-means", boundaryAnchor: "shower water suddenly scalding or freezing" },
    spokes: [
      { href: "/services/tankless-water-heater-repair", anchor: "tankless water heater repair in DFW", note: "Tankless error codes, descaling and ignition faults.", scope: "Owns tankless repair intent only.", boundary: "tankless repair only, not tank replacement decisions", boundaryHref: "/services/water-heater-not-heating", boundaryAnchor: "water heater not heating help in DFW" },
      { href: "/services/water-heater-emergency", anchor: "water heater emergency help in DFW", note: "Leaking or bursting heater: shutoff and first steps.", scope: "Owns leaking-heater emergency intent only.", boundary: "a leaking heater emergency, not routine no-hot-water diagnosis", boundaryHref: "/services/water-heater-not-heating", boundaryAnchor: "water heater not heating help in DFW" },
      { href: "/guides/dfw-water-heater-lifespan", anchor: "DFW water heater lifespan guide", note: "Age, anode and lifespan planning for DFW heaters.", scope: "Owns lifespan and age-planning intent only.", boundary: "lifespan planning only, not the repair request itself", boundaryHref: "/services/water-heater-not-heating", boundaryAnchor: "water heater not heating help in DFW" },
      { href: "/tools/water-heater-repair-or-replace-calculator", anchor: "water heater repair or replace calculator", note: "Compare repair against replacement with your own inputs.", scope: "Owns the repair-or-replace comparison tool only; no price is promised.", boundary: "the comparison tool only, not a repair quote", boundaryHref: "/services/water-heater-not-heating", boundaryAnchor: "water heater not heating help in DFW" },
      { href: "/blog/shower-water-suddenly-scalding-or-freezing-what-it-means", anchor: "shower water suddenly scalding or freezing", note: "Hot shower temperature and shower-only-hot-water causes (v3): pressure-balance valve and scald risk.", scope: "Owns shower temperature swings and valve causes only.", boundary: "shower temperature swings and valve causes only, not whole-home no hot water", boundaryHref: "/services/water-heater-not-heating", boundaryAnchor: "water heater not heating help in DFW" },
    ],
  },
  {
    id: "leak-detection-dfw",
    title: "Leak detection and repair in Dallas-Fort Worth",
    ownerIntent: "finding and repairing water leaks outside the slab",
    hub: { href: "/services/water-leak-repair", anchor: "water leak repair in DFW", note: "Hidden and visible water leaks located and repaired.", scope: "Owns general water-leak repair; under-slab leaks belong to the slab hub.", boundary: "general water leaks, not under-slab leaks", boundaryHref: "/services/slab-leak-repair", boundaryAnchor: "slab leak repair in DFW" },
    spokes: [
      { href: "/services/gas-leak-detection", anchor: "gas leak detection in DFW", note: "Gas smell and carbon-monoxide safety first steps.", scope: "Owns gas-leak intent only; leave and call emergency services for strong gas smell.", boundary: "gas leaks only, not water-leak repair", boundaryHref: "/services/water-leak-repair", boundaryAnchor: "water leak repair in DFW" },
      { href: "/tools/dfw-leak-cost-calculator", anchor: "DFW leak cost calculator", note: "Estimate leak repair inputs with your own numbers.", scope: "Owns the leak cost comparison tool only; no price is promised.", boundary: "the cost tool only, not the leak repair request", boundaryHref: "/services/water-leak-repair", boundaryAnchor: "water leak repair in DFW" },
    ],
  },
  {
    id: "toilet-dfw",
    title: "Toilet help in Dallas-Fort Worth",
    ownerIntent: "toilet backup, overflow, leak and installation decisions",
    hub: { href: "/services/toilet-backup", anchor: "toilet backup help in DFW", note: "Toilet backing up: branch line or main line first checks.", scope: "Owns the toilet backup request.", boundary: "a toilet backup, not an overflowing bowl emergency or a base leak", boundaryHref: "/services/toilet-overflow-emergency", boundaryAnchor: "toilet overflow emergency help in DFW" },
    spokes: [
      { href: "/services/toilet-overflow-emergency", anchor: "toilet overflow emergency help in DFW", note: "Overflowing toilet: shutoff valve and first steps.", scope: "Owns overflowing-toilet emergency intent only.", boundary: "an overflowing toilet emergency, not a slow backup", boundaryHref: "/services/toilet-backup", boundaryAnchor: "toilet backup help in DFW" },
      { href: "/services/toilet-leak-repair", anchor: "toilet leak repair in DFW", note: "Base, tank and supply-line toilet leaks repaired.", scope: "Owns toilet leak intent only.", boundary: "toilet leaks only, not backups or installation", boundaryHref: "/services/toilet-backup", boundaryAnchor: "toilet backup help in DFW" },
      { href: "/tools/toilet-installation-cost-calculator", anchor: "toilet installation cost calculator", note: "Compare installation inputs with your own numbers.", scope: "Owns the installation cost tool only; no price is promised.", boundary: "the installation cost tool only, not a backup request", boundaryHref: "/services/toilet-backup", boundaryAnchor: "toilet backup help in DFW" },
    ],
  },
  {
    id: "slab-leak-dfw",
    title: "Slab leak help in Dallas-Fort Worth",
    ownerIntent: "under-slab leak detection and repair decisions",
    hub: { href: "/services/slab-leak-repair", anchor: "slab leak repair in DFW", note: "Under-slab leaks located, isolated and repaired.", scope: "Owns under-slab leak repair; general leaks belong to the leak hub.", boundary: "under-slab leaks only, not general water leaks", boundaryHref: "/services/water-leak-repair", boundaryAnchor: "water leak repair in DFW" },
    spokes: [
      { href: "/guides/dfw-slab-leaks", anchor: "DFW slab leaks guide", note: "Clay soil, foundation movement and slab leak signs in DFW.", scope: "Owns slab leak signs and local context only.", boundary: "slab leak signs and context, not the repair request itself", boundaryHref: "/services/slab-leak-repair", boundaryAnchor: "slab leak repair in DFW" },
      { href: "/tools/slab-leak-repair-cost-calculator", anchor: "slab leak repair cost calculator", note: "Compare slab repair inputs with your own numbers.", scope: "Owns the slab cost comparison tool only; no price is promised.", boundary: "the cost tool only, not a slab repair quote", boundaryHref: "/services/slab-leak-repair", boundaryAnchor: "slab leak repair in DFW" },
    ],
  },
  {
    id: "repiping-dfw",
    title: "Whole-house repiping in Dallas-Fort Worth",
    ownerIntent: "repiping decisions and polybutylene identification",
    hub: { href: "/services/whole-house-repiping", anchor: "whole house repiping in DFW", note: "Whole-house repipe scope, materials and sequencing.", scope: "Owns the whole-house repiping request.", boundary: "whole-house repiping, not polybutylene identification alone", boundaryHref: "/guides/dfw-polybutylene-pipe-replacement", boundaryAnchor: "polybutylene pipe replacement in DFW" },
    spokes: [
      { href: "/guides/dfw-polybutylene-pipe-replacement", anchor: "polybutylene pipe replacement in DFW", note: "How to identify polybutylene and plan a repipe.", scope: "Owns PB2110 identification, insurance and repipe planning.", boundary: "PB2110 identification and planning, not the freeze shutoff routine", boundaryHref: "/services/whole-house-repiping", boundaryAnchor: "whole house repiping in DFW" },
      { href: "/tools/repipe-cost-calculator", anchor: "repipe cost calculator", note: "Compare repipe inputs with your own numbers.", scope: "Owns the repipe cost comparison tool only; no price is promised.", boundary: "the cost tool only, not a repiping quote", boundaryHref: "/services/whole-house-repiping", boundaryAnchor: "whole house repiping in DFW" },
    ],
  },
  {
    id: "burst-pipe-dfw",
    title: "Burst pipe help in Dallas-Fort Worth",
    ownerIntent: "burst pipe repair after a pipe has split",
    hub: { href: "/services/burst-pipe-emergency", anchor: "burst pipe emergency help in DFW", note: "Burst pipe: shutoff, drain-down and repair first steps.", scope: "Owns burst-pipe repair after a split; freeze prevention belongs to the freeze hub.", boundary: "burst repair after a split, not freeze prevention", boundaryHref: "/guides/dfw-water-shutoff-freeze-checklist", boundaryAnchor: "DFW water shutoff and freeze checklist" },
    spokes: [
      { href: "/services/burst-pipe-what-to-do", anchor: "what to do when a pipe bursts", note: "Minute-by-minute first steps when a pipe bursts.", scope: "Owns immediate first-steps intent only.", boundary: "immediate first steps only, not the repair request itself", boundaryHref: "/services/burst-pipe-emergency", boundaryAnchor: "burst pipe emergency help in DFW" },
      { href: "/guides/dfw-burst-pipes", anchor: "DFW burst pipes guide", note: "Why DFW pipes burst and how homes are protected.", scope: "Owns burst causes and prevention context only.", boundary: "burst causes and prevention, not emergency repair", boundaryHref: "/services/burst-pipe-emergency", boundaryAnchor: "burst pipe emergency help in DFW" },
    ],
  },
];

export function hubForPath(path: string): TopicHub | undefined {
  return topicHubs.find(
    (hub) => hub.hub.href === path || hub.spokes.some((spoke) => spoke.href === path),
  );
}

// Koray partition audit 29 Dec 2026 (v4 keywords, 475 usable new rows after
// dropping 28 duplicates vs the 1,009 file, 1 vs v3 and 1 internal pair):
// core = hub owner intent; border = spoke/boundary page, link with its unique
// anchor only; outer = supporting query, never a page. Registry 3 -> 11 hubs,
// existing owners only, no new slugs. Licence moved freeze(outer) -> trust
// (core); polybutylene freeze -> repiping border; scalding freeze ->
// water-heater border. Trust evidence is thin (8 v4 rows): licence +
// insurance only, no invented trust content. Supporting-only and city-variant
// v4 rows are never anchors.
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
  "/guides/dfw-freeze-history": { hub: "freeze-and-water-safety", zone: "border", anchor: "DFW freeze history and cold-snap pattern" },
  "/tools/freeze-watch-widget": { hub: "freeze-and-water-safety", zone: "border", anchor: "DFW freeze watch widget" },
  "/services/gutter-services": { hub: "gutter-dfw", zone: "core", anchor: "gutter services in DFW" },
  "/services/gutter-cleaning-service": { hub: "gutter-dfw", zone: "border", anchor: "gutter cleaning service in DFW" },
  "/services/gutter-repair": { hub: "gutter-dfw", zone: "border", anchor: "gutter repair in DFW" },
  "/services/gutter-guards": { hub: "gutter-dfw", zone: "border", anchor: "gutter guards in DFW" },
  "/services/gutter-installation": { hub: "gutter-dfw", zone: "border", anchor: "gutter installation in DFW" },
  "/guides/how-to-verify-a-texas-plumber-license": { hub: "trust-verification-texas", zone: "core", anchor: "how to verify a Texas plumber license" },
  "/guides/texas-insurance-plumbing-claims": { hub: "trust-verification-texas", zone: "border", anchor: "Texas plumbing insurance claims guide" },
  "/services/water-heater-not-heating": { hub: "water-heater-dfw", zone: "core", anchor: "water heater not heating help in DFW" },
  "/services/tankless-water-heater-repair": { hub: "water-heater-dfw", zone: "border", anchor: "tankless water heater repair in DFW" },
  "/services/water-heater-emergency": { hub: "water-heater-dfw", zone: "border", anchor: "water heater emergency help in DFW" },
  "/guides/dfw-water-heater-lifespan": { hub: "water-heater-dfw", zone: "border", anchor: "DFW water heater lifespan guide" },
  "/tools/water-heater-repair-or-replace-calculator": { hub: "water-heater-dfw", zone: "border", anchor: "water heater repair or replace calculator" },
  "/blog/shower-water-suddenly-scalding-or-freezing-what-it-means": { hub: "water-heater-dfw", zone: "border", anchor: "shower water suddenly scalding or freezing" },
  "/services/water-leak-repair": { hub: "leak-detection-dfw", zone: "core", anchor: "water leak repair in DFW" },
  "/services/gas-leak-detection": { hub: "leak-detection-dfw", zone: "border", anchor: "gas leak detection in DFW" },
  "/tools/dfw-leak-cost-calculator": { hub: "leak-detection-dfw", zone: "border", anchor: "DFW leak cost calculator" },
  "/services/toilet-backup": { hub: "toilet-dfw", zone: "core", anchor: "toilet backup help in DFW" },
  "/services/toilet-overflow-emergency": { hub: "toilet-dfw", zone: "border", anchor: "toilet overflow emergency help in DFW" },
  "/services/toilet-leak-repair": { hub: "toilet-dfw", zone: "border", anchor: "toilet leak repair in DFW" },
  "/tools/toilet-installation-cost-calculator": { hub: "toilet-dfw", zone: "border", anchor: "toilet installation cost calculator" },
  "/services/slab-leak-repair": { hub: "slab-leak-dfw", zone: "core", anchor: "slab leak repair in DFW" },
  "/guides/dfw-slab-leaks": { hub: "slab-leak-dfw", zone: "border", anchor: "DFW slab leaks guide" },
  "/tools/slab-leak-repair-cost-calculator": { hub: "slab-leak-dfw", zone: "border", anchor: "slab leak repair cost calculator" },
  "/services/whole-house-repiping": { hub: "repiping-dfw", zone: "core", anchor: "whole house repiping in DFW" },
  "/guides/dfw-polybutylene-pipe-replacement": { hub: "repiping-dfw", zone: "border", anchor: "polybutylene pipe replacement in DFW" },
  "/tools/repipe-cost-calculator": { hub: "repiping-dfw", zone: "border", anchor: "repipe cost calculator" },
  "/services/burst-pipe-emergency": { hub: "burst-pipe-dfw", zone: "core", anchor: "burst pipe emergency help in DFW" },
  "/services/burst-pipe-what-to-do": { hub: "burst-pipe-dfw", zone: "border", anchor: "what to do when a pipe bursts" },
  "/guides/dfw-burst-pipes": { hub: "burst-pipe-dfw", zone: "border", anchor: "DFW burst pipes guide" },
};
