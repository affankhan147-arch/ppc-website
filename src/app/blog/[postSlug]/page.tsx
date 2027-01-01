import Link from "next/link";
import Image from "next/image";
import { permanentRedirect } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CallButton } from "@/components/CallButton";
import TopicHubLinks, { TopicHubStrip } from "@/components/TopicHubLinks";
import InBodyVisual from "@/components/InBodyVisual";
import V3OwnerDepth from "@/components/V3OwnerDepth";
import LongtailWinners from "@/components/LongtailWinners";
import CombinedKeywords from "@/components/CombinedKeywords";
import PostedMaterialReviews from "@/components/PostedMaterialReviews";
import { ContextualInterlinks, EarlyReferralDisclosure, FAQBlock, InfoListSection, InternalLinks, LocalGuidance, LowRankDepth, OfficialSources, PathTable, SplitParagraphs } from "@/components/PageSections";
import { blogPosts, getLiveBlogPosts, retiredBlogSlugs } from "@/data/blogPosts";
import { getTopicSources, sourcesHeading } from "@/data/externalSources";
import { lowRankFaqs } from "@/data/lowRankPremium";
import { blogEnhancements } from "@/data/pageEnhancements";
import { services } from "@/data/services";
import { getArticleImage } from "@/lib/articleImages";
import { buildMetadata, truncateForMeta } from "@/lib/seo";
import { AuthorBox, Byline, JsonLd, articleSchema, breadcrumbSchema, faqSchema, webPageSchema } from "@/lib/schema";

type Props = {
  params: Promise<{ postSlug: string }>;
};

