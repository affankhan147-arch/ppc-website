// Verified live posted material only. No reviews, ratings or testimonials are
// claimed here. Add an entry only after the platform post is verified live with
// its exact URL, and set articlePath to the matching website article so the
// "Reviews / Posted material" section renders below that article only.
// Entries without articlePath are verified live but not yet matched to one
// article; they render nowhere until matched (never guess a match).
export type PostedMaterial = {
  platform: "LinkedIn" | "Facebook" | "YouTube" | "Pinterest";
  title: string;
  url: string;
  date: string;
  articlePath?: string;
  reviewStatus: "Posted \u2014 awaiting reader review" | "Reviewed";
};

export const postedMaterial: PostedMaterial[] = [
  { platform: "LinkedIn", title: "DFW freeze prep: find, test and photograph your water shutoff", url: "https://www.linkedin.com/pulse/dfw-freeze-prep-find-test-photograph-your-water-shutoff-ajgxf/", date: "2026-12-21", articlePath: "/guides/dfw-water-shutoff-freeze-checklist", reviewStatus: "Posted \u2014 awaiting reader review" },
  { platform: "LinkedIn", title: "DFW water shutoff freeze checklist: what to do before, during and after", url: "https://www.linkedin.com/pulse/dfw-water-shutoff-freeze-checklist-what-do-before-during-qlhdf/", date: "2026-12-23", articlePath: "/guides/dfw-water-shutoff-freeze-checklist", reviewStatus: "Posted \u2014 awaiting reader review" },
  { platform: "LinkedIn", title: "DFW shower drain and freeze protection post", url: "https://www.linkedin.com/posts/plumbinghands_dfw-showerdrain-freezeprotection-activity-7409568971230380032-yb1D", date: "2026-12-23", reviewStatus: "Posted \u2014 awaiting reader review" },
  { platform: "Facebook", title: "PlumbingHands Facebook post, 23 Dec 2026 (1 of 2)", url: "https://www.facebook.com/permalink.php?story_fbid=pfbid0xU2B9eyFsgg5asPT2Uo5myq66vaYZkWXp6opgPFrb3ew9DGzjvaAq3x6awsUjc1Pl&id=61597922481571", date: "2026-12-23", reviewStatus: "Posted \u2014 awaiting reader review" },
  { platform: "Facebook", title: "PlumbingHands Facebook post, 23 Dec 2026 (2 of 2)", url: "https://www.facebook.com/permalink.php?story_fbid=pfbid02qHAXWrFLrciaR36neSmaz4aPr4BW8H5d8S5rKrk9YWfauYnq3wTDbmoGsh1YPBhBl&id=61597922481571", date: "2026-12-23", reviewStatus: "Posted \u2014 awaiting reader review" },
  { platform: "LinkedIn", title: "The 2 a.m. Test", url: "https://www.linkedin.com/pulse/2-am-test-plumbinghands-vfilf/", date: "2026-12-24", articlePath: "/guides/dfw-water-shutoff-freeze-checklist", reviewStatus: "Posted — awaiting reader review" },
  { platform: "LinkedIn", title: "Which Valve First? A DFW Homeowner's Shutoff Decision Guide for Freeze Season", url: "https://www.linkedin.com/pulse/which-valve-first-dfw-homeowners-shutoff-decision-guide-bl2kf/", date: "2026-12-26", articlePath: "/guides/dfw-water-shutoff-freeze-checklist", reviewStatus: "Posted — awaiting reader review" },
  { platform: "Facebook", title: "DFW freeze shutoff post", url: "https://www.facebook.com/61597922481571/posts/122101008411597416", date: "2026-12-26", articlePath: "/guides/dfw-water-shutoff-freeze-checklist", reviewStatus: "Posted — awaiting reader review" },
  { platform: "Pinterest", title: "DFW Freeze Night Checklist pin", url: "https://www.pinterest.com/pin/953003971179691497/", date: "2026-12-26", articlePath: "/guides/dfw-water-shutoff-freeze-checklist", reviewStatus: "Posted — awaiting reader review" },
  { platform: "Facebook", title: "Slab leak detection in DFW post", url: "https://www.facebook.com/61597922481571/posts/122101009137597416", date: "2026-12-26", articlePath: "/blog/slab-leak-detection-dallas-fort-worth", reviewStatus: "Posted — awaiting reader review" },
];
