import { cities } from "@/data/cities";
import { contentPublished } from "@/data/contentDates";
import { FAQ } from "@/data/faqs";
import { hasConfiguredPhone, siteConfig } from "@/data/site";
import { joinUrl } from "@/lib/format";

type JsonLdProps = {
  data: Record<string, unknown> | Record<string, unknown>[];
};

export function JsonLd({ data }: JsonLdProps) {
  // PH-S-F11: pages pass an array of schema blocks; emit them as a single
  // {"@context": ..., "@graph": [...]} document and strip the per-item
  // "@context" keys. A single object keeps its own "@context" as before.
  const payload = Array.isArray(data)
    ? {
        "@context": "https://schema.org",
        "@graph": data.map((item) => {
          const { "@context": _ignored, ...rest } = item;
          return rest;
        })
      }
    : data;
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(payload).replace(/</g, "\\u003c") }}
    />
  );
}

// The stable @id every other schema block references for the site itself.
export const organizationId = `${siteConfig.baseUrl}/#organization`;
export const webSiteId = `${siteConfig.baseUrl}/#website`;

export function organizationSchema() {
  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Organization",
    // PH-S-F03: stable @id so WebPage/Article/Service can reference it.
    "@id": organizationId,
    name: siteConfig.legalName,
    url: siteConfig.baseUrl,
    description: siteConfig.serviceStatement,
    // PH-G-L5: each served city is a linked City node, not a bare name.
    areaServed: cities.map((city) => ({
      "@type": "City",
      "@id": joinUrl(siteConfig.baseUrl, `/cities/${city.slug}`),
      name: city.name
    })),
    // PH-S-F03: sameAs is deliberately omitted — the site has no real social
    // or directory profiles yet. Add sameAs only when a real profile exists.
    // PH-S-F02: no logo yet — public/logo.png is 404 on master and there is
    // no other raster logo asset in public/. Do not invent one; logo is
    // BLOCKED until a real logo file exists.
    // Semrush audit fix (2026-12-13): openingHoursSpecification is defined
    // for LocalBusiness/Place, not Organization — it flagged schema
    // validation on all 573 crawled pages. Do NOT change @type to
    // Plumber/LocalBusiness (referral service, no publishable street
    // address). The 24/7 signal moves to contactPoint.hoursAvailable,
    // which is valid on ContactPoint (added below with the phone).
  };

  if (hasConfiguredPhone()) {
    schema.telephone = siteConfig.phoneE164;
    schema.contactPoint = {
      "@type": "ContactPoint",
      telephone: siteConfig.phoneE164,
      contactType: "customer service",
      areaServed: "US",
      hoursAvailable: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        opens: "00:00",
        closes: "23:59"
      }
    };
  }

  return schema;
}

// Semrush audit fix (2026-12-13): WebPage.isPartOf references webSiteId on
// every page, but no WebSite node was emitted anywhere — the reference
// dangled. Emit the node sitewide from the layout graph; publisher points
// back to the Organization.
export function webSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": webSiteId,
    url: siteConfig.baseUrl,
    name: siteConfig.brandName,
    publisher: { "@id": organizationId }
  };
}

export function webPageSchema(path: string, name: string, description: string, opts: { dateModified?: string } = {}) {
  const url = joinUrl(siteConfig.baseUrl, path);
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    // PH-S-F03: stable @id per page; isPartOf is an @id reference, not a
    // re-declared WebSite node.
    "@id": url,
    name,
    description,
    url,
    isPartOf: { "@id": webSiteId },
    ...(opts.dateModified ? { dateModified: opts.dateModified } : {})
  };
}

