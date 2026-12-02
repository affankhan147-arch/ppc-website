import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { CookieConsent } from "@/components/CookieConsent";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { StickyCallBar } from "@/components/StickyCallBar";
import { AdSenseScript } from "@/components/AdSenseScript";
import { ConsentModeDefaults } from "@/components/ConsentModeDefaults";
import { JsonLd, organizationSchema } from "@/lib/schema";
import { siteConfig } from "@/data/site";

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
  verification: {
    ...(googleVerification ? { google: googleVerification } : {}),
    ...(bingVerification ? { other: { "msvalidate.01": bingVerification } } : {})
  }
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <head>
    <ConsentModeDefaults />
        {/* PH-T-L4: the AdSense script is no longer hardcoded here. It is
            loaded at runtime by <AdSenseScript />, which skips injection on
            error pages (the 404 page carries a #not-found-page marker), so
            ads never render on 404s. This also keeps adsbygoogle.js out of
            the server-rendered <head> on every page. */}
        <AdSenseScript />
      </head>
      <body>
        <JsonLd data={organizationSchema()} />
        <Header />
        {children}
        <Footer />
        <StickyCallBar />
        <CookieConsent gaId="G-MQ820VTTB0" />
      </body>
    </html>
  );
}
// cache-bust 2026-07-20T13:43:45.5392691+05:00
