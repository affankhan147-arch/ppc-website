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
  "/guides/dfw-water-shutoff-freeze-checklist": { title: "Freeze night in four moves", steps: ["Find + test shutoff", "Disconnect hoses", "Drip + open cabinets", "Photograph valves"] },
  "/guides/dfw-polybutylene-pipe-replacement": { title: "Polybutylene decision path", steps: ["Confirm pipe markings", "Check fittings + leaks", "Scope repipe vs repair", "Written warranty"] },
  "/guides/dfw-emergency-plumbing-costs": { title: "Read a quote in four parts", steps: ["Diagnostic fee", "Scope + access", "Parts + labour", "Written total"] },
  "/cities/fort-worth": { title: "Fort Worth owner path", steps: ["Emergency owner", "Drain owner", "Water heater owner", "Confirm licence"] },
  "/services/24-hour-emergency-plumber": { title: "Emergency first 15 minutes", steps: ["Shut water off", "Contain + photograph", "Call referral line", "Confirm arrival + price"] },
  "/tools/sewer-line-repair-cost-calculator": { title: "Quote inputs that move price", steps: ["Pipe length + depth", "Lining vs dig", "Access + permits", "Written total"] },
  "/cities/mansfield/emergency-drain-cleaning": { title: "Mansfield backup triage", steps: ["Stop water use", "Check cleanout", "Main line vs fixture", "Call referral line"] },
};