export function generateStaticParams() {
  return getLiveBlogPosts().map((post) => ({ postSlug: post.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { postSlug } = await params;
  const post = blogPosts.find((item) => item.slug === postSlug);
  if (!post) return {};
  return buildMetadata({
    title: post.title,
    description: truncateForMeta(post.directAnswer),
    path: `/blog/${post.slug}`
  });
}

export default async function BlogPostPage({ params }: Props) {
  const { postSlug } = await params;
  const post = blogPosts.find((item) => item.slug === postSlug);
  // GSC 404 fix (2026-12-13): retired/unknown old blog slugs that Google still
  // crawls (Aug-Oct 2026 404 examples) permanently redirect to the live blog
  // index instead of returning 404. Known old posts with a closer live
  // equivalent keep their specific next.config redirects, which run first;
  // live posts are unaffected. A next.config /blog/:slug wildcard cannot be
  // used here because config redirects run before the filesystem and would
  // intercept every live blog post.
  if (!post) permanentRedirect("/blog");
  const postIndex = blogPosts.findIndex((item) => item.slug === post.slug);
  const heroImage = getArticleImage(post.slug, postIndex);
  const relatedService = services.find((service) => service.slug === post.relatedServiceSlug);
  const relatedPosts = blogPosts
    .filter((item) => item.slug !== post.slug && item.category === post.category && !retiredBlogSlugs.has(item.slug))
    .slice(0, 3);
  const path = `/blog/${post.slug}`;
  const enhancement = blogEnhancements[post.slug];
  // 22 Dec 2026 preview: bathtub FAQs replace the generic layer; sewer
  // camera keeps its existing specific FAQs plus the 4 new cluster FAQs.
  // 24 Dec topical staging: the scalding-shower post (freeze hub spoke) also
  // drops the generic emergency/universal tail and the "quick decision" FAQ
  // (it repeated the lead and Quick-answer box word for word), keeping only
  // topical FAQs. Every other post keeps the previous construction.
  const faqs =
    path === "/blog/bathtub-backing-up-when-toilet-flushes-what-causes-it"
      ? [...(lowRankFaqs[path] || [])]
      : path === "/blog/sewer-camera-inspection-cost-dallas-fort-worth-what-it-finds"
        ? [...(lowRankFaqs[path] || []), ...(enhancement?.extraFaqs || [])].slice(0, 6)
        : path === "/blog/shower-water-suddenly-scalding-or-freezing-what-it-means"
          ? [
              ...(lowRankFaqs[path] || []),
              {
                question: "What does anti-scald protection mean on a shower valve?",
                answer: "Pressure-balancing and thermostatic shower valves built to ASSE 1016 are designed to limit temperature swings when pressure changes elsewhere in the house. A valve that no longer does that has lost its anti-scald protection, whatever the water heater setting says; many codes and manufacturers treat about 120 degrees Fahrenheit at the fixture as the upper target, so confirm the exact requirement for your city and valve model with the matched provider."
              },
              {
                question: "Can the shower valve be repaired, or does it need replacing?",
                answer: "Ask whether your specific valve model is repairable with a cartridge replacement or requires a full valve replacement, and describe whether the swings are triggered by another fixture being used. If children or elderly household members use this shower, mention that so the urgency is properly understood. PlumbingHands is a referral service and does not replace valves itself."
              },
              {
                question: "When should I stop using the shower?",
                answer: "Avoid using the shower until the valve is checked if scalding swings have happened more than once, especially with children, elderly residents, or anyone with reduced mobility or sensation in the household."
              }
            ]
        : [
            ...(lowRankFaqs[path] || []),
            ...(enhancement?.extraFaqs || []),
            {
              question: "When should I call instead of waiting?",
              answer: "Call when water damage, wastewater, essential fixture loss, or repeated backup symptoms are present."
            }
            // Lagging-4: the "quick decision" FAQ repeated post.directAnswer
            // (already the lead) and the emergency/universal generic tails
            // diluted topical purity; both pruned, accordion capped at 6,
            // schema = visible. Template-wide for blog posts.
          ].slice(0, 6);

  return (
    <main className="page-shell">
      <JsonLd
        data={[
          webPageSchema(path, post.title, post.directAnswer),
          breadcrumbSchema([{ name: "Guides", path: "/blog" }, { name: post.title, path }]),
          faqSchema(faqs)
          // PH-S-F06 / PH-C-F8: the deprecated HowTo block is dropped. The
          // checklist stays visible on the page (InfoListSection below); only
          // the HowTo schema is removed.
        ]}
      />
      <JsonLd data={articleSchema(path, post.title, post.directAnswer, { image: heroImage })} />
      <Breadcrumbs items={[{ label: "Guides", href: "/blog" }, { label: post.title, href: path }]} />
      <article className="mt-6 max-w-4xl">
        <h1 className="display-title mt-3 text-4xl font-bold leading-tight text-ink">{post.title}</h1>
        <Byline path={path} />
        <SplitParagraphs className="lead mt-6 text-ink-2" text={post.directAnswer} />
        <EarlyReferralDisclosure />
        <TopicHubStrip path={path} />
        <InBodyVisual path={path} />
        {/* Batch #1 (2026-12-07, D-01): this post is the de-optimised loser for
            "emergency water heater repair" -- the service page is the winner.
            High contextual link to the winner, money keyword as anchor. */}
        {post.slug === "emergency-water-heater-repair-dallas-fort-worth" ? (
          <p className="mt-4 leading-7 text-ink-2">
            Looking for a plumber? For{" "}
            <Link className="font-bold text-accent underline" href="/services/water-heater-emergency">emergency water heater repair</Link>{" "}
            in Dallas-Fort Worth, request help from a local provider.
          </p>
        ) : null}
        <div className="mt-6">
          <CallButton location={`blog-${post.slug}-top`} />
        </div>
        <div className="photo-frame relative mt-6 h-64 w-full overflow-hidden sm:h-80">
          <Image
            src={heroImage}
            alt={`${post.title} — Dallas-Fort Worth plumbing referral guide`}
            fill
            sizes="(min-width: 1024px) 56rem, 100vw"
            className="object-cover"
            priority
            fetchPriority="high"
          />
        </div>
      </article>
      <div className="mt-8 answer-grid">
        <div>
          {/* SERP12 R2: the lead above already carries post.directAnswer word
              for word, so the former Quick-answer box repeated it verbatim
              (A4 topical-purity / V prose-wall blocker on bathtub, sewer and
              scalding). The answer now appears once, early; this section
              moves straight to the decision step. */}
          <section className="content-section">
            <h2 className="text-2xl font-bold text-ink">How to decide what happens next</h2>
            <p className="mt-3 leading-7 text-ink-2">
              Start by identifying whether the issue is isolated to one fixture or affects several drains. If the problem is spreading,
              includes dirty water, or risks property damage, treat it as urgent and request provider guidance.
            </p>
          </section>
          {enhancement ? (
            <>
              <InfoListSection
                title={enhancement.checklistTitle}
                intro={enhancement.checklistIntro}
                items={enhancement.checklistItems}
              />
              <InfoListSection
                title={enhancement.proofTitle}
                items={enhancement.proofItems}
              />
            </>
          ) : null}
        </div>
      </div>
      <LocalGuidance />
      {post.slug.includes("freez") || post.slug.includes("burst") ? (
        <section className="content-section">
          <h2 className="text-2xl font-bold text-ink">More freeze and burst pipe help for Dallas-Fort Worth</h2>
          <ul className="mt-4 space-y-2">
            <li><Link className="font-bold text-accent underline" href="/services/burst-pipe-emergency">Burst pipe emergency help</Link></li>
            <li><Link className="font-bold text-accent underline" href="/guides/dfw-burst-pipes">Burst pipes in DFW: causes, costs and first steps</Link></li>
            <li><Link className="font-bold text-accent underline" href="/guides/dfw-freeze-history">How often DFW freezes (NWS data)</Link></li>
            <li><Link className="font-bold text-accent underline" href="/tools/freeze-watch-widget">Live DFW freeze watch</Link></li>
          </ul>
        </section>
      ) : null}
      <V3OwnerDepth path={path} />
      <LongtailWinners path={path} />
      <CombinedKeywords path={path} />
      <LowRankDepth path={path} />
      <PathTable path={path} />
      <ContextualInterlinks path={path} />
      <TopicHubLinks path={path} />
      <OfficialSources
        title={sourcesHeading(post.title)}
        intro="These official and manufacturer sources back up the guidance above. Use them to check a plumber's Texas license, see what a typical home policy covers, or read more on the specific problem before you approve work."
        links={getTopicSources(`${post.title} ${post.category}`, post.relatedServiceSlug)}
      />
      {/* M-5 (Batch C-ML): author box -- org byline, no person invented. */}
      <AuthorBox path={path} />
      <FAQBlock faqs={faqs} />
      <PostedMaterialReviews articlePath={path} />
      <InternalLinks
        extra={[
          { label: "Emergency plumbing guide hub", href: "/blog" },
          ...(enhancement?.extraLinks || []),
          ...(relatedService ? [{ label: relatedService.name, href: `/services/${relatedService.slug}` }] : []),
          ...relatedPosts.map((item) => ({ label: item.title, href: `/blog/${item.slug}` }))
        ]}
      />
    </main>
  );
}
