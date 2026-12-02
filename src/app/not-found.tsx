import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  // Single <title>: the root layout template appends "| Plumbing Hands".
  title: "Page not found",
  description:
    "The page you asked for is not on Plumbing Hands. Call 1 844-397-8298 for emergency plumbing help across Dallas-Fort Worth, or start from the homepage.",
  robots: { index: false }
};

/**
 * PH-T-L4: the site had no custom 404. Next.js renders this page for unknown
 * routes, wrapped by the root layout — so the header/footer/call bar still
 * render, but <AdSenseScript /> sees the #not-found-page marker and skips
 * loading adsbygoogle.js on this page.
 */
export default function NotFound() {
  return (
    <main id="not-found-page" className="mx-auto max-w-3xl px-4 py-16">
      <h1 className="text-3xl font-bold text-ink">Page not found</h1>
      <p className="mt-4 text-lg leading-7 text-ink-2">
        The page you asked for is not on Plumbing Hands. If you need emergency
        plumbing help right now, call <strong>1&nbsp;844-397-8298</strong> — the
        phone line is answered 24/7 across Dallas-Fort Worth.
      </p>
      <p className="mt-4 text-ink-2">
        <Link href="/" className="font-semibold text-accent underline">
          Go to the Plumbing Hands homepage
        </Link>{" "}
        or{" "}
        <Link href="/contact" className="font-semibold text-accent underline">
          see how to contact us
        </Link>
        .
      </p>
    </main>
  );
}
