import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CallButton } from "@/components/CallButton";
import TopicHubLinks, { TopicHubStrip } from "@/components/TopicHubLinks";
import InBodyVisual from "@/components/InBodyVisual";
import LongtailWinners from "@/components/LongtailWinners";
import PostedMaterialReviews from "@/components/PostedMaterialReviews";
import { ContextualInterlinks, CostFactors, DirectAnswer, EmergencySteps, EnhancementSections, FAQBlock, LowRankDepth, InfoListSection, InternalLinks, LocalGuidance, OfficialSources, PathTable, SplitParagraphs , EarlyReferralDisclosure } from "@/components/PageSections";
import { cities, priorityCityServiceCombos } from "@/data/cities";
import { costGuides } from "@/data/costGuides";
import { getServiceSources } from "@/data/externalSources";
import { emergencyFaqs, universalFaqs } from "@/data/faqs";
import { serviceEnhancements, serviceFaqEnhancements } from "@/data/pageEnhancements";
import { problems } from "@/data/problems";
import { services } from "@/data/services";
import { siteConfig } from "@/data/site";
import { lowRankFaqs } from "@/data/lowRankPremium";
import { getLiveBlogPosts } from "@/data/blogPosts";
import { getArticleImage } from "@/lib/articleImages";
import { titleCase } from "@/lib/format";
import { buildMetadata, truncateForMeta } from "@/lib/seo";
import { JsonLd, breadcrumbSchema, faqSchema, serviceSchema, webPageSchema } from "@/lib/schema";

// Batch #1 (7 Dec 2026): every service page's visible content changed
// (H1 + opening aligned to its target query, snippets rewritten), so every
// entry's last significant content change is 2026-12-07. Same dates feed the
// sitemap <lastmod> for /services/*.
const SERVICE_LAST_REVIEWED: Record<string, string> = {
  "24-hour-emergency-plumber": "2026-12-07",
  "burst-pipe-emergency": "2026-12-07",
  "burst-pipe-what-to-do": "2026-12-07",
  "commercial-emergency-plumbing": "2026-12-07",
  "emergency-drain-cleaning": "2026-12-07",
  "emergency-plumbing-under-200": "2026-12-07",
  "gas-leak-detection": "2026-12-07",
  "hydro-jetting": "2026-12-07",
  "main-sewer-line-clog": "2026-12-07",
  "same-day-plumber-connection": "2026-12-07",
  "sewer-backup-help": "2026-12-07",
  "sewer-line-repair": "2026-12-07",
  "sink-and-shower-drain-backup": "2026-12-07",
  "slab-leak-repair": "2026-12-07",
  "tankless-water-heater-repair": "2026-12-07",
  "toilet-backup": "2026-12-07",
  "toilet-leak-repair": "2026-12-07",
  "toilet-overflow-emergency": "2026-12-07",
  "water-heater-emergency": "2026-12-07",
  "water-heater-not-heating": "2026-12-07",
  "water-leak-repair": "2026-12-07"
};

const REVIEW_MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

function formatReviewDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  return `${REVIEW_MONTHS[m - 1]} ${d}, ${y}`;
}

type Props = {
  params: Promise<{ serviceSlug: string }>;
};

