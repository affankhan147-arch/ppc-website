import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CallButton } from "@/components/CallButton";
import TopicHubLinks, { TopicHubStrip } from "@/components/TopicHubLinks";
import InBodyVisual from "@/components/InBodyVisual";
import LongtailWinners from "@/components/LongtailWinners";
import PostedMaterialReviews from "@/components/PostedMaterialReviews";
import { ContextualInterlinks, DirectAnswer, EarlyReferralDisclosure, EnhancementSections, FAQBlock, InfoListSection, InternalLinks, LocalGuidance, LowRankDepth, OfficialSources, PathTable , SplitParagraphs } from "@/components/PageSections";
import { cities, getNearbyCities, getPriorityServiceSlugsForCity } from "@/data/cities";
import { cityPagesReviewed, reviewLabel } from "@/data/contentReviewed";
import { getCitySources } from "@/data/externalSources";
import { emergencyFaqs } from "@/data/faqs";
import { lowRankFaqs } from "@/data/lowRankPremium";
import { cityPageEnhancements } from "@/data/pageEnhancements";
import { cityHubEnhancementsDay4, cityHubValuePropsDay4 } from "@/data/cityHubEnhancementsDay4";
import { citySearchAnswers } from "@/data/citySearchAnswers";
import { services } from "@/data/services";
import { siteConfig } from "@/data/site";
import { getArticleImage } from "@/lib/articleImages";
import { titleCase } from "@/lib/format";
import { buildMetadata, truncateForMeta } from "@/lib/seo";
import { JsonLd, breadcrumbSchema, faqSchema, serviceSchema, webPageSchema } from "@/lib/schema";

type Props = {
  params: Promise<{ citySlug: string }>;
};

export function generateStaticParams() {
  return cities.map((city) => ({ citySlug: city.slug }));
}

// CTR pass 2026-10-22: city hubs had thousands of impressions (Plano 7.3k, Fort Worth 7.3k,
// Richardson 3.2k at pos 10) and almost no clicks. The snippet now leads with the call number and
// the problems people actually search for, so it gives a reason to click (or call) straight away.
function buildCityDescription(city: (typeof cities)[number]) {
  const candidates = [
    `24 hour plumber in ${city.name}, TX: call ${siteConfig.phoneDisplay} day or night for burst pipes, sewer backups and water heater leaks. Ask the price first.`,
    `Emergency plumber in ${city.name}, TX? Call ${siteConfig.phoneDisplay} 24/7 for burst pipes, sewer backups, overflowing toilets and water heater leaks, nights and weekends.`,
    `Emergency plumber in ${city.name}, TX? Call ${siteConfig.phoneDisplay} 24/7 for burst pipes, sewer backups, overflowing toilets and water heater leaks.`,
    `Need an emergency plumber in ${city.name}, TX? Request 24/7 plumbing and drain cleaning help covering ${city.areaHint}. Confirm coverage and pricing with your matched provider.`,
    `Need an emergency plumber in ${city.name}, TX? Request 24/7 plumbing and drain cleaning help covering ${city.areaHint}.`,
    `Need an emergency plumber in ${city.name}, TX? Request 24/7 help for plumbing and drain issues near ${city.countyHint}. Confirm pricing with the provider.`,
    `Need an emergency plumber in ${city.name}, TX? Request 24/7 help for plumbing and drain issues near ${city.countyHint}.`
  ];
  const ideal = candidates.find((c) => c.length >= 120 && c.length <= 158);
  if (ideal) return ideal;
  const fitting = candidates.filter((c) => c.length <= 158).sort((a, b) => b.length - a.length)[0];
  if (fitting) return fitting;
  return candidates[candidates.length - 1].slice(0, 155).trimEnd() + "...";
}

