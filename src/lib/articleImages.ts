import { cityServiceHeroImages } from "./cityServiceImages";

// Unique-image rule (14 Dec 2026): every page/card gets its own photograph.
// Pool: 292 unique Pexels photos (200 original + 92 added 15 Dec 2026, IDs verified live).
// Segments: slug 0-110, homepage grid 111-146, static seeds 147-177, cities 178-211,
// unmapped blog slugs 212+, missing city+service combos after blog segment.
// Slug assignments 0-110, homepage grid segment, then unique seeds for static/tool/city pages.
const photoIds: number[] = [
  10473003,10833563,10961064,12105083,12171965,12271457,127726,12820420,13068674,13312223,13455959,13720325,
  14772512,14823609,15206136,16501284,16509869,16524999,16718612,17063686,17096179,175039,19140578,19730402,
  19841125,20046689,20351518,20528621,220612,2339722,27354189,28178442,28447774,28447776,29226620,29399427,
  30271979,31213992,31573260,32588548,32662273,33388390,33404353,33405084,33405139,34295406,34304714,34927382,
  35290675,3855223,38671341,3877525,40236818,4036300,40991751,4154979,4194862,4239015,4440143,4792478,
  5658852,5691682,5711732,5767957,586019,5872466,5974048,6024540,6032425,6045338,6152791,6198661,
  6419128,6438751,6444256,6471926,6471946,6471947,6471969,6474298,6587852,6758780,6758783,6980735,
  6987722,7005448,7018822,7019367,7031566,7031870,7031871,7031872,7031873,7031874,7031875,7031876,
  7031877,7031878,7031879,7031880,7031881,7031882,7031883,7031884,7031885,7060906,7061067,709749,
  7220892,7238606,7354042,7491106,7579012,7587734,7601086,7614405,7641231,7717858,7746085,7746086,
  7746087,7746088,7746089,7746090,7746091,7746092,7746093,7746094,7746095,7746096,7746097,7746098,
  7746099,7746100,7746101,7746102,7746103,7746104,7746105,7746106,7746107,7746108,7746109,7746110,
  7746111,7746112,7746113,7746114,7746115,7746116,7746117,7746118,7746119,7746120,7746121,7746122,
  7746123,7746124,7746125,7746126,7746127,7746128,7746129,7746130,7746131,7746132,7746133,7746134,
  7746135,7746136,7746137,7746138,7746139,7746140,7746141,7746142,7746143,7746144,7746145,7746146,
  7746147,7746148,7746149,7746150,7746952,7836293,7859953,7937292,7937300,8082232,8089265,8113772,
  8278494,8486975,861414,8720964,8925980,8940464,8961527,9556616,10117701,10117702,10280891,11270563,
  115554,12142829,12778827,145512,14845870,15147270,15165681,17180355,1869493,19846356,19882102,19916716,
  210881,23528420,30335240,30790162,31448646,32388428,32633673,33919806,3421636,34295401,34295402,35709290,
  37085794,3741317,3761559,3761560,3769114,3847549,3847553,3847573,3847579,3868136,3943901,3944860,
  3944863,3973137,3973152,3973164,39885416,4098187,4107306,4155477,4194863,4194980,4194982,4919435,
  5269486,5495066,5699778,5699783,5700194,5710332,5794263,5853941,6253786,6316062,6394615,6593608,
  6634890,6692358,6724354,6782573,6810866,6811361,6811372,6899450,7019716,7020000,7020044,7020316,
  7020352,7166624,7167060,7227646,7365395,7365400,7480242,7540627,8482693,8678665,8703532,8703535,
  8926103,8980182,9462642,9562388,
];
const uniquePhotos: string[] = photoIds.map(
  (id) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=800`
);

const slugPhotoIndex: Record<string, number> = Object.fromEntries(
  "24-hour-emergency-plumber emergency-drain-cleaning main-sewer-line-clog toilet-overflow-emergency burst-pipe-emergency water-heater-emergency sewer-backup-help commercial-emergency-plumbing same-day-plumber-connection sink-and-shower-drain-backup emergency-plumbing-under-200 toilet-backup water-heater-not-heating burst-pipe-what-to-do slab-leak-repair gas-leak-detection hydro-jetting sewer-line-repair tankless-water-heater-repair toilet-leak-repair water-leak-repair whole-house-repiping water-backing-up-in-shower-and-toilet sewer-smell-in-bathroom toilet-overflowing-will-not-stop kitchen-sink-backing-up bathtub-drain-backing-up floor-drain-backing-up gurgling-toilet-and-slow-drains main-sewer-line-signs burst-pipe-first-steps water-heater-leaking-emergency no-hot-water-emergency ceiling-leak-from-plumbing outdoor-cleanout-overflowing washing-machine-drain-backing-up water-shutoff-valve-will-not-close drain-cleaning-cost-dfw sewer-line-clog-cost-guide water-heater-emergency-cost-guide burst-pipe-emergency-cost-guide emergency-leak-repair-cost-dfw tankless-water-heater-installation-cost hydro-jetting-cost-dfw sewer-line-repair-trenchless-cost property-manager-plumbing-emergency-triage-sheet how-to-verify-a-texas-plumbers-license can-homeowners-legally-do-their-own-plumbing-in-texas does-homeowners-insurance-cover-a-plumbing-leak-in-texas frozen-pipes-dallas-fort-worth-prevention-before-the-next-freeze slab-leak-warning-signs-dallas-fort-worth-homeowners sudden-low-water-pressure-in-dallas-home-what-it-means garbage-disposal-humming-not-turning-what-it-means tankless-water-heater-not-producing-hot-water-troubleshooting tankless-water-heater-freeze-power-outage-dfw outdoor-faucet-hose-bib-leaking-after-freeze-dallas water-heater-expansion-tank-failure-signs-dallas water-heater-pilot-light-wont-stay-lit-dallas shower-water-suddenly-scalding-or-freezing-what-it-means water-heater-anode-rod-signs-it-needs-replacing-dallas who-is-responsible-for-sewer-line-fort-worth carrollton-water-leak-adjustment-after-plumbing-repair high-water-pressure-in-dallas-home-hidden-pipe-damage-risk how-to-check-your-water-meter-for-a-hidden-leak-dallas water-heater-leaking-from-the-bottom-dallas-causes-and-fixes dfw-water-hardness-by-city-what-it-does-to-your-water-heater dfw-lead-service-line-inventory-by-city dfw-water-sewer-rate-increases-by-city-2026 dfw-backflow-preventer-testing-requirements-by-city dfw-plumbing-permit-requirements-and-fees-by-city dfw-water-conservation-rebate-programs-by-city water-leak-between-meter-and-house-dallas-who-fixes-it saws-water-leak-who-fixes-it-san-antonio san-antonio-plumbing-permit-homeowner-or-plumber austin-water-leak-bill-adjustment-after-repair sewer-camera-inspection-cost-dallas-fort-worth-what-it-finds toilet-running-constantly-dallas-wont-stop-running how-to-thaw-frozen-pipes-safely-dallas-fort-worth toilet-leaking-at-base-wax-ring-failure-signs-dallas water-leaking-under-kitchen-sink-first-checks-dallas tankless-water-heater-flush-descale-dallas-hard-water what-size-tankless-water-heater-do-i-need-dallas cast-iron-drain-pipe-replacement-dallas-fort-worth pex-vs-copper-repipe-dallas-fort-worth how-to-flush-water-heater-dallas-fort-worth-sediment water-heater-flue-carbon-monoxide-warning-signs-dallas garbage-disposal-jammed-reset-button-dallas-fort-worth sewer-line-bellied-sagging-signs-repair-dallas-fort-worth bathroom-plumber-dallas-fort-worth gas-line-plumber-dallas-fort-worth home-warranty-plumbing-coverage-texas kitchen-plumbing-services-dallas-fort-worth plumbing-fixture-installation-dallas-fort-worth plumbing-prices-dallas-fort-worth how-home-plumbing-system-works-dallas-fort-worth clogged-plumbing-vent-dallas-fort-worth plumber-for-water-hammer-dallas-fort-worth shower-repair-dallas-fort-worth rough-in-plumbing-cost-per-fixture-dallas-fort-worth hvac-or-plumbing-which-pro-to-call-dallas-fort-worth sewer-line-repair-dallas-fort-worth plumber-for-toilet-leak-dallas-fort-worth hydro-jetting-services-dallas-fort-worth tankless-water-heater-repair-dallas-fort-worth slab-leak-detection-dallas-fort-worth toilet-repair-dallas-fort-worth storm-drain-cleaning-dallas-fort-worth gas-leak-detection-dallas-fort-worth sewer-line-repair-quote-dallas-fort-worth commercial-water-heater-repair-dallas-fort-worth emergency-water-heater-repair-dallas-fort-worth".split(" ").map((k, i) => [k, 0 + i])
);

// Gutter cluster (16 Dec 2026): spare pool segment 267-271, unique per page.
// Homepage cost cards use 272-279 (viewer fix 17 Dec). Shutoff/freeze checklist
// guide (18 Dec 2026) uses 285 (exposed pipe photo, verified by eye); 280-284,
// 286-291 remain spare.
Object.assign(slugPhotoIndex, {
  "gutter-services": 267,
  "gutter-installation": 268,
  "gutter-guards": 269,
  "gutter-repair": 270,
  "gutter-cleaning-service": 271,
});

const unmappedBlogPhotoIndex: Record<string, number> = Object.fromEntries(
  "24-hour-plumber-in-plano-when-the-problem-cannot-wait 7-plumbing-problems-you-should-never-ignore bathtub-backing-up-when-toilet-flushes-what-causes-it best-questions-to-ask-before-you-book-an-emergency-plumber burst-pipe-in-dallas-what-to-shut-off-first commercial-drain-backup-what-business-owners-should-do dallas-hard-water-and-drain-problems-homeowners-should-know dallas-storms-and-sewer-backups-what-to-check drain-backup-in-a-restaurant-what-owners-should-do-first drain-cleaning-cost-guide-for-dallas-homeowners drain-smell-in-bathroom-sewer-gas-or-simple-clog emergency-drain-cleaning-cost-in-dallas-price-factors emergency-drain-cleaning-in-fort-worth-fast-homeowner-guide emergency-drain-cleaning-in-frisco-what-to-expect emergency-leak-approval-checklist-for-homeowners emergency-plumber-in-plano-when-to-call-now emergency-plumber-irving-tx-what-to-know emergency-plumber-near-me-open-now-before-help-arrives emergency-plumber-vs-regular-plumber-what-is-the-difference emergency-plumbing-in-arlington-tx-night-and-weekend-issues emergency-plumbing-mckinney-tx-what-homeowners-should-know emergency-sewer-help-in-garland-signs-and-next-steps how-long-should-emergency-drain-cleaning-take hydro-jetting-vs-drain-snaking-dfw is-a-clogged-drain-actually-a-sewer-line-problem kitchen-sink-backing-up-in-dallas-signs-you-need-drain-help leaking-water-heater-repair-or-replace-dfw main-sewer-line-clogged-in-dallas-warning-signs no-usable-toilet-in-the-house-what-dfw-homeowners-should-do plumber-or-water-restoration-company-first roto-rooter-vs-local-emergency-plumber-in-dallas same-day-drain-cleaning-in-dallas-what-to-expect sewer-backup-in-fort-worth-what-it-means-and-who-to-call signs-your-main-drain-needs-same-day-service toilet-overflowing-at-night-in-dallas-fast-steps toilet-shower-and-sink-backing-up-together-what-it-means water-heater-leaking-in-dallas-emergency-signs-to-watch water-heater-making-popping-noise-dallas water-shutoff-valve-will-not-close-during-a-leak water-stain-ceiling-below-bathroom-dallas what-counts-as-a-plumbing-emergency".split(" ").map((k, i) => [k, 212 + i])
);

const cityServiceFallbackPhotoIndex: Record<string, number> = Object.fromEntries(
  "arlington/tankless-water-heater-repair dallas/tankless-water-heater-repair fort-worth/tankless-water-heater-repair plano/tankless-water-heater-repair san-marcos/24-hour-emergency-plumber san-marcos/burst-pipe-emergency san-marcos/commercial-emergency-plumbing san-marcos/emergency-drain-cleaning san-marcos/main-sewer-line-clog san-marcos/same-day-plumber-connection san-marcos/sewer-backup-help san-marcos/sink-and-shower-drain-backup san-marcos/toilet-overflow-emergency san-marcos/water-heater-emergency".split(" ").map((k, i) => [k, 253 + i])
);

export const serviceHeroImages: Record<string, string> = {
  "24-hour-emergency-plumber": "/images/services/service-24hr-emergency-plumber.jpg",
  "emergency-drain-cleaning": "/images/services/service-emergency-drain-cleaning.jpg",
  "main-sewer-line-clog": "/images/services/service-main-sewer-line-clog.jpg",
  "toilet-overflow-emergency": "/images/services/service-toilet-overflow-emergency.jpg",
  "burst-pipe-emergency": "/images/services/service-burst-pipe-emergency.jpg",
  "water-heater-emergency": "/images/services/service-water-heater-emergency.jpg",
};

export function getArticleImage(serviceSlug: string | undefined, seedIndex: number) {
  if (serviceSlug && serviceHeroImages[serviceSlug]) return serviceHeroImages[serviceSlug];
  if (serviceSlug && slugPhotoIndex[serviceSlug] !== undefined) return uniquePhotos[slugPhotoIndex[serviceSlug]];
  if (serviceSlug && unmappedBlogPhotoIndex[serviceSlug] !== undefined) return uniquePhotos[unmappedBlogPhotoIndex[serviceSlug]];
  const safeIndex = ((seedIndex % uniquePhotos.length) + uniquePhotos.length) % uniquePhotos.length;
  return uniquePhotos[safeIndex];
}

export function getPhotoAlt(imagePath: string): string {
  void imagePath;
  return "Plumbing repair work in a Texas home";
}

// Homepage service-card photos for grid indexes 0-14. Pool 111-125 are the
// OG images of /partners, /cities, /blog, /faq, /contact, /partner-with-us,
// /privacy, /terms, /disclosure, /about, /tools,
// /tools/toilet-installation-cost-calculator, /problems,
// /guides/dfw-slab-leaks and /guides/dfw-gas-line-safety, so cards using
// them repeated another page's image. These 15 Pexels photos (verified live
// 15 Dec 2026, unused anywhere else on the site) are card-only; OG and pool
// assignments are unchanged.
const cardPhotoIds: number[] = [
  8486927, 8486928, 8486923, 8486931, 8486932, 8486934, 8486936, 8486935,
  8486968, 8486970, 8486971, 8486972, 8486937, 8486978, 14953886,
];

// Spare pool segment accessor (280-284, 286-291 spare per segment note above;
// 285 is the freeze checklist). Homepage image fix 29 Dec 2026 remaps the
// worst mismatched cards onto verified spare/local photos only.
export function getPoolImage(index: number) {
  return uniquePhotos[index];
}

export function getGridImage(index: number) {
  if (index < cardPhotoIds.length) {
    const id = cardPhotoIds[index];
    return `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=800`;
  }
  return uniquePhotos[111 + index];
}

export function getCityServiceImage(citySlug: string | undefined, serviceSlug: string | undefined, seedIndex: number) {
  if (citySlug && serviceSlug && cityServiceHeroImages[serviceSlug]?.[citySlug]) {
    return cityServiceHeroImages[serviceSlug][citySlug];
  }
  const fallback = citySlug && serviceSlug ? cityServiceFallbackPhotoIndex[`${citySlug}/${serviceSlug}`] : undefined;
  if (fallback !== undefined) return uniquePhotos[fallback];
  return getArticleImage(serviceSlug, seedIndex);
}

// OG image derived from existing unique assignments (no per-page literal map:
// the 527-entry map pushed the Worker bundle over the size limit and deploys
// failed at upload). Segments are disjoint by construction: slug 0-110,
// static/tool 111-177, cities 178-211, unmapped blog 212-252, city+service
// fallback 253-266, city+service local files, service heroes local.
const ogCities = "dallas fort-worth arlington plano irving garland frisco mckinney denton lewisville carrollton richardson grand-prairie mesquite grapevine euless bedford hurst keller southlake flower-mound the-colony allen rockwall rowlett mansfield cedar-hill desoto duncanville wylie houston austin san-antonio san-marcos".split(" ");
const ogStatic: Record<string, string> = Object.fromEntries(
  "/services=148|/partners=111|/cities=112|/blog=113|/faq=114|/contact=115|/partner-with-us=116|/privacy=117|/terms=118|/disclosure=119|/about=120|/guides/texas-insurance-plumbing-claims=154|/guides/dfw-plumbing-data=149|/tools=121|/tools/dfw-leak-cost-calculator=176|/tools/water-heater-repair-or-replace-calculator=177|/tools/water-heater-age-lookup=172|/tools/sewer-line-repair-cost-calculator=156|/tools/repipe-cost-calculator=150|/tools/slab-leak-repair-cost-calculator=170|/tools/water-softener-cost-calculator=152|/tools/water-filtration-system-selector=153|/tools/garbage-disposal-cost-calculator=169|/tools/water-service-line-cost-calculator=155|/tools/water-pressure-regulator-cost-calculator=157|/tools/toilet-installation-cost-calculator=122|/tools/water-hardness-widget=175|/tools/dfw-data-badges=/api/widgets/facts/dfw-winter-freeze-risk|/tools/freeze-watch-widget=/api/widgets/freeze-watch|/tools/cost-guide-checklists=174|/cost-guides=147|/problems=123|/tools/problem-checklists=173|/guides/dfw-burst-pipes=163|/guides/dfw-slab-leaks=124|/guides/dfw-polybutylene-pipe-replacement=/images/photography/home-emergency-plumber.jpg|/guides/dfw-sewer-root-intrusion=166|/guides/dfw-gas-line-safety=125|/guides/dfw-emergency-plumbing-costs=164|/guides/dfw-water-heater-lifespan=168|/guides/dfw-freeze-history=165|/guides/dfw-housing-age-by-city=151|/guides/dfw-water-shutoff-freeze-checklist=285".split("|").map((e) => {
    const i = e.lastIndexOf("=");
    const v = e.slice(i + 1);
    return [e.slice(0, i), /^\d+$/.test(v) ? uniquePhotos[Number(v)] : v];
  })
);

export function getOgImageForPath(path: string): string {
  const p = path.length > 1 ? path.replace(/\/$/, "") : path;
  if (p === "/") return "/images/hero/hero-emergency-plumber-repair.jpg";
  if (ogStatic[p]) return ogStatic[p];
  const parts = p.split("/").filter(Boolean);
  if (parts[0] === "cities" && parts.length === 3) {
    return getCityServiceImage(parts[1], parts[2], 0);
  }
  if (parts[0] === "cities" && parts.length === 2) {
    const i = ogCities.indexOf(parts[1]);
    if (i >= 0) return uniquePhotos[178 + i];
  }
  if (parts.length === 2) {
    const slug = parts[1];
    if (serviceHeroImages[slug]) return serviceHeroImages[slug];
    if (slugPhotoIndex[slug] !== undefined) return uniquePhotos[slugPhotoIndex[slug]];
    if (unmappedBlogPhotoIndex[slug] !== undefined) return uniquePhotos[unmappedBlogPhotoIndex[slug]];
  }
  let hash = 0;
  for (let i = 0; i < p.length; i++) hash = (hash * 31 + p.charCodeAt(i)) >>> 0;
  return uniquePhotos[hash % uniquePhotos.length];
}
