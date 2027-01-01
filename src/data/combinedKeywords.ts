// Combined Semrush 31 Dec 2026 wiring + render 1 Jan 2027. 5 rows after drops/dedupe.
// + 1 Jan shortfall file: 3 core rows (licence gas x2 border, permit x1).
// + 1 Jan core-5 file: 1 PH core row (sewer line replacement insurance).
// Winners = natural exact-match anchors from related cluster pages to the owner,
// plus matching heading/FAQ on the owner. Supporting rows = semantic context
// inside owner copy only, never anchors, never a keyword list. Referral only:
// PlumbingHands connects homeowners with independent providers and does no work.
export type CombinedKeyword={kw:string;vol:number;kd:number;tier:string;partition:string;winner:boolean};
export const combinedKeywords:Record<string,CombinedKeyword[]> = {
"/guides/texas-insurance-plumbing-claims":[{"kw": "sewer backup insurance coverage", "vol": 170, "kd": 13, "tier": "supporting", "partition": "outer", "winner": false}, {"kw": "does homeowners insurance cover sewer line replacement", "vol": 320, "kd": 12, "tier": "extra", "partition": "core", "winner": true}],
"/guides/how-to-verify-a-texas-plumber-license":[{"kw": "questions to ask before hiring a plumber", "vol": 90, "kd": 11, "tier": "extra", "partition": "core", "winner": true}, {"kw": "questions to ask a plumber", "vol": 50, "kd": 5, "tier": "supporting", "partition": "outer", "winner": false}, {"kw": "questions to ask a plumber before hiring", "vol": 50, "kd": 15, "tier": "extra", "partition": "core", "winner": true}, {"kw": "red flags when hiring a plumber", "vol": 40, "kd": 2, "tier": "supporting", "partition": "outer", "winner": false}, {"kw": "licensed gas plumber", "vol": 590, "kd": 8, "tier": "longtail", "partition": "border", "winner": true}, {"kw": "licensed plumber for gas line", "vol": 260, "kd": 7, "tier": "ultra", "partition": "border", "winner": false}],
"/blog/dfw-plumbing-permit-requirements-and-fees-by-city":[{"kw": "how long does a plumbing permit take", "vol": 40, "kd": 12, "tier": "extra", "partition": "core", "winner": true}],
};

