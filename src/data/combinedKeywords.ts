// Combined Semrush 31 Dec 2026 wiring + render 1 Jan 2027. 5 rows after drops/dedupe.
// Winners = natural exact-match anchors from related cluster pages to the owner,
// plus matching heading/FAQ on the owner. Supporting rows = semantic context
// inside owner copy only, never anchors, never a keyword list. Referral only:
// PlumbingHands connects homeowners with independent providers and does no work.
export type CombinedKeyword={kw:string;vol:number;kd:number;tier:string;partition:string;winner:boolean};
export const combinedKeywords:Record<string,CombinedKeyword[]> = {
"/guides/texas-insurance-plumbing-claims":[{"kw": "sewer backup insurance coverage", "vol": 170, "kd": 13, "tier": "supporting", "partition": "outer", "winner": false}],
"/guides/how-to-verify-a-texas-plumber-license":[{"kw": "questions to ask before hiring a plumber", "vol": 90, "kd": 11, "tier": "extra", "partition": "core", "winner": true}, {"kw": "questions to ask a plumber", "vol": 50, "kd": 5, "tier": "supporting", "partition": "outer", "winner": false}, {"kw": "questions to ask a plumber before hiring", "vol": 50, "kd": 15, "tier": "extra", "partition": "core", "winner": true}, {"kw": "red flags when hiring a plumber", "vol": 40, "kd": 2, "tier": "supporting", "partition": "outer", "winner": false}],
};

export type CombinedRender={heading:string;intro:string[];faq:{q:string;a:string}[]};
export const combinedRender:Record<string,CombinedRender> = {
  "/guides/how-to-verify-a-texas-plumber-license": {
    heading: "Questions to ask before hiring a plumber in Texas",
    intro: [
      "A licence check tells you who the provider is. The questions to ask a plumber before any work starts tell you how the job will run: who exactly is coming to the house, what the written scope covers, what the total price includes, and what happens if the repair uncovers a bigger problem once a wall or slab is open.",
      "Treat evasive answers as red flags when hiring a plumber. A provider who will not put the scope and price in writing, cannot name the person doing the work, or pressures you to decide before you have checked the licence number above is a provider to walk away from, however urgent the leak feels.",
    ],
    faq: [
      { q: "What are the key questions to ask a plumber before hiring one?",
        a: "Ask for the licence number and the exact name on it, a written scope with the total price, what the price excludes, how long the work is expected to take, and what warranty the provider itself offers on its own work. Confirm each answer in writing before work starts." },
      { q: "What are the red flags when hiring a plumber?",
        a: "No written scope or price, a licence number that does not match the name on the quote, cash-only demands before work begins, and pressure to skip the licence check. Any one of these is a reason to pause and verify first." },
    ],
  },
  "/guides/texas-insurance-plumbing-claims": {
    heading: "Sewer backup coverage: check the endorsement, not just the policy",
    intro: [
      "Sewer backup insurance coverage is often sold as an optional endorsement rather than included in a standard homeowners policy, and limits vary by carrier. Before a backup happens, read your declarations page for a water-backup or sewer-backup endorsement and note its limit, because the cleanup bill after a backup can pass a small endorsement limit quickly.",
      "If a backup does happen, photograph the damage before cleanup, keep the provider's written diagnosis of the cause, and ask your insurer which endorsement, if any, applies. PlumbingHands is a referral service and cannot promise any claim outcome; coverage decisions rest with your carrier and your policy wording.",
    ],
    faq: [
      { q: "Does a standard Texas homeowners policy include sewer backup insurance coverage?",
        a: "Often not by default. Many Texas policies treat sewer or drain backup as an optional endorsement with its own limit. Check your declarations page and ask your insurer or agent to confirm in writing whether you carry it and up to what amount." },
    ],
  },
};

// Winner anchors only: exact-match anchor text, one per related cluster page,
// inside a natural sentence pointing at the owner. Supporting rows never appear here.
export type CombinedAnchorLink={before:string;anchor:string;href:string;after:string};
export const combinedAnchors:Record<string,CombinedAnchorLink> = {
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