// PH-C-F2-top: the value proposition varies per city instead of one templated
// sentence. The top four cities get a hand-written line grounded in the site's
// own city data (pageEnhancements / citySearchAnswers); every other city
// falls back to a sentence built from its areaHint. No invented claims.
const cityValueProps: Record<string, string> = {
  dallas:
    "Dallas sits on Blackland Prairie clay that swells when wet and shrinks when dry, and most homes are built slab-on-grade — so say the home's age and neighborhood (Lakewood, the M Streets, Oak Cliff) when you call; those two facts explain most Dallas plumbing emergencies.",
  "fort-worth":
    "Fort Worth mixes historic pier-and-beam homes in Fairmount and Ryan Place with newer slab construction toward Alliance, so say whether the home is pier-and-beam or slab — that decides what equipment the provider brings.",
  plano:
    "Plano splits by side of the city: East and Central Plano's 1970s–80s copper and galvanized lines fail as they age past 40–50 years, while West Plano's newer PEX-manifold systems fail at valves or fittings — and homes built 1978–1995 may have gray polybutylene pipe.",
  arlington:
    "Much of Arlington went up in the 1970s–90s slab-construction boom — the median home was built in 1986 — so original copper supply lines in those homes are now 40 to 50 years old, the age when pinhole leaks start.",
  // B3-PH-1 (2026-12-07): the ten small-city hubs get hand-written value
  // props grounded in the site's own city data (citySearchAnswers /
  // per-city expansion files), so the hub top is no longer a city-token
  // swap of the template fallback.
  desoto:
    "Most DeSoto homes were built between the 1970s and 1999, so original copper supply lines are now 40 to 50 years old — the age when pinhole leaks start — and older cast iron sewer lines under mature trees are the usual source of backups. Say the home's construction era when you call; it narrows the likely cause fast.",
  "flower-mound":
    "Flower Mound sits on the Tarrant-Denton county border, so the water source depends on the neighborhood — but both sides run hard, 12 to 20 grains per gallon — and established, tree-covered neighborhoods like Lake Forest carry a documented root-intrusion pattern in sewer lines. Say which side of the county line the home is on and how old the trees are; both shape the likely cause.",
  keller:
    "Keller's water is notably hard at 15 to 25 grains per gallon, and established neighborhoods like Hidden Lakes sit on clay soil that settles slabs over time — so water heaters, drains, and slab leaks are the calls that come up most. Mention the heater's age and whether the floor feels warm in one spot; those two facts point the plumber straight at the cause.",
  southlake:
    "Many Southlake homes are larger custom builds with more bathrooms, longer pipe runs, and more than one water heater — so when hot water fails, the first question is which wing or floor lost it. Say which fixtures are affected and which heater serves them; on a multi-zone system that saves the plumber a full-house hunt.",
  "grand-prairie":
    "Parts of Grand Prairie sit in or near the Trinity River and Johnson Creek floodplains, so heavy storms push groundwater into cracked or older sewer lines — and the city's rapid growth spans several plumbing-material generations rather than one era. Say whether the backup only happens when it pours; that one fact separates a storm-driven sewer problem from an everyday clog.",
  "cedar-hill":
    "Cedar Hill sits on a ridge in southern Dallas County near Joe Pool Lake, so drainage patterns change from one street to the next — and expansive clay moves foundations and the pipes under them. Say whether doors or windows have started sticking along with the plumbing problem; together they point to soil movement, not just a clog.",
  duncanville:
    "Duncanville's houses are mostly 1970s–80s construction on expansive clay, so original copper or galvanized supply lines are now 40 to 50 years old — the age when pinhole leaks and corrosion begin. Say the home's decade when you call; a 1970s copper line and a 1980s galvanized line fail in different ways.",
  euless:
    "Euless sits at the geographic center of the Metroplex in the Hurst-Euless-Bedford area — older Bear Creek neighborhoods run 1960s–70s galvanized pipe while newer builds run PEX, and 1980s apartment complexes share drain lines between units. Say whether the home is a house or an apartment and which era it is; a shared-line backup in a complex is a different job from a single-house clog.",
  hurst:
    "Hurst has two plumbing eras side by side: 1960s–70s neighborhoods with galvanized supply lines and cast iron drains, and a 1980s–90s building boom that introduced polybutylene pipe — plus a busy commercial corridor along Pipeline Road. Say the home's decade when you call; a 1980s polybutylene line fails without warning at its fittings, while a 1960s galvanized line rusts slowly from the inside.",
  bedford:
    "Bedford's water measures around 107 parts per million — about 6.3 grains per gallon — softer than most of DFW, so scale is less of a story here than roots: tree-heavy neighborhoods like Mayfair Hills push roots into older cast iron sewer lines. Say whether the drains clog every few months; that pattern points to roots, not grease."
};

