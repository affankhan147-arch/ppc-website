import Image from "next/image";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CallButton } from "@/components/CallButton";
import TopicHubLinks, { TopicHubStrip } from "@/components/TopicHubLinks";
import InBodyVisual from "@/components/InBodyVisual";
import LongtailWinners from "@/components/LongtailWinners";
import PostedMaterialReviews from "@/components/PostedMaterialReviews";
import { ContextualInterlinks, FAQBlock, InternalLinks, OfficialSources, SplitParagraphs } from "@/components/PageSections";
import { sources } from "@/data/externalSources";
import { services } from "@/data/services";
import { getArticleImage } from "@/lib/articleImages";
import { titleCase } from "@/lib/format";
import { buildMetadata, truncateForMeta } from "@/lib/seo";
import { JsonLd, breadcrumbSchema, faqSchema, serviceSchema, webPageSchema } from "@/lib/schema";

export const metadata = buildMetadata({
  // Ahrefs 14 Dec 2026: plumbing services 81K/KD5, plumbing company 67K/KD1,
  // plumbing companies 15K/KD8, plumbing contractor 10K/KD1, residential
  // plumbing services 5.1K/KD0 -- this hub owns the cluster.
  // KD0-20 add 14 Dec 2026: local plumber 11K/KD15, residential
  // plumbing 8.2K/KD12 -- hub owns both (not near-me/navigational).
  title: "Plumbing Services in Dallas-Fort Worth: 24/7 Help",
  // Batch #1 (7 Dec 2026): snippet rewritten against the actual GSC queries
  // ("emergency plumbing services" 851 @ 10.8, "emergency plumbing" 3,064 @
  // 11.3) -- phone first, then the service list. Page was 28-day @ 7.3, 0 clicks.
  description: truncateForMeta(
    "Plumbing services in Dallas-Fort Worth: Plumbing Hands connects you with a local plumber for residential plumbing services. Call 1-844-397-8298."
  ),
  path: "/services"
});

const categoryLabels: Record<string, string> = {
  "emergency-plumbing": "Emergency Plumbing",
  "drain-cleaning": "Drain Cleaning",
  "sewer-help": "Sewer Line Help"
};

const hubBullets = [
  "24/7 emergency request routing",
  "Same-day provider connections",
  "Drain, sewer, pipe, and water-heater coverage",
  "Availability confirmed directly with the provider"
];

const hubFaqs = [
  {
    question: "Are emergency plumbing services really available 24/7?",
    answer: "Yes. Requests submitted through this page are routed for 24/7 emergency plumbing needs, including nights, weekends, and holidays. Actual arrival time depends on provider availability in your specific area."
  },
  {
    question: "How fast can a 24-hour plumber respond in DFW?",
    answer: "Same-day and emergency response is the goal for urgent requests, but exact timing depends on the provider's current schedule, your location within Dallas-Fort Worth, and the severity of the issue. Confirm an arrival window directly with the matched provider."
  },
  {
    question: "What is the difference between the service categories below?",
    answer: "Emergency plumbing covers urgent pipe, fixture, and water-heater issues. Drain cleaning covers slow or blocked individual drains. Sewer line help covers main-line backups that can affect an entire property. If you are unsure which applies, describe the symptoms when you call and the provider can help route it correctly."
  },
  {
    question: "How do I choose between plumbing companies in Dallas-Fort Worth?",
    answer: "Plumbing Hands is a free referral service -- we do not do plumbing work, we connect you with a local plumbing company. Whichever plumbing contractor you are matched with, check the Texas license, ask what the visit includes, and get the price in writing before work starts. Comparing plumbing companies on those three points beats comparing headline prices."
  },
  {
    question: "What residential plumbing services can I request through Plumbing Hands?",
    answer: "Residential plumbing services requested through this page cover emergency leaks and burst pipes, drain and sewer backups, toilet and water-heater problems, slab leak and hidden-leak detection, and same day help for urgent fixture failures across Dallas-Fort Worth."
  },
  {
    question: "How do I find a local plumber in Dallas-Fort Worth?",
    answer: "Call Plumbing Hands and describe the problem and your city. As a free referral service we connect you with a local plumber for residential plumbing across Dallas-Fort Worth; confirm the Texas license, scope and price in writing with the matched provider before work starts."
  },
  {
    question: "Do you serve my specific DFW city?",
    answer: "Coverage spans Dallas-Fort Worth and surrounding communities. Visit the city service-area pages to confirm coverage and see priority local pages for your area."
  }
];