export type CombinedRender={heading:string;intro:string[];faq:{q:string;a:string}[]};
export const combinedRender:Record<string,CombinedRender> = {
  "/guides/how-to-verify-a-texas-plumber-license": {
    heading: "Questions to ask before hiring a plumber in Texas",
    intro: [
      "A licence check tells you who the provider is. The questions to ask a plumber before any work starts tell you how the job will run: who exactly is coming to the house, what the written scope covers, what the total price includes, and what happens if the repair uncovers a bigger problem once a wall or slab is open.",
      "Gas work raises the stakes on that check. A licensed gas plumber is not a separate badge to take on trust: verify the Texas licence number first, then ask the provider directly what gas-line work its licence and insurance cover, whether a city permit and inspection apply to your job, and who will test the line before it is put back in service. PlumbingHands is a referral service, not a licensed plumber, so those answers must come from the independent provider in writing.",
      "Treat evasive answers as red flags when hiring a plumber. A provider who will not put the scope and price in writing, cannot name the person doing the work, or pressures you to decide before you have checked the licence number above is a provider to walk away from, however urgent the leak feels.",
    ],
    faq: [
      { q: "What are the key questions to ask a plumber before hiring one?",
        a: "Ask for the licence number and the exact name on it, a written scope with the total price, what the price excludes, how long the work is expected to take, and what warranty the provider itself offers on its own work. Confirm each answer in writing before work starts." },
      { q: "How do I check a licensed plumber for gas line work?",
        a: "Run the same Texas licence verification above, confirm the name on the licence matches the name on the quote, and ask whether the job needs a permit and inspection in your city. For any gas smell or suspected leak, leave the area and contact your gas utility or emergency services first; licence checks come after the home is safe." },
      { q: "What are the red flags when hiring a plumber?",
        a: "No written scope or price, a licence number that does not match the name on the quote, cash-only demands before work begins, and pressure to skip the licence check. Any one of these is a reason to pause and verify first." },
    ],
  },
  "/guides/texas-insurance-plumbing-claims": {
    heading: "Does homeowners insurance cover sewer line replacement or a sewer backup?",
    intro: [
      "Does homeowners insurance cover sewer line replacement? Usually not simply because the line is old, worn, root-damaged or at the end of its life. Many policies treat replacing the failed pipe itself as maintenance, while sudden and accidental water damage resulting from a failure may be handled separately under the policy terms. A service-line or water-backup endorsement bought before the loss may change the answer, with its own limits and conditions, so the documented cause and your exact policy wording decide, not the replacement quote alone.",
      "Before authorising a replacement, ask your carrier or agent in writing whether the pipe, the excavation and any resulting damage are treated the same way, and get the independent provider's diagnosis of the cause, camera findings where available, and an itemised scope that separates line replacement from cleanup and restoration. PlumbingHands is a referral service, does no plumbing work and cannot promise any claim outcome; the carrier decides coverage and the provider you hire does the work.",
      "A sewer backup is a separate question again. Sewer backup insurance coverage is often sold as an optional endorsement rather than included in a standard homeowners policy, and limits vary by carrier. Before a backup happens, read your declarations page for a water-backup or sewer-backup endorsement and note its limit, because the cleanup bill after a backup can pass a small endorsement limit quickly.",
      "If a backup does happen, photograph the damage before cleanup, keep the provider's written diagnosis of the cause, and ask your insurer which endorsement, if any, applies. Coverage decisions rest with your carrier and your policy wording.",
    ],
    faq: [
      { q: "Does homeowners insurance cover sewer line replacement?",
        a: "It depends on the cause and the policy. Replacement for age, wear, roots or gradual deterioration is often treated as maintenance, while resulting sudden water damage, or a service-line endorsement bought before the loss, may be treated differently. Ask your carrier to confirm in writing which parts, if any, your policy covers before work starts." },
      { q: "What should I document before a sewer line replacement claim?",
        a: "Keep the provider's written cause diagnosis, camera images or report where available, photos of any resulting damage before cleanup, and an itemised scope separating the line replacement from cleanup and restoration. That separation matters because a carrier may treat the pipe itself and the resulting damage differently." },
      { q: "Does a standard Texas homeowners policy include sewer backup insurance coverage?",
        a: "Often not by default. Many Texas policies treat sewer or drain backup as an optional endorsement with its own limit. Check your declarations page and ask your insurer or agent to confirm in writing whether you carry it and up to what amount." },
    ],
  },
  "/blog/dfw-plumbing-permit-requirements-and-fees-by-city": {
    heading: "How long does a plumbing permit take in DFW?",
    intro: [
      "There is no single DFW answer to how long does a plumbing permit take, because each city reviews its own applications. The honest variables are the city, the job type, whether the application is complete when submitted, and how quickly inspections can be scheduled once work is ready. A complete application for a like-for-like job usually moves faster than one returned for corrections, so ask the provider who is pulling the permit, what was submitted, and what inspection steps remain.",
      "Do not let a start date pressure you into skipping the permit question. Confirm in writing who pulls the permit, who schedules inspections, and what happens if an inspector requires a correction. PlumbingHands is a free referral service and does not pull permits or do plumbing work; permit decisions rest with your city and the independent provider you hire.",
    ],
    faq: [
      { q: "What slows a plumbing permit down?",
        a: "Incomplete applications, missing scope details, corrections after review, and inspection scheduling are the usual causes. The fastest route is a complete first submission and a provider who confirms the inspection sequence in writing before work starts." },
      { q: "Should work start before the permit is approved?",
        a: "Ask your city and the provider; starting permitted work early can create correction or re-inspection problems. Get the permit status and inspection plan in writing before agreeing a start date." },
    ],
  },
};

// Winner anchors only: exact-match anchor text, one per related cluster page,
// inside a natural sentence pointing at the owner. Supporting rows never appear here.
export type CombinedAnchorLink={before:string;anchor:string;href:string;after:string};
export const combinedAnchors:Record<string,CombinedAnchorLink> = {
  "/guides/dfw-gas-line-safety": {
    before: "Before any gas work is booked, verify you are dealing with a ",
    anchor: "licensed gas plumber",
    href: "/guides/how-to-verify-a-texas-plumber-license",
    after: " by checking the Texas licence number and confirming permit and inspection steps in writing.",
  },
  "/guides/how-to-verify-a-texas-plumber-license": {
    before: "Licence checked, the next trust question is timing: ",
    anchor: "how long does a plumbing permit take",
    href: "/blog/dfw-plumbing-permit-requirements-and-fees-by-city",
    after: " in your DFW city, and who pulls it, should be confirmed before a start date is agreed.",
  },
  "/guides/texas-insurance-plumbing-claims": {
    before: "Before any repair starts, run through the ",
    anchor: "questions to ask before hiring a plumber",
    href: "/guides/how-to-verify-a-texas-plumber-license",
    after: " so the provider, the scope and the price are confirmed in writing before work begins.",
  },
  "/guides/dfw-emergency-plumbing-costs": {
    before: "Price is only half the check. These ",
    anchor: "questions to ask a plumber before hiring",
    href: "/guides/how-to-verify-a-texas-plumber-license",
    after: " help you confirm who is doing the work and what the written scope covers before you agree to the job.",
  },
};
