// Keyword evidence — staged 28 Dec 2026, NO PUSH. PH
// Sources: (1) open sources 27 Dec, (2) user-provided plumbinghands-1009-longtail-keywords-v2.pdf (Ahrefs via PrideSEO, US, checked 27 Dec 2026, 1009 rows verified parsed, 0 dupes).
// Two bars kept separate: STRICT KD<10 + vol>5000; LONGTAIL (PDF criteria) KD 0-10 + vol>=10, 3+ words. 'near me' terms (102/1009) excluded per standing rule. Conflicts kept.
export type KeywordEvidence={ownerPath:string;retarget:string;evidenced:{keyword:string;volume:number;kd:number|null;source:string}[];verdict:string;missing:string[]};
export const keywordEvidence:KeywordEvidence[]=[
 {ownerPath:"/services",retarget:"plumbing services / drain cleaning services",evidenced:[
  {keyword:"plumbing services",volume:49500,kd:null,source:"https://skillmammoth.com/blog/plumbing-keywords"},
  {keyword:"drain cleaning services",volume:4400,kd:9,source:"https://seojuice.com/keyword-research/business-services/Team-Building/US/"},
  {keyword:"water heater repair service",volume:19000,kd:1,source:"user PDF plumbinghands-1009-longtail-keywords-v2.pdf (Ahrefs via PrideSEO US 27 Dec 2026)"},
  {keyword:"drain cleaning service",volume:12000,kd:1,source:"user PDF plumbinghands-1009-longtail-keywords-v2.pdf (Ahrefs via PrideSEO US 27 Dec 2026)"},
  {keyword:"emergency plumber services",volume:700,kd:6,source:"user PDF plumbinghands-1009-longtail-keywords-v2.pdf (Ahrefs via PrideSEO US 27 Dec 2026)"},
 ],verdict:"PASS strict via PDF water heater repair service 19K/KD1 + drain cleaning service 12K/KD1; PASS longtail",missing:["plumbing services KD"]},
 {ownerPath:"/cities/fort-worth",retarget:"emergency plumber (head, local variant supporting)",evidenced:[
  {keyword:"emergency plumber",volume:124000,kd:9,source:"https://tradesmenagency.com/blog/plumbing-seo-guide/"},
  {keyword:"emergency plumber",volume:121000,kd:0,source:"https://djcontractormarketing.com/keyword-research-and-analysis-the-foundation-of-effective-contractor-marketing/"},
  {keyword:"emergency plumber fort worth",volume:150,kd:0,source:"user PDF plumbinghands-1009-longtail-keywords-v2.pdf (Ahrefs via PrideSEO US 27 Dec 2026)"},
  {keyword:"water heater repair fort worth",volume:700,kd:0,source:"user PDF plumbinghands-1009-longtail-keywords-v2.pdf (Ahrefs via PrideSEO US 27 Dec 2026)"},
  {keyword:"toilet repair fort worth",volume:1500,kd:0,source:"user PDF plumbinghands-1009-longtail-keywords-v2.pdf (Ahrefs via PrideSEO US 27 Dec 2026)"},
 ],verdict:"PASS KD<10 vol>5k (head term; sources conflict KD9 vs KD0, both <10); PASS longtail emergency plumber fort worth 150/KD0",missing:["emergency plumber fort worth exact KD/vol"]},
 {ownerPath:"/services/24-hour-emergency-plumber",retarget:"24 hour plumber",evidenced:[
  {keyword:"24 hour plumber",volume:19000,kd:2,source:"https://djcontractormarketing.com/keyword-research-and-analysis-the-foundation-of-effective-contractor-marketing/"},
  {keyword:"24 hour plumber",volume:22200,kd:15,source:"https://juviox.com/insights/plumbing-seo-keywords/"},
  {keyword:"24/7 emergency plumber",volume:300,kd:0,source:"user PDF plumbinghands-1009-longtail-keywords-v2.pdf (Ahrefs via PrideSEO US 27 Dec 2026)"},
  {keyword:"24-hour emergency plumber",volume:200,kd:1,source:"user PDF plumbinghands-1009-longtail-keywords-v2.pdf (Ahrefs via PrideSEO US 27 Dec 2026)"},
 ],verdict:"PASS on KD2 source; CONFLICT Semrush KD15 - disclose, do not cherry-pick silently; PASS longtail 24/7 emergency plumber 300/KD0",missing:[]},
 {ownerPath:"/blog/drain-backup-in-a-restaurant-what-owners-should-do-first",retarget:"grease trap cleaning",evidenced:[
  {keyword:"grease trap cleaning",volume:8100,kd:null,source:"https://shermanlive.com/industries/grease-trap-cleaning-marketing-seo/"},
  {keyword:"grease trap cleaning",volume:6600,kd:24,source:"https://juviox.com/insights/plumbing-seo-keywords/"},
  {keyword:"commercial plumbing services",volume:5400,kd:10,source:"https://juviox.com/insights/plumbing-seo-keywords/"},
  {keyword:"commercial drain cleaning services",volume:2000,kd:0,source:"user PDF plumbinghands-1009-longtail-keywords-v2.pdf (Ahrefs via PrideSEO US 27 Dec 2026)"},
  {keyword:"commercial drain cleaning",volume:1800,kd:0,source:"user PDF plumbinghands-1009-longtail-keywords-v2.pdf (Ahrefs via PrideSEO US 27 Dec 2026)"},
 ],verdict:"FAIL strict; PASS longtail adjacent commercial drain cleaning services 2K/KD0 (PDF has no grease/restaurant term)",missing:[]},
 {ownerPath:"/blog/bathtub-backing-up-when-toilet-flushes-what-causes-it",retarget:"how to unclog a drain",evidenced:[
  {keyword:"how to unclog a drain",volume:5400,kd:8,source:"https://juviox.com/insights/plumbing-seo-keywords/"},
  {keyword:"clogged drain",volume:110000,kd:34,source:"https://juviox.com/insights/plumbing-seo-keywords/"},
  {keyword:"plumber cost to replace bathtub",volume:450,kd:0,source:"user PDF plumbinghands-1009-longtail-keywords-v2.pdf (Ahrefs via PrideSEO US 27 Dec 2026)"},
 ],verdict:"PASS strict open retarget; PDF bathtub terms are cost-intent only 450/KD0 - exact bathtub-backing term missing",missing:[]},
 {ownerPath:"/blog/sewer-camera-inspection-cost-dallas-fort-worth-what-it-finds",retarget:"sewer camera inspection",evidenced:[
  {keyword:"sewer camera inspection",volume:6600,kd:null,source:"https://www.plumberseo.net/seo-strategy-for-plumbers-plumbing-contractors/most-commonly-searched-plumbing-keywords/"},
  {keyword:"sewer line repair",volume:3100,kd:0,source:"user PDF plumbinghands-1009-longtail-keywords-v2.pdf (Ahrefs via PrideSEO US 27 Dec 2026)"},
  {keyword:"sewer line repair cost",volume:1700,kd:0,source:"user PDF plumbinghands-1009-longtail-keywords-v2.pdf (Ahrefs via PrideSEO US 27 Dec 2026)"},
 ],verdict:"FAIL strict exact (PDF has no camera term); PASS longtail adjacent sewer line repair 3.1K/KD0 - intent differs, do not claim exact",missing:["sewer camera inspection KD"]},
 {ownerPath:"/services/sink-and-shower-drain-backup",retarget:"shower drain cleaning (do NOT share bathtub retarget)",evidenced:[
  {keyword:"shower drain cleaning",volume:5400,kd:33,source:"https://www.causalfunnel.com/blog/top-100-plumbing-keywords-to-boost-your-business/"},
  {keyword:"drain cleaning",volume:201000,kd:27,source:"https://juviox.com/insights/plumbing-seo-keywords/"},
  {keyword:"drain cleaning shower",volume:500,kd:3,source:"user PDF plumbinghands-1009-longtail-keywords-v2.pdf (Ahrefs via PrideSEO US 27 Dec 2026)"},
  {keyword:"drain cleaning bathroom sink",volume:500,kd:0,source:"user PDF plumbinghands-1009-longtail-keywords-v2.pdf (Ahrefs via PrideSEO US 27 Dec 2026)"},
  {keyword:"bathroom drain cleaning",volume:450,kd:7,source:"user PDF plumbinghands-1009-longtail-keywords-v2.pdf (Ahrefs via PrideSEO US 27 Dec 2026)"},
 ],verdict:"FAIL strict; PASS longtail drain cleaning shower 500/KD3 + bathroom sink 500/KD0",missing:[]},
 {ownerPath:"/blog/shower-water-suddenly-scalding-or-freezing-what-it-means",retarget:"water heater repair (adjacent, intent mismatch noted)",evidenced:[
  {keyword:"water heater repair",volume:201000,kd:36,source:"https://juviox.com/insights/plumbing-seo-keywords/"},
  {keyword:"no hot water",volume:2900,kd:19,source:"https://juviox.com/insights/plumbing-seo-keywords/"},
  {keyword:"water heater repair",volume:53000,kd:2,source:"user PDF plumbinghands-1009-longtail-keywords-v2.pdf (Ahrefs via PrideSEO US 27 Dec 2026)"},
 ],verdict:"FAIL exact (no scalding term in PDF/open); adjacent water heater repair 53K/KD2 PDF vs KD36 open - conflict, intent mismatch",missing:["scalding shower / water heater too hot vol+KD"]},
 {ownerPath:"/guides/dfw-water-shutoff-freeze-checklist",retarget:"frozen pipes",evidenced:[
  {keyword:"frozen pipes",volume:8100,kd:41,source:"https://bytezeroinc.com/seo-for-plumbers + https://juviox.com/insights/plumbing-seo-keywords/ (Semrush KD)"},
  {keyword:"how to unfreeze pipes",volume:4400,kd:34,source:"https://juviox.com/insights/plumbing-seo-keywords/"},
  {keyword:"frozen burst pipe repair",volume:60,kd:0,source:"user PDF plumbinghands-1009-longtail-keywords-v2.pdf (Ahrefs via PrideSEO US 27 Dec 2026)"},
  {keyword:"burst pipe repair",volume:1100,kd:0,source:"user PDF plumbinghands-1009-longtail-keywords-v2.pdf (Ahrefs via PrideSEO US 27 Dec 2026)"},
 ],verdict:"FAIL strict; PASS longtail adjacent frozen burst pipe repair 60/KD0 (no freeze-checklist exact term)",missing:[]},
 {ownerPath:"/guides/dfw-polybutylene-pipe-replacement",retarget:"repipe / cost to repipe a house",evidenced:[
  {keyword:"repipe",volume:3600,kd:null,source:"https://pixellmarketing.com/plumbing-seo"},
  {keyword:"cost to repipe a house",volume:590,kd:0,source:"https://azuqe.com/seo-for/plumbers"},
  {keyword:"repipe house cost",volume:260,kd:5,source:"https://yetitrades.com/blog/plumbing-keywords"},
  {keyword:"polybutylene plumbing repiping",volume:70,kd:0,source:"user PDF plumbinghands-1009-longtail-keywords-v2.pdf (Ahrefs via PrideSEO US 27 Dec 2026)"},
  {keyword:"whole house repiping",volume:4800,kd:2,source:"user PDF plumbinghands-1009-longtail-keywords-v2.pdf (Ahrefs via PrideSEO US 27 Dec 2026)"},
  {keyword:"repiping a house",volume:3100,kd:3,source:"user PDF plumbinghands-1009-longtail-keywords-v2.pdf (Ahrefs via PrideSEO US 27 Dec 2026)"},
 ],verdict:"FAIL strict vol (whole house repiping 4.8K/KD2 close); PASS longtail polybutylene plumbing repiping 70/KD0 exact",missing:["polybutylene exact vol+KD"]},
 {ownerPath:"/guides/dfw-emergency-plumbing-costs",retarget:"water heater replacement cost + sewer line replacement cost",evidenced:[
  {keyword:"water heater replacement cost",volume:40500,kd:null,source:"https://querytally.com/markets/plumbing/"},
  {keyword:"sewer line replacement cost",volume:4400,kd:null,source:"https://querytally.com/markets/plumbing/"},
  {keyword:"average plumber cost",volume:8900,kd:4,source:"user PDF plumbinghands-1009-longtail-keywords-v2.pdf (Ahrefs via PrideSEO US 27 Dec 2026)"},
  {keyword:"plumber cost per hour",volume:7300,kd:1,source:"user PDF plumbinghands-1009-longtail-keywords-v2.pdf (Ahrefs via PrideSEO US 27 Dec 2026)"},
  {keyword:"emergency plumber cost",volume:300,kd:2,source:"user PDF plumbinghands-1009-longtail-keywords-v2.pdf (Ahrefs via PrideSEO US 27 Dec 2026)"},
  {keyword:"water heater repair cost",volume:6400,kd:1,source:"user PDF plumbinghands-1009-longtail-keywords-v2.pdf (Ahrefs via PrideSEO US 27 Dec 2026)"},
 ],verdict:"PASS strict via PDF average plumber cost 8.9K/KD4 + plumber cost per hour 7.3K/KD1; PASS longtail emergency plumber cost 300/KD2",missing:["cost terms KD", "emergency plumber cost KD"]},
 {ownerPath:"/guides/how-to-verify-a-texas-plumber-license",retarget:"licensed plumber",evidenced:[
  {keyword:"licensed plumber",volume:9900,kd:null,source:"https://querytally.com/markets/plumbing/"},
  {keyword:"licensed plumbers",volume:8100,kd:21,source:"https://seojuice.com/keyword-research/business-services/Team-Building/US/"},
 ],verdict:"FAIL both bars: PDF has zero licence/license terms; open KD21 stands",missing:["texas plumber license verification vol+KD"]},
];
