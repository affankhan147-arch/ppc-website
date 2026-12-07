import { cityServiceHeroImages } from "./cityServiceImages";

export const serviceHeroImages: Record<string, string> = {
  "24-hour-emergency-plumber": "/images/services/service-24hr-emergency-plumber.jpg",
  "emergency-drain-cleaning": "/images/services/service-emergency-drain-cleaning.jpg",
  "main-sewer-line-clog": "/images/services/service-main-sewer-line-clog.jpg",
  "toilet-overflow-emergency": "/images/services/service-toilet-overflow-emergency.jpg",
  "burst-pipe-emergency": "/images/services/service-burst-pipe-emergency.jpg",
  "water-heater-emergency": "/images/services/service-water-heater-emergency.jpg",
  "sewer-backup-help": "/images/photography/sewer-inspection.webp",
  "commercial-emergency-plumbing": "/images/photography/provider-crew.webp",
  "same-day-plumber-connection": "/images/photography/service-van.webp",
  "sink-and-shower-drain-backup": "/images/photography/plumbing-diagnostic.jpg",
  "water-leak-repair": "/images/photography/plumbing-diagnostic.jpg"
};

const fallbackPhotos = [
  "/images/photography/drain-cleaning.webp",
  "/images/photography/sewer-inspection.webp",
  "/images/photography/toilet-repair.webp",
  "/images/photography/water-heater-inspection.webp",
  "/images/photography/provider-crew.webp",
  "/images/photography/service-van.webp",
  "/images/photography/homeowner-consultation.jpg"
];

export function getArticleImage(serviceSlug: string | undefined, seedIndex: number) {
  if (serviceSlug && serviceHeroImages[serviceSlug]) {
    return serviceHeroImages[serviceSlug];
  }
  const safeIndex = ((seedIndex % fallbackPhotos.length) + fallbackPhotos.length) % fallbackPhotos.length;
  return fallbackPhotos[safeIndex];
}

// PH-I-I1 / PH-I-I2: one honest alt per photograph, written by looking at the
// image — not by the page it happens to sit on. The same file gets the same
// alt everywhere it is used, so a photo reused across the homepage grids no
// longer carries two different (and wrong) descriptions.
// Mismatches found while viewing (alt describes the photo honestly; swapping
// the image itself is a separate content decision, not made here):
// - service-emergency-drain-cleaning.jpg shows a man in a sports jersey
//   filling a water bottle at an outdoor trough sink — no drain cleaning.
// - service-toilet-overflow-emergency.jpg shows a worker draining a metal
//   tank into a bucket outdoors — no toilet in the photo.
// - service-water-heater-emergency.jpg shows hands tightening a fitting under
//   a sink — no water heater visible; near-duplicate of the hero image.
export const photoAlts: Record<string, string> = {
  "/images/photography/drain-cleaning.webp":
    "Technician feeding a sewer-camera cable into an outdoor cleanout beside a brick house, watching the live pipe image on a monitor",
  "/images/photography/sewer-inspection.webp":
    "Technician kneeling beside a brick house, feeding a camera cable into an open ground cleanout while holding a handheld monitor",
  "/images/photography/toilet-repair.webp":
    "Plumber kneeling and adjusting the fill valve inside an open toilet tank, tool bag beside him",
  "/images/photography/water-heater-inspection.webp":
    "Technician with a flashlight and tablet inspecting a tall tank water heater with copper pipes",
  "/images/photography/provider-crew.webp":
    "Three-person plumbing crew preparing tools and pipe fittings beside a white service van outside a home",
  "/images/photography/service-van.webp":
    "Plumber carrying a tool bag from a white service van parked outside a brick home",
  "/images/photography/homeowner-consultation.jpg":
    "Plumber in a cap and face mask giving a thumbs-up beside a kitchen sink",
  "/images/photography/plumbing-diagnostic.jpg":
    "Plumber in a red shirt tightening a white plastic drain trap under a sink",
  "/images/hero/hero-emergency-plumber-repair.jpg":
    "Plumber in a red shirt tightening a white plastic drain trap under a sink",
  "/images/services/service-24hr-emergency-plumber.jpg":
    "Plumber in red gloves fitting a wall-mounted toilet flush plate above a toilet in a marble-tiled bathroom",
  "/images/services/service-emergency-drain-cleaning.jpg":
    "Man in a red-and-white striped sports jersey filling a water bottle at an outdoor trough sink",
  "/images/services/service-main-sewer-line-clog.jpg":
    "Plumber in a red shirt working on white plastic drain pipes under a sink",
  "/images/services/service-toilet-overflow-emergency.jpg":
    "Worker outdoors draining water from a large metal tank into a bucket, white plastic pipe on the ground",
  "/images/services/service-burst-pipe-emergency.jpg":
    "Worker in a high-visibility vest turning a valve on large industrial pipes",
  "/images/services/service-water-heater-emergency.jpg":
    "Close-up of hands tightening a pipe fitting under a sink",
  // Process-step photos (homepage "Three Steps From Call To Confirmed Help").
  // step1 is mismatched: it shows a man in a yellow beanie looking at a
  // convex security mirror in a tiled stairwell — nothing about a call for
  // help. step3 is the same image as homeowner-consultation.jpg.
  "/images/process/process-step1-call-for-help.jpg":
    "Man in a yellow beanie looking at a convex security mirror in a white-tiled stairwell",
  "/images/process/process-step2-team-dispatched.jpg":
    "Two plumbers in a black-and-white photograph working on a pipe on a sawhorse in a doorway marked PLUMBERS",
  "/images/process/process-step3-technician-consult.jpg":
    "Plumber in a cap and face mask giving a thumbs-up beside a kitchen sink"
};

export function getPhotoAlt(imagePath: string): string {
  return photoAlts[imagePath] ?? "";
}

export function getGridImage(index: number) {
  const safeIndex = ((index % fallbackPhotos.length) + fallbackPhotos.length) % fallbackPhotos.length;
  return fallbackPhotos[safeIndex];
}

// Returns a unique, real photograph for a specific city+service combination when one has been
// sourced (see src/lib/cityServiceImages.ts, generated from scripts/image-manifest.csv). Falls
// back to the service-level or rotation image for any combination not yet covered.
export function getCityServiceImage(citySlug: string | undefined, serviceSlug: string | undefined, seedIndex: number) {
  if (citySlug && serviceSlug && cityServiceHeroImages[serviceSlug]?.[citySlug]) {
    return cityServiceHeroImages[serviceSlug][citySlug];
  }
  return getArticleImage(serviceSlug, seedIndex);
}
