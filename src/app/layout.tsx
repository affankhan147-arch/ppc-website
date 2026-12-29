import type { Metadata } from "next";
import type { ReactNode } from "react";
import { headers } from "next/headers";
import "./globals.css";
import { CookieConsent } from "@/components/CookieConsent";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { StickyCallBar } from "@/components/StickyCallBar";
import { AdSenseScript } from "@/components/AdSenseScript";
import { ConsentModeDefaults } from "@/components/ConsentModeDefaults";
import { JsonLd, organizationSchema, webSiteSchema } from "@/lib/schema";
import { siteConfig } from "@/data/site";
import { isEEARegionCountry } from "@/lib/eeaRegion";

const googleVerification = process.env.NEXT_PUBLIC_SEARCH_CONSOLE_TOKEN || process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;
const bingVerification = process.env.NEXT_PUBLIC_BING_WEBMASTER_TOKEN || process.env.NEXT_PUBLIC_BING_VERIFICATION;

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.baseUrl),
  title: {
    default: `${siteConfig.brandName} | Dallas-Fort Worth Emergency Plumbing Connections`,
    template: `%s | ${siteConfig.brandName}`
  },
  description:
    "Emergency plumbing request help across Dallas-Fort Worth for urgent drain, sewer, pipe, toilet, and water-heater problems.",
  applicationName: siteConfig.brandName,
  icons: { icon: "/icon.svg", shortcut: "/icon.svg", apple: "/icon.svg" },
  verification: {
    ...(googleVerification ? { google: googleVerification } : {}),
    ...(bingVerification ? { other: { "msvalidate.01": bingVerification } } : {})
  }
};

export default async function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  // Fix 4 (W1/W2): gate the custom cookie banner on the visitor's region,
  // read server-side from Cloudflare's `cf-ipcountry` header and passed as
  // an `isEEARegion` prop. EEA/UK/CH visitors see Google's Funding Choices
  // message instead (banner suppressed, footer link re-opens Funding
  // Choices). A missing/unparseable header fails open to the banner.
  // NOTE: reading headers() in the root layout opts routes into dynamic
  // rendering (verified by build: pages render ƒ Dynamic, only the
  // force-static routes stay prerendered). Accepted: the brief's recommended
  // server-side gate; a middleware-cookie variant would keep pages static
  // if this cost ever needs revisiting.
  const isEEARegion = isEEARegionCountry((await headers()).get("cf-ipcountry"));

  return (
    <html lang="en">
      <head>
    <link rel="preload" as="image" href="/images/brand/plumbing-hands-mark.svg" fetchPriority="high" />
        <link rel="preload" as="image" href="/images/photography/service-van.webp" />
    <ConsentModeDefaults />
        {/* PH-T-L4: the AdSense script is no longer hardcoded here. It is
            loaded at runtime by <AdSenseScript />, which skips injection on
            error pages (the 404 page carries a #not-found-page marker), so
            ads never render on 404s. This also keeps adsbygoogle.js out of
            the server-rendered <head> on every page. */}
        <AdSenseScript />
      </head>
      <body>
        <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-pill focus:bg-paper focus:px-4 focus:py-2 focus:font-bold focus:text-ink">Skip to main content</a>
        <JsonLd data={[organizationSchema(), webSiteSchema()]} />
        <Header />
        <div id="main-content" tabIndex={-1}>{children}</div>
        <Footer isEEARegion={isEEARegion} />
        <StickyCallBar />
        <CookieConsent gaId="G-MQ820VTTB0" isEEARegion={isEEARegion} />
      </body>
    </html>
  );
}
// cache-bust 2026-07-20T13:43:45.5392691+05:00
