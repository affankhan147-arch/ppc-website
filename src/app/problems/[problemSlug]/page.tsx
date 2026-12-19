import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CallButton } from "@/components/CallButton";
import { ContextualInterlinks, DirectAnswer, EmergencySteps, FAQBlock, InfoListSection, InternalLinks, LocalGuidance, LowRankDepth, OfficialSources } from "@/components/PageSections";
import { costGuides } from "@/data/costGuides";
import { getTopicSources, sourcesHeading } from "@/data/externalSources";
import { emergencyFaqs, universalFaqs } from "@/data/faqs";
import { lowRankFaqs } from "@/data/lowRankPremium";
import { problemEnhancements, additionalProblemEnhancements, problemFaqEnhancements } from "@/data/pageEnhancements";
import { problems } from "@/data/problems";
import { services } from "@/data/services";
import { getArticleImage } from "@/lib/articleImages";
import { buildMetadata, truncateForMeta } from "@/lib/seo";
import { Byline, JsonLd, articleSchema, breadcrumbSchema, faqSchema, webPageSchema } from "@/lib/schema";

type Props = {
  params: Promise<{ problemSlug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return problems.map((problem) => ({ problemSlug: problem.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { problemSlug } = await params;
  const problem = problems.find((item) => item.slug === problemSlug);
  if (!problem) return {};
  return buildMetadata({
    title: problem.title,
    description: truncateForMeta(problem.directAnswer),
    path: `/problems/${problem.slug}`
  });
}

export default async function ProblemPage({ params }: Props) {
  const { problemSlug } = await params;
  const problem = problems.find((item) => item.slug === problemSlug);
  if (!problem) notFound();

  const problemIndex = problems.findIndex((item) => item.slug === problem.slug);
  const heroImage = getArticleImage(problem.slug, problemIndex);
  const relatedService = services.find((service) => service.slug === problem.relatedServiceSlug);
  const relatedCostGuide = costGuides.find((guide) => guide.slug === problem.relatedCostGuideSlug);
  const path = `/problems/${problem.slug}`;
  const enhancement = problemEnhancements[problem.slug] || additionalProblemEnhancements[problem.slug];
  const faqs = [
    ...(lowRankFaqs[path] || []),
    ...(problemFaqEnhancements[problem.slug] || []),
    ...(enhancement?.extraFaqs || []),
    {
      question: "What is the quick decision?",
      answer: problem.directAnswer
    },
    ...emergencyFaqs,
    ...universalFaqs
  ].slice(0, 8);

  return (
    <main className="page-shell">
      <JsonLd
        data={[
          webPageSchema(path, problem.title, problem.directAnswer),
          articleSchema(path, problem.title, problem.directAnswer),
          breadcrumbSchema([{ name: "Problems", path: "/problems" }, { name: problem.title, path }]),
          faqSchema(faqs)
        ]}
      />
      <Breadcrumbs items={[{ label: "Problems", href: "/problems" }, { label: problem.title, href: path }]} />
      <article className="mt-6 max-w-4xl">
        <h1 className="display-title mt-3 text-4xl font-bold leading-tight text-ink">{problem.title}</h1>
        <Byline path={path} />
        <div className="photo-frame relative mt-6 h-64 w-full sm:h-80">
          <Image
            src={heroImage}
            alt={problem.title}
            fill
            sizes="(min-width: 1024px) 56rem, 100vw"
            className="object-cover"
            priority
          />
        </div>
        <p className="lead mt-6 text-ink-2">{problem.directAnswer}</p>
        {/* Batch #1 (2026-12-07, C-2): this page is the de-optimised loser for
            "burst pipe repair" -- the service page is the winner. High
            contextual link to the winner, money keyword as anchor. */}
        {problem.slug === "burst-pipe-first-steps" ? (
          <p className="mt-4 leading-7 text-ink-2">
            Need{" "}
            <Link className="font-bold text-accent underline" href="/services/burst-pipe-emergency">burst pipe repair</Link>{" "}
            in Dallas-Fort Worth? Shut off the main water valve first if safe, then request emergency burst pipe help.
          </p>
        ) : null}
        <div className="mt-6">
          <CallButton location={`problem-${problem.slug}-top`} />
        </div>
      </article>
      <div className="mt-8 answer-grid">
        <div>
          <DirectAnswer>{problem.directAnswer}</DirectAnswer>
          <InfoListSection
            title="What this usually means"
            intro={problem.whatItMeans}
            items={problem.warningSigns}
          />
          <EmergencySteps steps={problem.steps} />
          <InfoListSection
            title="What not to do"
            items={problem.whatNotToDo}
          />
          <InfoListSection
            title="When this becomes urgent"
            items={problem.urgentWhen}
          />
          {enhancement ? (
            <>
              <InfoListSection title={enhancement.decisionTitle} intro={enhancement.decisionIntro} items={enhancement.decisionItems} />
              <InfoListSection title={enhancement.providerTitle} items={enhancement.providerItems} />
              <InfoListSection title={enhancement.safetyTitle} items={enhancement.safetyItems} />
            </>
          ) : null}
        </div>
      </div>
      <LocalGuidance />
      <OfficialSources
        title={sourcesHeading(problem.title)}
        intro="These official sources go deeper on the problem above. They cover how to confirm a plumber's Texas license and what a typical Texas home policy covers when water damage is sudden rather than gradual."
        links={getTopicSources(`${problem.title} ${problem.whatItMeans}`, problem.relatedServiceSlug)}
      />
      <LowRankDepth path={path} />
      <ContextualInterlinks path={path} />
      <FAQBlock faqs={faqs} />
      <InternalLinks
        extra={[
          { label: "All homeowner problems", href: "/problems" },
          { label: "Free Emergency Warning-Sign Checklist Badges", href: "/tools/problem-checklists" },
          ...(enhancement?.extraLinks || []),
          ...(relatedService ? [{ label: relatedService.name, href: `/services/${relatedService.slug}` }] : []),
          ...(relatedCostGuide ? [{ label: relatedCostGuide.title, href: `/cost-guides/${relatedCostGuide.slug}` }] : [])
        ]}
      />
    </main>
  );
}