// Unique in-body visual data per owner (SERP visual segment). No repeated
// photo: each owner gets its own labelled step diagram matched to a named
// section. Licence/backlinks are not scored as blockers.
export const inBodyVisuals: Record<string, { title: string; steps: string[] }> = {
  "/guides/how-to-verify-a-texas-plumber-license": { title: "TSBPE lookup in four checks", steps: ["Ask RMP name + number", "Search digits only", "Match name/status/expiry", "Check insurance + discipline"] },
  "/services": { title: "Choose the service category first", steps: ["Emergency now", "Drain or sewer", "Water heater", "Confirm licence + price"] },
  "/blog/sewer-camera-inspection-cost-dallas-fort-worth-what-it-finds": { title: "Camera before quote", steps: ["Access cleanout", "Run camera", "Locate defect", "Written scope"] },
  "/blog/bathtub-backing-up-when-toilet-flushes-what-causes-it": { title: "One symptom, shared line", steps: ["Flush test", "Check other fixtures", "Vent vs main line", "Camera if repeating"] },
  "/blog/drain-backup-in-a-restaurant-what-owners-should-do-first": { title: "Restaurant backup first hour", steps: ["Stop water use", "Protect food areas", "Check grease trap", "Call provider"] },
  "/blog/shower-water-suddenly-scalding-or-freezing-what-it-means": { title: "Scald swing causes", steps: ["Note trigger fixture", "Check heater setting", "Valve cartridge", "Stop use if repeated"] },
};