export default function ServicesHubPage() {
  const path = "/services";
  // Lagging-4: the two 24/7 arrival FAQs belong to the 24-hour owner page
  // (cannibalisation), and the generic emergency tail is pruned; this hub
  // keeps 5 category-choice FAQs in one accordion, schema = visible.
  const faqs = hubFaqs.filter(
    (faq) =>
      faq.question !== "Are emergency plumbing services really available 24/7?" &&
      faq.question !== "How fast can a 24-hour plumber respond in DFW?"
  );
  const categorySlugs = Array.from(new Set(services.map((service) => service.categorySlug)));

  return (
    <main className="page-shell">
      <JsonLd
        data={[
          webPageSchema(
            path,
            "Plumbing Services in Dallas-Fort Worth: 24/7 Help",
            "Hub page listing every plumbing service available across Dallas-Fort Worth: emergency plumbing, drain cleaning, and sewer line help."
          ),
          // Premium schema lane (2026-12-16): referral Service node for the
          // hub (no provider, no LocalBusiness/Review/AggregateRating).
          serviceSchema(
            "Emergency Plumbing Provider Referral in Dallas-Fort Worth",
            path,
            "Free referral service connecting Dallas-Fort Worth homeowners with a local plumbing provider for emergency plumbing, drain cleaning, and sewer line help. Plumbing Hands does not do plumbing work.",
            "Dallas-Fort Worth",
            "Plumbing provider referral"
          ),
          breadcrumbSchema([{ name: "Services", path }]),
          faqSchema(faqs, path)
        ]}
      />
      <Breadcrumbs items={[{ label: "Services", href: path }]} />

      <section className="content-section">
        <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
          <div className="min-w-0">
            <h1 className="display-title font-bold text-ink">
              Plumbing Services in Dallas-Fort Worth
            </h1>
            <p className="mt-4 text-lg font-semibold leading-8 text-ink-2">
              Plumbing Hands is a free referral service for Dallas-Fort Worth -- we do
              not do plumbing work. We connect you with a local plumber from a
              local plumbing company for residential plumbing -- residential
              plumbing services from a burst pipe in a Plano attic to a
              sewer backup in Fort Worth, day or night.
            </p>
            <section aria-label="Direct answer" className="mt-4 rounded-card border border-rule bg-paper-3 p-4 leading-7 text-ink-2"><p><strong className="text-ink">Direct answer:</strong> PlumbingHands is a free referral service for Dallas-Fort Worth plumbing help, not a plumbing company. Use this page to choose the service category, then call 1-844-397-8298 to be connected with an independent local provider and confirm licence, written price and arrival directly.</p></section>
            <TopicHubStrip path={path} />
            <InBodyVisual path={path} />
            <ul className="mt-5 grid gap-3 text-lg font-bold text-ink sm:grid-cols-2">
              {hubBullets.map((item) => (
                <li key={item} className="flex gap-2 rounded-card border border-rule bg-paper p-3">
                  <CheckCircle2 className="mt-1 h-5 w-5 flex-none text-accent" aria-hidden="true" />
                  <span className="min-w-0">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="min-w-0 rounded-card border border-rule bg-paper p-5">
            <p className="text-lg font-bold text-ink">Request path</p>
            <ul className="mt-3 grid gap-2 text-base font-semibold text-ink-2">
              <li>Choose the service that matches your issue</li>
              <li>Describe the symptoms and your city</li>
              <li>Confirm pricing, credentials, and scope directly</li>
            </ul>
            <div className="mt-5">
              <CallButton location="services-hub" pagePath={path} pageType="service" service="Emergency plumbing" />
            </div>
          </div>
        </div>
      </section>

      <div className="photo-frame relative mt-2 h-64 w-full overflow-hidden sm:h-80">
        <Image
          src={getArticleImage(undefined, 148)}
          alt="Comparing Dallas-Fort Worth plumbing service categories before requesting a free referral"
          fill
          sizes="(min-width: 1024px) 56rem, 100vw"
          className="object-cover"
          priority
        />
      </div>

      {categorySlugs.map((categorySlug) => {
        const categoryServices = services.filter((service) => service.categorySlug === categorySlug);
        return (
          <section className="content-section" key={categorySlug}>
            <h2 className="text-2xl font-bold text-ink">
              {`${categoryLabels[categorySlug] || titleCase(categorySlug.replace(/-/g, " "))} services`}
            </h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {categoryServices.map((service) => (
                <article key={service.slug} className="premium-card min-w-0 p-5">
                  <h3 className="font-bold text-ink">
                    <Link href={`/services/${service.slug}`}>{titleCase(service.name)}</Link>
                  </h3>
                  <SplitParagraphs className="mt-2 text-sm font-semibold leading-6 text-ink-2" text={service.shortAnswer} />
                  {/* Owner-dilution cap: the card title above is the one link
                      to this service; no second same-href link per card. */}
                  <span className="mt-4 inline-flex items-center gap-2 text-base font-bold text-accent">
                    View details
                  </span>
                </article>
              ))}
            </div>
          </section>
        );
      })}

      <section className="content-section">
        <h2 className="text-2xl font-bold text-ink">Which service do you need?</h2>
        <div className="mt-4 overflow-x-auto rounded-card border border-rule bg-paper">
          <table className="w-full min-w-[36rem] text-left text-sm text-ink-2">
            <thead><tr className="border-b border-rule text-ink"><th className="p-3">Situation</th><th className="p-3">Start with</th><th className="p-3">First step</th></tr></thead>
            <tbody>
              <tr className="border-b border-rule"><td className="p-3">Water spreading, burst pipe, sewage rising</td><td className="p-3"><Link className="font-bold text-accent underline" href="/services/24-hour-emergency-plumber">24-hour emergency plumber in DFW</Link></td><td className="p-3">Shut off the closest valve, then call 1-844-397-8298</td></tr>
              <tr className="border-b border-rule"><td className="p-3">One slow or blocked drain</td><td className="p-3"><Link className="font-bold text-accent underline" href="/services/emergency-drain-cleaning">Emergency drain cleaning in DFW</Link></td><td className="p-3">Stop using that fixture; note what else drains slowly</td></tr>
              <tr><td className="p-3">Several fixtures backing up together</td><td className="p-3"><Link className="font-bold text-accent underline" href="/services/main-sewer-line-clog">Main sewer line clog help</Link></td><td className="p-3">Stop flushing and running water house-wide</td></tr>
            </tbody>
          </table>
        </div>
        <p className="mt-3 leading-7 text-ink-2">PlumbingHands is a free referral service, not a plumbing company. Confirm the provider&apos;s Texas licence, scope, price in writing, and arrival directly with the matched provider.</p>
      </section>

      <ContextualInterlinks path={path} />
      <LongtailWinners path={path} />
      <TopicHubLinks path={path} />
      <OfficialSources
        title="Official resources for choosing an emergency plumbing service"
        intro="Whichever service you need, check the plumber's Texas license first and know what a typical home policy covers after sudden water damage."
        links={[sources.tsbpeLookup, sources.tdiWaterDamage, sources.epaLeaks]}
      />

      <FAQBlock faqs={faqs} />
      <PostedMaterialReviews articlePath={path} />
      <InternalLinks
        extra={[
          { label: "same day plumber", href: "/services/same-day-plumber-connection" },
          { label: "commercial plumbing services", href: "/services/commercial-emergency-plumbing" },
          { label: "gutter services", href: "/services/gutter-services" },
          { label: "gutter installation", href: "/services/gutter-installation" },
          { label: "gutter guards", href: "/services/gutter-guards" },
          { label: "gutter repair", href: "/services/gutter-repair" },
          { label: "gutter cleaning service", href: "/services/gutter-cleaning-service" },
          { label: "hydrojet plumbing", href: "/services/hydro-jetting" },
          { label: "plumbing leak detection", href: "/services/water-leak-repair" },
          { label: "24 hour plumber dallas", href: "/cities/dallas/24-hour-emergency-plumber" },
          { label: "All Texas service areas", href: "/cities" },
          { label: "DFW Emergency Plumbing Cost Guide", href: "/guides/dfw-emergency-plumbing-costs" },
          { label: "Water Heater Lifespan & Maintenance in DFW", href: "/guides/dfw-water-heater-lifespan" },
          { label: "Burst Pipes in DFW: Causes, Costs, First Steps", href: "/guides/dfw-burst-pipes" },
          { label: "Slab Leaks in DFW", href: "/guides/dfw-slab-leaks" },
          { label: "Sewer Line Maintenance & Root Intrusion", href: "/guides/dfw-sewer-root-intrusion" },
          { label: "Gas Line Safety & Capacity in DFW", href: "/guides/dfw-gas-line-safety" },
          { label: "Emergency plumbing guides", href: "/blog" }
        ]}
      />
    </main>
  );
}
