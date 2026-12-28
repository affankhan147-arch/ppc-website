import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CallButton } from "@/components/CallButton";
import { ContextualInterlinks, CostFactors, DirectAnswer, EmergencySteps, EnhancementSections, FAQBlock, LowRankDepth, InfoListSection, InternalLinks, LocalGuidance, OfficialSources } from "@/components/PageSections";
import { cities, isPriorityCityService, priorityCityServiceCombos } from "@/data/cities";
import { cityServicePagesReviewed, reviewLabel } from "@/data/contentReviewed";
import { costGuides } from "@/data/costGuides";
import { getCitySources } from "@/data/externalSources";
import { emergencyFaqs, universalFaqs } from "@/data/faqs";
import { lowRankFaqs } from "@/data/lowRankPremium";
import { cityServiceEnhancements } from "@/data/pageEnhancements";
import { problems } from "@/data/problems";
import { isPrunedCombo } from "@/data/prunedCombos";
import { services } from "@/data/services";
import { getCityServiceImage } from "@/lib/articleImages";
import { comboDescription } from "@/lib/comboMeta";
import { titleCase } from "@/lib/format";
import { buildMetadata, truncateForMeta } from "@/lib/seo";
import { JsonLd, breadcrumbSchema, faqSchema, serviceSchema, webPageSchema } from "@/lib/schema";
import InBodyVisual from "@/components/InBodyVisual";

