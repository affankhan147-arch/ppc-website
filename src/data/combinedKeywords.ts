// Combined Semrush 31 Dec 2026 wiring. 5 rows after drops/dedupe. Winners=anchors, supporting never anchors. Referral only.
export type CombinedKeyword={kw:string;vol:number;kd:number;tier:string;partition:string;winner:boolean};
export const combinedKeywords:Record<string,CombinedKeyword[]>={
"/guides/texas-insurance-plumbing-claims":[{"kw": "sewer backup insurance coverage", "vol": 170, "kd": 13, "tier": "supporting", "partition": "outer", "winner": false}],
"/guides/how-to-verify-a-texas-plumber-license":[{"kw": "questions to ask before hiring a plumber", "vol": 90, "kd": 11, "tier": "extra", "partition": "core", "winner": true}, {"kw": "questions to ask a plumber", "vol": 50, "kd": 5, "tier": "supporting", "partition": "outer", "winner": false}, {"kw": "questions to ask a plumber before hiring", "vol": 50, "kd": 15, "tier": "extra", "partition": "core", "winner": true}, {"kw": "red flags when hiring a plumber", "vol": 40, "kd": 2, "tier": "supporting", "partition": "outer", "winner": false}],
};