// Article schema now carries a real first-published date (from git history, see
// scripts/gen-content-dates.mjs), an author, and optional image/citations. Answer engines
// (Google AI Overviews, Bing/Copilot, ChatGPT search, Perplexity) favour dated, attributed sources.
export function articleSchema(
  path: string,
  headline: string,
  description: string,
  opts: { image?: string; citations?: string[] } = {}
) {
  const url = joinUrl(siteConfig.baseUrl, path);
  // PH-S-F03: publisher is an @id reference to the Organization, not a
  // re-declared bare Organization node. Author is the named editor Sunny
  // (a Person) — the name the site owner gave 2026-12-03; do not invent a
  // different name here.
  const orgRef = { "@id": organizationId };
  const published = contentPublished[path];
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline,
    description,
    url,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    ...(published ? { datePublished: published, dateModified: published } : {}),
    ...(opts.image ? { image: opts.image.startsWith("http") ? opts.image : joinUrl(siteConfig.baseUrl, opts.image) } : {}),
    author: { "@type": "Person", name: "Sunny" },
    publisher: orgRef,
    ...(opts.citations && opts.citations.length ? { citation: opts.citations } : {}),
    inLanguage: "en-US"
  };
}

export function publishedLabel(path: string): string | null {
  const date = contentPublished[path];
  if (!date) return null;
  return new Date(`${date}T12:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC"
  });
}

// Visible byline under an H1. Same date as the schema so the two never disagree.
export function Byline({ path }: { path: string }) {
  const label = publishedLabel(path);
  return (
    <p className="mt-3 text-sm text-muted">
      By Sunny{label ? <> · Published {label}</> : null}
    </p>
  );
}

// M-5 (Batch C-ML, 2026-12-02): visible author box for blog/guide pages.
// The named editor is Sunny — the name the site owner gave 2026-12-03 —
// matching the <Byline /> and the Article author. Do not invent a different
// name here.
export function AuthorBox({ path }: { path: string }) {
  const label = publishedLabel(path);
  return (
    <section className="content-section" aria-label="About this guide">
      <h2 className="text-2xl font-bold text-ink">About this guide</h2>
      <p className="mt-3 leading-7 text-ink-2">
        Written by Sunny{label ? <> · Published {label}</> : null}. Our guides are
        written from Dallas-Fort Worth sources -- city water and permit records, Texas licensing data and National
        Weather Service freeze data -- and every guide links the official sources it used at the bottom of the page.
      </p>
    </section>
  );
}

export function serviceSchema(
  name: string,
  path: string,
  description: string,
  areaServed: string = siteConfig.marketName,
  serviceType?: string
) {
  const url = joinUrl(siteConfig.baseUrl, path);
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    // PH-S-F03 / PH-S-F10: stable @id; serviceType names the service kind.
    // Semrush audit fix (2026-12-13): #service suffix so the Service node
    // no longer shares the page URL @id with the WebPage node.
    "@id": `${url}#service`,
    name,
    description,
    // Semrush audit fix (2026-12-13): areaServed was a bare string;
    // schema.org expects Place/AdministrativeArea/GeoShape.
    areaServed: { "@type": "AdministrativeArea", name: areaServed },
    // PH-S-F01: NO provider. The matched provider varies per call and is
    // un-named, so naming Plumbing Hands as the provider contradicted the
    // referral model (the audit's central schema finding). Do not re-add a
    // provider here — that reintroduces the contradiction. (PH-S-F10's
    // "@id-linked provider" suggestion is rejected for this reason; the
    // serviceType param above is the part of F10 that is implemented.)
    ...(serviceType ? { serviceType } : {}),
    url
  };
}

export function faqSchema(faqs: FAQ[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer
      }
    }))
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: joinUrl(siteConfig.baseUrl, item.path)
    }))
  };
}

// PH-S-F07: free tools (calculators, widgets, checklists) get a WebApplication
// block so search can recognise them as tools, not articles. No price is
// charged for any of them (offers price 0, USD).
// PH-S-F06 / PH-C-F8: howToSchema was removed in this batch — the deprecated
// HowTo block is dropped from the blog template; no other page used it.
export function webApplicationSchema(path: string, name: string, description: string) {
  const url = joinUrl(siteConfig.baseUrl, path);
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    // Batch 2 (14 Dec 2026): distinct @id so WebApplication no longer shares
    // the WebPage @id (Semrush invalid-structured-data on /tools pages).
    "@id": `${url}#webapplication`,
    name,
    description,
    url,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Any",
    isAccessibleForFree: true,
    offers: {
      "@type": "Offer",
      price: 0,
      priceCurrency: "USD"
    }
  };
}