export function generateStaticParams() {
  return services.map((service) => ({ serviceSlug: service.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { serviceSlug } = await params;
  const service = services.find((item) => item.slug === serviceSlug);
  if (!service) return {};
  const hasOwnUrgencySignal = service.slug === "24-hour-emergency-plumber" || service.slug === "same-day-plumber-connection";
  return buildMetadata({
    title:
      service.seoTitle ??
      (hasOwnUrgencySignal
        ? `${titleCase(service.name)} in Dallas-Fort Worth`
        : `24/7 ${titleCase(service.name)} in Dallas-Fort Worth`),
    description: truncateForMeta(
      service.seoDescription?.replaceAll("{phone}", siteConfig.phoneDisplay) ??
        (service.seoTitle
          ? service.shortAnswer
          : `Need ${service.name} in Dallas-Fort Worth? ${service.shortAnswer}`)
    ),
    path: `/services/${service.slug}`
  });
}

export default async function ServicePage({ params }: Props) {
  const { serviceSlug } = await params;
  const service = services.find((item) => item.slug === serviceSlug);
  if (!service) notFound();

  const displayName = titleCase(service.name);
  const pageHeading = service.seoH1 ?? `${displayName} in Dallas-Fort Worth`;
  const path = `/services/${service.slug}`;
  const lastReviewed = SERVICE_LAST_REVIEWED[service.slug];
  const enhancement = serviceEnhancements[service.slug];
  const svcFaqEnh = serviceFaqEnhancements[service.slug] || [];
  // faqSeed questions with a real answer in serviceFaqEnhancements must not
  // also render with the generic stock answer below.
  const answeredFaqQuestions = new Set(
    svcFaqEnh.map((faq) => faq.question.toLowerCase().trim().replace(/\s+/g, " "))
  );
  const faqsAssembled = [
    ...(lowRankFaqs[path] || []),
    ...(enhancement?.extraFaqs || []),
    ...svcFaqEnh,
    ...service.faqSeed
      .filter((question) => !answeredFaqQuestions.has(question.toLowerCase().trim().replace(/\s+/g, " ")))
      .map((question) => ({
        question,
        answer: `${service.shortAnswer} The safest next step is to stop water use where possible, describe the affected fixtures, and request a provider connection.`
      })),
    ...emergencyFaqs,
    ...universalFaqs
  ];
  // 24 Dec topical staging: the two hub-owner service pages carried
  // near-duplicate FAQs (24h: two arrival-time questions; sink/shower: two
  // faqSeed questions answered with the stock shortAnswer, duplicating the
  // specific cleaning FAQ) plus a trailing "---" artifact in one answer.
  // Prune to 6 distinct topical FAQs on those two pages only; every other
  // service page keeps the previous 8-FAQ construction unchanged.
  const hubOwnerDuplicateFaqs = new Set([
    "how fast can an emergency plumber get to my home in dfw?",
    "how to clean shower drain buildup safely?",
    "how to unclog shower drain traps without chemicals?"
  ]);
  const faqs =
    path === "/services/24-hour-emergency-plumber" || path === "/services/sink-and-shower-drain-backup"
      ? faqsAssembled
          .filter((faq) => !hubOwnerDuplicateFaqs.has(faq.question.toLowerCase().trim()))
          .slice(0, 6)
          .map((faq) => ({ ...faq, answer: faq.answer.replace(/\s*---\s*$/, "") }))
      : faqsAssembled.slice(0, 8);
  const relatedProblems = problems.filter((problem) => problem.relatedServiceSlug === service.slug).slice(0, 3);
  const relatedCostGuide = costGuides.find((guide) => guide.relatedServiceSlug === service.slug);
  const relatedBlogPosts = getLiveBlogPosts().filter((post) => post.relatedServiceSlug === service.slug).slice(0, 3);
  // Task208: the metro-wide 24-hour page was being picked over the Dallas hub for "emergency
  // plumber dallas". Exact-anchor links tell Google which page owns each city's emergency intent.
  const cityHubLinks =
    service.slug === "24-hour-emergency-plumber"
      ? ["dallas", "fort-worth", "plano", "arlington", "austin"]
          .map((slug) => cities.find((item) => item.slug === slug))
          .filter((city): city is (typeof cities)[number] => Boolean(city))
          .map((city) => ({ label: `Emergency plumber in ${city.name}, TX`, href: `/cities/${city.slug}` }))
      : [];
  // D-13 (Week 1): every city combo for this service is listed in the
  // "by city" section below, so each combo gains an inbound link from its
  // service page (previously only the first 4 were linked at all, and only
  // 2 of those survived the related-links cap).
  const priorityCityLinks = priorityCityServiceCombos
    .filter((combo) => combo.serviceSlug === service.slug)
    .map((combo) => {
      const city = cities.find((item) => item.slug === combo.citySlug);
      return city ? { label: `${displayName} in ${city.name}`, href: `/cities/${city.slug}/${service.slug}` } : null;
    })
    .filter((link): link is { label: string; href: string } => Boolean(link));

  return (
    <main className="page-shell">
      <JsonLd
        data={[
          { ...webPageSchema(path, `${displayName} in Dallas-Fort Worth`, service.shortAnswer), ...(lastReviewed ? { dateModified: lastReviewed } : {}) },
          serviceSchema(displayName, path, service.shortAnswer),
          breadcrumbSchema([
            { name: "Services", path: "/services" },
            { name: displayName, path }
          ]),
          faqSchema(faqs, path)
        ]}
      />
      <Breadcrumbs items={[{ label: "Services", href: "/services" }, { label: displayName, href: path }]} />
      <div className="mt-6">
        <article>
          <h1 className="display-title font-bold text-ink">{pageHeading}</h1>
          <EarlyReferralDisclosure />
          <TopicHubStrip path={path} />
          <InBodyVisual path={path} />
          <SplitParagraphs className="lead mt-4 max-w-prose text-ink-2" text={service.seoIntro?.replaceAll("{phone}", siteConfig.phoneDisplay) ?? "Clear guidance for urgent homeowner questions and service requests across Dallas-Fort Worth. Availability, credentials, pricing, and arrival details should be confirmed directly with the provider."} />
          {lastReviewed ? (
            <p className="mt-3 text-sm text-muted">Last reviewed {formatReviewDate(lastReviewed)}</p>
          ) : null}
          <div className="mt-6">
            <CallButton location={`service-${service.slug}-top`} pagePath={path} pageType="service" service={displayName} />
          </div>
        </article>
        <div className="photo-frame relative mt-6 h-64 w-full overflow-hidden sm:h-80">
          <Image
            src={getArticleImage(service.slug, services.findIndex((item) => item.slug === service.slug))}
            alt={`${displayName} referral in Dallas-Fort Worth — confirm the independent provider licence, scope and written price`}
            fill
            sizes="(min-width: 1024px) 56rem, 100vw"
            className="object-cover"
            priority
          />
        </div>
      </div>

      <DirectAnswer>{service.shortAnswer}</DirectAnswer>
      <EmergencySteps steps={service.steps} />
      <InfoListSection
        title="What information to prepare"
        intro="The matched provider can usually triage faster when the request includes clear, practical details."
        items={service.callPrep}
      />
      <EnhancementSections enhancement={enhancement} />

      <section className="content-section">
        <h2 className="text-2xl font-bold text-ink">Signs this service should not wait</h2>
        <ul className="mt-4 grid gap-3 md:grid-cols-2">
          {service.symptoms.map((symptom) => (
            <li key={symptom} className="rounded-card border border-rule bg-paper p-3 font-semibold text-ink-2">{symptom}</li>
          ))}
        </ul>
      </section>

      <InfoListSection
        title={`Why ${displayName} issues happen`}
        intro="The exact cause requires diagnosis, but these are common patterns Dallas-Fort Worth homeowners and managers report."
        items={service.commonCauses}
      />
      <InfoListSection
        title="What not to do during the emergency"
        items={service.mistakesToAvoid}
      />
      <section className="content-section">
        <h2 className="text-2xl font-bold text-ink">{service.slug === "tankless-water-heater-repair" ? "Tankless water heater repair cost in DFW" : "Cost factors to confirm before work starts"}</h2>
        <SplitParagraphs text={service.costDiscussion} />
      </section>
      <CostFactors factors={service.costFactors} />
      <LocalGuidance />
      {service.slug === "burst-pipe-emergency" ? (
        <section className="content-section">
          <h2 className="text-2xl font-bold text-ink">Burst pipe help by city in Dallas-Fort Worth</h2>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
             {[["dallas", "Dallas"], ["fort-worth", "Fort Worth"], ["arlington", "Arlington"], ["plano", "Plano"], ["irving", "Irving"], ["garland", "Garland"], ["frisco", "Frisco"], ["mckinney", "McKinney"]].map(([slug, name]) => (
               <li key={slug}><Link className="font-bold text-accent underline" href={`/cities/${slug}/burst-pipe-emergency`}>Burst pipe help in {name}</Link></li>
             ))}
          </ul>
        </section>
      ) : null}
      <OfficialSources
        title={`Official resources for ${pageHeading}`}
        intro={`Before you approve ${displayName.toLowerCase()} work anywhere in Dallas-Fort Worth, these official sources help you confirm the plumber holds a current Texas license and understand what a typical home policy covers. Keep the license number and any written estimate with your records.`}
        links={getServiceSources(service.slug)}
      />
      {priorityCityLinks.length ? (
        <section className="content-section">
          <h2 className="text-2xl font-bold text-ink">{displayName} by city</h2>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {priorityCityLinks.map((link) => (
              <li key={link.href}>
                <Link className="font-bold text-accent underline" href={link.href}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
      <LowRankDepth path={path} />
      <PathTable path={path} />
      <ContextualInterlinks path={path} />
      <LongtailWinners path={path} />
      <TopicHubLinks path={path} />
      <FAQBlock faqs={faqs} />
      <PostedMaterialReviews articlePath={path} />
      <InternalLinks
        extra={[
          ...cityHubLinks,
          ...(enhancement?.extraLinks || []),
          // Sprint 2: the related cost guide renders ahead of blog posts -- with
          // the 8-link cap it was previously cut on services whose enhancement
          // links + blog posts already filled all 8 slots (burst-pipe cost guide).
          ...(relatedCostGuide ? [{ label: relatedCostGuide.title, href: `/cost-guides/${relatedCostGuide.slug}` }] : []),
          ...relatedBlogPosts.map((post) => ({ label: post.title, href: `/blog/${post.slug}` })),
          ...relatedProblems.slice(0, 2).map((problem) => ({ label: problem.title, href: `/problems/${problem.slug}` })),
          ...priorityCityLinks.slice(0, 2)
        ]}
      />
    </main>
  );
}
