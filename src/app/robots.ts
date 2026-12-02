import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/site";

export default function robots(): MetadataRoute.Robots {
  return {
    // PH-G-A2: AI search/retrieval crawlers are explicitly allowed. Nothing
    // here blocks training crawlers (Google-Extended, GPTBot, ClaudeBot) —
    // that is deliberate: Google-Extended does not affect Google Search, and
    // blocking it would only cut the site out of AI training data, not search.
    // Training policy, stated plainly: AI search and retrieval crawlers may
    // fetch and cite this site; no crawler is blocked from training use.
    rules: [
      {
        userAgent: "*",
        allow: "/"
      },
      {
        userAgent: "OAI-SearchBot",
        allow: "/"
      },
      {
        userAgent: "Claude-SearchBot",
        allow: "/"
      },
      {
        userAgent: "PerplexityBot",
        allow: "/"
      }
    ],
    sitemap: `${siteConfig.baseUrl}/sitemap.xml`
    // PH-T-L5: IndexNow has no robots.txt directive. The key file lives at
    // /8f32b9e3e4976aab233f8505efad7e01.txt (public/); it must be registered
    // by submitting a URL + key to the IndexNow API / Bing Webmaster Tools —
    // that submission is a manual step, not something robots.txt can do.
  };
}