function cityValueProp(city: (typeof cities)[number]): string {
  return cityValueProps[city.slug] ?? cityHubValuePropsDay4[city.slug] ?? `In ${city.name}, that covers ${city.areaHint}.`;
}

export async function generateMetadata({ params }: Props) {
  const { citySlug } = await params;
  const city = cities.find((item) => item.slug === citySlug);
  if (!city) return {};
  return buildMetadata({
    // Task197: lead with the exact GSC head phrase ("emergency plumber {city} tx") and add the
    // "emergency plumbing" variant. "24 hour plumber" intent now belongs to the 24h combo page.
    title: `24 Hour Emergency Plumber in ${city.name}, TX`,
    absoluteTitle: true,
    description: truncateForMeta(buildCityDescription(city)),
    path: `/cities/${city.slug}`
  });
}

export default async function CityPage({ params }: Props) {
  const { citySlug } = await params;
  const city = cities.find((item) => item.slug === citySlug);
  if (!city) notFound();

  const pageHeading = `Emergency Plumber in ${city.name}, TX`;
  const path = `/cities/${city.slug}`;
  const priorityServiceSlugs = getPriorityServiceSlugsForCity(city.slug);
  const has24HourPage = priorityServiceSlugs.includes("24-hour-emergency-plumber");
  const enhancement = cityPageEnhancements[city.slug] ?? cityHubEnhancementsDay4[city.slug];
  const searchAnswers = citySearchAnswers[city.slug];
  const cityServiceLinks = priorityServiceSlugs
    .map((serviceSlug) => services.find((service) => service.slug === serviceSlug))
    .filter((service): service is (typeof services)[number] => Boolean(service));
  const nearbyCities = getNearbyCities(city.slug, 4);
  const localFaqs = [
    ...(enhancement?.extraFaqs || []),
    {
      question: `Can I request emergency plumbing help in ${city.name}?`,
      answer: `Yes. This page helps route urgent plumbing and drain requests in ${city.name} to available plumbing professionals serving the area where coverage is available.`
    },
    {
      // L-11 (Batch C-ML, 2026-12-02): "near-me" phrasing removed from on-page
      // copy, matching the standing keyword-mapping exclusion.
      question: `Is there a 24-hour plumber in ${city.name}?`,
      answer: `Requests for ${city.name} are routed to available providers around the clock, but confirm actual arrival timing directly -- 24-hour coverage means the request can be submitted any time, not that a technician is guaranteed to be on-site instantly.`
    },
    {
      question: `How should I use the ${city.name} service-area page?`,
      answer: "Use it to request help for a local plumbing issue. Service availability depends on provider coverage in your area."
    }
  ];
  // H-4: once a city page has >= 4 local FAQs, drop the generic safety Q&As
  // (they stay on /faq) and render local-only; otherwise keep the current
  // assembly so untouched city pages still show 8 FAQs. (This template has
  // 3 local template questions, so >= 4 local means >= 1 extraFaq.)
  // Lagging-4: FAQ accordion capped at 6; the universal generic tail is
  // pruned and at most 2 emergency FAQs fill a thin local set. Schema and
  // visible FAQs read this same array. Template-wide for city pages.
  const faqs = [...(lowRankFaqs[path] || []), ...(localFaqs.length >= 4 ? localFaqs : [...localFaqs, ...emergencyFaqs.slice(0, 2)])].slice(0, 6);

  return (
    <main className="page-shell">
      <JsonLd
        data={[
          webPageSchema(path, pageHeading, `Provider connection page for urgent plumbing in ${city.name}.`, { dateModified: cityPagesReviewed }),
          serviceSchema(`Emergency Plumbing in ${city.name}, TX`, path, `Request an emergency plumber connection serving ${city.name}, TX.`, city.name, "Emergency Plumbing"),
          breadcrumbSchema([{ name: "Cities", path: "/cities" }, { name: city.name, path }]),
          faqSchema(faqs, path)
        ]}
      />
      <Breadcrumbs items={[{ label: "Cities", href: "/cities" }, { label: city.name, href: path }]} />
      <div className="mt-6">
        <article>
          <h1 className="display-title font-bold">{pageHeading}</h1>
          {/* PH-C-F7: visible review date for this template-driven page. */}
          <p className="mt-3 text-sm text-muted">Last reviewed {reviewLabel(cityPagesReviewed)}</p>
          <p className="lead mt-4 text-ink-2">
            Need an emergency plumber in {city.name}, TX? This page routes emergency plumbing calls: active leaks, pipe breaks, drain and
            sewer backups, overflowing toilets, and water heater failures, in {city.name} and nearby {city.countyHint} areas to available providers.
          </p>
          <p className="lead mt-4 text-ink-2">
            {cityValueProp(city)}
            {has24HourPage ? (
              <>
                {" "}Calling late at night or on a weekend? See the{" "}
                <Link className="font-bold text-accent underline" href={`/cities/${city.slug}/24-hour-emergency-plumber`}>
                  24 hour plumber in {city.name}
                </Link>{" "}
                page.
              </>
            ) : null}
          </p>
          <EarlyReferralDisclosure />
          <TopicHubStrip path={path} />
          <InBodyVisual path={path} />
          <div className="mt-6">
            <CallButton location={`city-${city.slug}-top`} pagePath={path} pageType="city" city={city.name} service="Emergency plumbing" />
          </div>
        </article>
        <div className="photo-frame mt-6 h-64 w-full sm:h-80">
          <Image
            src={getArticleImage(undefined, 178 + cities.findIndex((item) => item.slug === city.slug))}
            alt={`Emergency plumbing referral for a ${city.name}, Texas home: confirm the provider licence, scope and written price`}
            fill
            sizes="(min-width: 1024px) 56rem, 100vw"
            className="object-cover"
            priority
            fetchPriority="high"
          />
        </div>
      </div>

      <DirectAnswer>
        If you are in {city.name} and a plumbing issue can damage property, expose people to wastewater, or stop essential fixtures,
        stop water use where safe and request a provider connection.
      </DirectAnswer>
      <LocalGuidance cityName={city.name} />
      <EnhancementSections enhancement={enhancement} />
      {searchAnswers ? (
        <section className="content-section">
          <h2 className="text-2xl font-bold text-ink">{searchAnswers.title}</h2>
          <SplitParagraphs text={searchAnswers.intro} />
          <div className="mt-6 space-y-6">
            {searchAnswers.items.map((item) => (
              <div key={item.question}>
                <h3 className="text-lg font-bold text-ink">{item.question}</h3>
                <SplitParagraphs className="mt-2 leading-7 text-ink-2" text={item.answer} />
                {item.link ? (
                  <p className="mt-2">
                    <Link className="font-bold text-accent underline" href={item.link.href}>
                      {item.link.label}
                    </Link>
                  </p>
                ) : null}
                {/* Batch C (L-4): render the dated source link when an answer
                    carries one, so cited prices are verifiable on the page. */}
                {item.source ? (
                  <p className="mt-1 text-sm">
                    <span className="text-ink-2">Source: </span>
                    <Link className="font-bold text-accent underline" href={item.source.href}>
                      {item.source.label}
                    </Link>
                  </p>
                ) : null}
              </div>
            ))}
          </div>
        </section>
      ) : null}
      {city.marketSlug === "dallas-fort-worth" ? (
        <section className="content-section">
          <h2 className="text-2xl font-bold text-ink">Freeze season in {city.name}: protect your pipes</h2>
          <p className="mt-3 leading-7 text-ink-2">
            Across Dallas-Fort Worth the average first freeze comes around November 22 and the last around March 12 (National Weather Service). Pipes in exterior walls, attics, garages and crawl spaces freeze first. If one splits, shut off the main water valve before anything else, then call.
          </p>
          <ul className="mt-4 space-y-2">
            <li>
              <Link className="font-bold text-accent underline" href={`/cities/${city.slug}/burst-pipe-emergency`}>
                Burst pipe help in {city.name}
              </Link>
            </li>
            <li>
              <Link className="font-bold text-accent underline" href="/guides/dfw-burst-pipes">
                Burst pipes in DFW: causes, costs and first steps
              </Link>
            </li>
            <li>
              <Link className="font-bold text-accent underline" href="/guides/dfw-freeze-history">
                How often DFW freezes (NWS data)
              </Link>
            </li>
            <li>
              <Link className="font-bold text-accent underline" href="/tools/freeze-watch-widget">
                Live DFW freeze watch
              </Link>
            </li>
          </ul>
        </section>
      ) : null}
      <InfoListSection
        title={`Emergency plumbing situations in ${city.name}`}
        intro={`This page is organized around ${city.areaHint}. Confirm pricing, credentials, timing, and scope directly with the provider.`}
        items={[
          "Older fixtures, high-use bathrooms, apartment buildings, restaurants, and slab plumbing can all create urgent calls.",
          "Drain and sewer symptoms should be treated faster when several fixtures react at once.",
          "Active leaks should be shut off at the fixture valve or main valve when safe.",
          "Requests submitted after hours or on weekends are routed the same way as daytime requests -- 24-hour coverage does not mean guaranteed instant arrival, so confirm timing directly.",
          "Pricing, arrival, and licensing should be confirmed directly with the matched provider."
        ]}
      />

      <section className="content-section">
        <h2 className="text-2xl font-bold text-ink">Urgent service options for {city.name}</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <Link key={service.slug} className="premium-card p-4 font-bold text-ink" href={`/services/${service.slug}`}>
              {titleCase(service.name)}
            </Link>
          ))}
        </div>
      </section>
      {cityServiceLinks.length ? (
        <section className="content-section">
          <h2 className="text-2xl font-bold text-ink">High-priority {city.name} emergency pages</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {cityServiceLinks.map((service) => (
              <Link key={service.slug} className="premium-card p-4 font-bold text-ink" href={`/cities/${city.slug}/${service.slug}`}>
                {titleCase(service.name)} in {city.name}
              </Link>
            ))}
          </div>
        </section>
      ) : null}
      <section className="content-section">
        <h2 className="text-2xl font-bold text-ink">Nearby DFW locations</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {nearbyCities.map((nearby) => (
            <Link key={nearby.slug} className="premium-card p-4 font-bold text-ink" href={`/cities/${nearby.slug}`}>
              {nearby.name}
            </Link>
          ))}
        </div>
      </section>

      <OfficialSources
        title={`Official ${city.name} and Texas plumbing resources`}
        intro={`Before any plumbing work starts in ${city.name}, it helps to know where the official information lives. The city site covers water service, outage notices and permit rules, and every plumber working in Texas must hold a license from the Texas State Board of Plumbing Examiners, which you can check online in about a minute.`}
        links={getCitySources(city.slug, city.name)}
      />
      <LowRankDepth path={path} />
      <PathTable path={path} />
      <ContextualInterlinks path={path} />
      <LongtailWinners path={path} />
      <TopicHubLinks path={path} />
      <FAQBlock faqs={faqs} />
      <PostedMaterialReviews articlePath={path} />
      <InternalLinks
        extra={[
          ...(enhancement?.extraLinks || []),
          ...services.slice(0, 4).map((service) => ({ label: titleCase(service.name), href: `/services/${service.slug}` })),
          ...nearbyCities.map((nearby) => ({ label: `Emergency plumbing in ${nearby.name}`, href: `/cities/${nearby.slug}` }))
        ]}
      />
    </main>
  );
}
