"use client";

import { useEffect } from "react";

const ADSENSE_SRC =
  "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9781688149019681";

/**
 * PH-T-L4: loads the AdSense script at runtime, but never on error pages.
 * The 404 page renders <main id="not-found-page">; when that marker exists
 * the script is skipped, so adsbygoogle.js never loads on 404s (the
 * AdSense audit finding: the script was served on error pages).
 *
 * This component renders nothing — it only injects the script element into
 * <head> once, after hydration. Keeping the script out of the
 * server-rendered <head> also means built HTML carries no adsbygoogle.js.
 */
export function AdSenseScript() {
  useEffect(() => {
    if (document.getElementById("not-found-page")) return;
    if (document.querySelector(`script[src="${ADSENSE_SRC}"]`)) return;
    const script = document.createElement("script");
    script.async = true;
    script.src = ADSENSE_SRC;
    script.crossOrigin = "anonymous";
    document.head.appendChild(script);
  }, []);

  return null;
}