type Props = {
  params: Promise<{ citySlug: string; serviceSlug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return priorityCityServiceCombos.map((combo) => ({ citySlug: combo.citySlug, serviceSlug: combo.serviceSlug }));
}

export async function generateMetadata({ params }: Props) {
  const { citySlug, serviceSlug } = await params;
  const city = cities.find((item) => item.slug === citySlug);
  const service = services.find((item) => item.slug === serviceSlug);
  if (!city || !service || !isPriorityCityService(city.slug, service.slug)) return {};
  const hasOwnUrgencySignal = service.slug === "24-hour-emergency-plumber" || service.slug === "same-day-plumber-connection";
  const cityHeading = service.cityHeading?.replace("{city}", city.name);
  const metadata = buildMetadata({
    title:
      cityHeading ??
      (hasOwnUrgencySignal
        ? `${titleCase(service.name)} in ${city.name}, TX`
        : `24/7 ${titleCase(service.name)} in ${city.name}, TX`),
    description: truncateForMeta(
      comboDescription(
        service.slug,
        city.name,
        cityHeading
          ? `${city.name}, TX: ${service.shortAnswer}`
          : `Need ${titleCase(service.name)} in ${city.name}? ${service.shortAnswer}`
      )
    ),
    path: `/cities/${city.slug}/${service.slug}`
  });
  // Prune decision 11 Dec 2026 (tracker #60): the 46 zero-impression
  // small-city commercial/same-day combos emit noindex,follow and leave the
  // sitemap; pages stay live. See src/data/prunedCombos.ts.
  return isPrunedCombo(city.slug, service.slug)
    ? { ...metadata, robots: { index: false, follow: true } }
    : metadata;
}

export default async function CityServicePage({ params }: Props) {
  const { citySlug, serviceSlug } = await params;
  const city = cities.find((item) => item.slug === citySlug);
  const service = services.find((item) => item.slug === serviceSlug);
  if (!city || !service || !isPriorityCityService(city.slug, service.slug)) notFound();

  const displayName = titleCase(service.name);
  const pageHeading = service.cityHeading?.replace("{city}", city.name) ?? `${displayName} in ${city.name}, TX`;
  const is24Hour = service.slug === "24-hour-emergency-plumber";
  const path = `/cities/${city.slug}/${service.slug}`;
  const enhancement = cityServiceEnhancements[`${city.slug}/${service.slug}`];
  // B3-PH-3 (2026-12-07): the three losing problems pages no longer receive
  // combo links. Burst-pipe combos linked "Burst pipe first steps" and
  // water-heater combos linked "No hot water emergency" /
  // "Water heater leaking emergency" via relatedProblems; those links are
  // re-pointed to the service pages below. Ceiling-leak (burst-pipe) is
  // unrelated to this fix and stays.
  const REMOVED_PROBLEM_SLUGS = ["burst-pipe-first-steps", "no-hot-water-emergency", "water-heater-leaking-emergency"];
  const relatedProblems = problems
    .filter((problem) => problem.relatedServiceSlug === service.slug && !REMOVED_PROBLEM_SLUGS.includes(problem.slug))
    .slice(0, 2);
  const relatedCostGuide = costGuides.find((guide) => guide.relatedServiceSlug === service.slug);
  const localFaqs = [
    ...(enhancement?.extraFaqs || []),
    {
      question: `When should I call for ${displayName} in ${city.name}?`,
      answer: `Call when the problem risks property damage, wastewater exposure, fixture shutdown, or worsening backup symptoms. ${service.shortAnswer}`
    },
    {
      question: `How should I use this ${city.name} service-area page?`,
      answer: "Use it to describe the service need and request a provider connection. Service availability depends on provider coverage in your area."
    }
  ];
  // H-4: once a combo has >= 4 local FAQs, drop the generic safety Q&As
  // (they stay on /faq) and render local-only; otherwise keep the current
  // assembly so untouched combos still show 8 FAQs.
  const faqs = [...(lowRankFaqs[path] || []), ...(localFaqs.length >= 4 ? localFaqs : [...localFaqs, ...emergencyFaqs, ...universalFaqs])].slice(0, 8);

  // D-13 (Week 1) + B3-PH-4 (2026-12-07): nearby cities are the 8 closest by
  // list order, regardless of market. The old same-market-only filter left the
  // Houston, Austin, San Antonio and San Marcos combos with no nearby links
  // at all (each market has a single city, except Austin/San Marcos), so they
  // sat at 2-3 in-main inbound links while every DFW combo had 9+. With the
  // market filter dropped, the crawl shows every city at >= 4 nearby inbound
  // links (Houston 7, Austin 6, San Antonio 5, San Marcos 4). The section
  // heading says "other Texas cities" because the list is no longer
  // geographically "nearby" for the cross-market entries.
  const currentCityIndex = cities.findIndex((c) => c.slug === city.slug);
  const nearbyCities = cities
    .filter((c) => c.slug !== city.slug && isPriorityCityService(c.slug, service.slug))
    .map((c) => ({ city: c, distance: Math.abs(cities.findIndex((item) => item.slug === c.slug) - currentCityIndex) }))
    .sort((a, b) => a.distance - b.distance || a.city.name.localeCompare(b.city.name))
    .slice(0, 8)
    .map(({ city: c }) => c);

  return (
    <main className="page-shell">
      <JsonLd
        data={[
          webPageSchema(path, `${displayName} in ${city.name}`, service.shortAnswer, { dateModified: cityServicePagesReviewed }),
          serviceSchema(`${displayName} in ${city.name}`, path, service.shortAnswer, city.name, titleCase(service.name)),
          breadcrumbSchema([
            { name: city.name, path: `/cities/${city.slug}` },
            { name: displayName, path }
          ]),
          faqSchema(faqs, path)
        ]}
      />
      <Breadcrumbs items={[{ label: city.name, href: `/cities/${city.slug}` }, { label: displayName, href: path }]} />
      <div className="mt-6">
        <article>
          <h1 className="display-title font-bold">{pageHeading}</h1>
          {/* PH-C-F7: visible review date for this template-driven page. */}
          <p className="mt-3 text-sm text-muted">Last reviewed {reviewLabel(cityServicePagesReviewed)}</p>
          {is24Hour ? (
            <p className="lead mt-4 text-ink-2">
              Need a 24 hour plumber in {city.name} after regular business hours? This page is for the late-night, overnight, weekend, and
              holiday calls: a leak at 2 a.m., a backed-up toilet on a Sunday. For daytime or general help, start with the{" "}
              <Link className="font-bold text-accent underline" href={`/cities/${city.slug}`}>
                emergency plumber in {city.name}, TX
              </Link>{" "}
              page. Confirm availability, after-hours pricing, credentials, and arrival time directly with the provider.
            </p>
          ) : (
            <p className="lead mt-4 text-ink-2">
              Searching for {displayName.toLowerCase()} near {city.name}, available 24 hours a day? Local guidance for {city.name} homeowners and
              property managers who need {displayName.toLowerCase()}. For any other urgent problem, start with the{" "}
              {/* Keyword overhaul 04: every city x service page points "emergency plumber in <city>" at the city hub,
                  because Search Console showed these pages ranking 40-70 for the hub's query and splitting it. */}
              <Link className="font-bold text-accent underline" href={`/cities/${city.slug}`}>
                emergency plumber in {city.name}, TX
              </Link>{" "}
              page. Confirm availability, pricing, credentials, and arrival details directly with the provider.
            </p>
          )}
          <div className="mt-6">
            <CallButton location={`city-service-${city.slug}-${service.slug}-top`} pagePath={path} pageType="city-service" city={city.name} service={displayName} />
          </div>
        </article>
        <div className="photo-frame mt-6 h-64 w-full sm:h-80">
          <Image
            src={getCityServiceImage(city.slug, service.slug, priorityCityServiceCombos.findIndex((combo) => combo.citySlug === city.slug && combo.serviceSlug === service.slug))}
            alt={`${displayName} in ${city.name}, TX - provider responding to an active service call`}
            fill
            sizes="(min-width: 1024px) 56rem, 100vw"
            className="object-cover"
            priority
          />
        </div>
      </div>

      <DirectAnswer>
        In {city.name}, {service.shortAnswer.charAt(0).toLowerCase() + service.shortAnswer.slice(1)}
      </DirectAnswer>
      {service.slug === "burst-pipe-emergency" ? (
        <p className="mt-4 leading-7 text-ink-2">
          <Link className="font-bold text-accent underline" href="/services/burst-pipe-emergency">
            Burst pipe repair
          </Link>{" "}
          in {city.name} is available 24 hours a day: shut off the main water valve first, then request a provider
          connection for the split section before it soaks the room.
        </p>
      ) : null}
      <InBodyVisual path={path} />
      <EmergencySteps steps={service.steps} />
      <InfoListSection
        title={`${city.name} service-area guidance`}
        intro={`This page is focused on ${city.areaHint}. Confirm pricing, credentials, timing, and scope directly with the provider.`}
        items={[
          `Share that the request is in ${city.name} and mention nearby cross streets when calling.`,
          `Describe whether the issue affects one fixture, several fixtures, or the whole property.`,
          `If water or wastewater is active, stop water use where safe before submitting the request.`,
          `Confirm provider availability, licensing, pricing, and arrival details directly before work begins.`
        ]}
      />
      <EnhancementSections enhancement={enhancement} />
      <InfoListSection
        title="What to prepare"
        items={service.callPrep}
      />
      <CostFactors factors={service.costFactors} />
      <LocalGuidance cityName={city.name} />
      {service.slug === "burst-pipe-emergency" && city.marketSlug === "dallas-fort-worth" ? (
        <section className="content-section">
          <h2 className="text-2xl font-bold text-ink">After a hard freeze in {city.name}: what to check</h2>
          <p className="mt-3 leading-7 text-ink-2">Across Dallas-Fort Worth the average first freeze comes around November 22 and the last around March 12 (National Weather Service). After a freeze, check pipes in exterior walls, attics, garages and crawl spaces for wet spots, bulging drywall or low water pressure. A pipe can crack while frozen and only start leaking once it thaws.</p>
          <ul className="mt-4 space-y-2">
            <li><Link className="font-bold text-accent underline" href="/blog/frozen-pipes-dallas-fort-worth-prevention-before-the-next-freeze">How to keep pipes from freezing in DFW</Link></li>
            <li><Link className="font-bold text-accent underline" href="/guides/dfw-freeze-history">How often DFW freezes (NWS data)</Link></li>
            <li><Link className="font-bold text-accent underline" href="/tools/freeze-watch-widget">Live DFW freeze watch</Link></li>
            <li><Link className="font-bold text-accent underline" href="/cost-guides/burst-pipe-emergency-cost-guide">Burst pipe repair cost in {city.name}</Link></li>
          </ul>
        </section>
      ) : null}
      {nearbyCities.length > 0 ? (
        <section className="content-section">
          <h2 className="text-2xl font-bold text-ink">{displayName} in other Texas cities</h2>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {nearbyCities.map((c) => (
              <li key={c.slug}><Link className="font-bold text-accent underline" href={`/cities/${c.slug}/${service.slug}`}>{displayName} in {c.name}</Link></li>
            ))}
          </ul>
        </section>
      ) : null}
      <OfficialSources
        title={`Official resources for ${pageHeading}`}
        intro={`These official sources help ${city.name} homeowners check a plumber's Texas license, find local water service contacts and understand what a home policy usually covers before approving ${displayName.toLowerCase()} work.`}
        links={getCitySources(city.slug, city.name, service.slug)}
      />
      <LowRankDepth path={path} />
      <ContextualInterlinks path={path} />
      <FAQBlock faqs={faqs} />
      <InternalLinks
        extra={[
          ...(enhancement?.extraLinks || []),
          { label: `${city.name} emergency plumbing`, href: `/cities/${city.slug}` },
          { label: `${displayName} service page`, href: `/services/${service.slug}` },
          ...relatedProblems.map((problem) => ({ label: problem.title, href: `/problems/${problem.slug}` })),
          // B3-PH-3 (2026-12-07): the removed problems links are replaced with
          // service-page links carrying the plain service anchor.
          ...(service.slug === "burst-pipe-emergency"
            ? [{ label: "Burst pipe emergency", href: "/services/burst-pipe-emergency" }]
            : []),
          ...(service.slug === "water-heater-emergency"
            ? [{ label: "Water heater emergency", href: "/services/water-heater-emergency" }]
            : []),
          // B3-PH-2 (2026-12-07): the burst-pipe cost-guide anchor is
          // city-qualified on combos so the head anchor flows to the service
          // page instead of the guide.
          ...(relatedCostGuide
            ? [
                {
                  label:
                    service.slug === "burst-pipe-emergency"
                      ? `Burst pipe repair cost in ${city.name}`
                      : relatedCostGuide.title,
                  href: `/cost-guides/${relatedCostGuide.slug}`
                }
              ]
            : [])
        ]}
      />
    </main>
  );
}
