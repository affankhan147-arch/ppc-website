import Link from "next/link";
import { ToolServiceCta } from "@/components/ToolServiceCta";
import Image from "next/image";
import { buildMetadata, truncateForMeta } from "@/lib/seo";
import { JsonLd, breadcrumbSchema, faqSchema, webApplicationSchema, webPageSchema } from "@/lib/schema";
import { ContextualInterlinks, InternalLinks, LowRankDepth, OfficialSources } from "@/components/PageSections";
import { sources, sourcesHeading } from "@/data/externalSources";
import SewerRepairCostCalculator from "@/components/SewerRepairCostCalculator";
import { getArticleImage } from "@/lib/articleImages";
import { siteConfig } from "@/data/site";
import { CallButton } from "@/components/CallButton";
import InBodyVisual from "@/components/InBodyVisual";

const PATH = "/tools/sewer-line-repair-cost-calculator";
// Batch #1 (2026-12-07, B10/F2): "sewer line repair quote" 429 impressions at
// position 4.4 with 0 clicks for three months. The searcher wants a quote;
// the old title said "Cost Calculator". Title, H1 and description rewritten
// for the quote phrasing. The seoOverrides title was rewritten the same way.
const TITLE = "Sewer Line Repair Cost Calculator: Free Quote";
// Batch #4 (2026-12-07, A-PH-1): meta description now leads with the exact
// query phrase "sewer line repair quote" + free calculator + DFW. The title
// (S18/S19, keyword batch) and FAQs are untouched here.
const DESCRIPTION =
  "Sewer line repair quote in Dallas-Fort Worth: enter your line length for a free 2026 cost range — trenchless lining, pipe bursting or traditional dig.";

export const metadata = buildMetadata({
  title: TITLE,
  description: truncateForMeta(DESCRIPTION),
  path: PATH
});

const faqs = [
  {
    question: "What does trenchless sewer line repair cost compared with digging up the yard?",
    answer:
      "Not always, but usually for longer runs. Trenchless pipe lining runs about $135-$150 per linear foot and pipe bursting about $150-$190, while traditional excavation runs $50-$250 per linear foot depending on depth, access, and yard restoration. Trenchless avoids the yard-restoration and landscaping cost that traditional excavation adds, which is often where the real savings show up."
  },
  {
    question: "Can every sewer line be repaired trenchlessly?",
    answer:
      "No. Trenchless lining or bursting needs a pipe that hasn't fully collapsed and doesn't have significant bellies (sags where the pipe has settled). A sewer camera inspection is what actually confirms whether your line qualifies - if it's already collapsed, traditional excavation is usually the only option for that section."
  },
  {
    question: "Why does DFW's clay soil matter for sewer repairs?",
    answer:
      "DFW's expansive clay soil shifts with moisture swings, which is part of why older cast-iron and clay sewer laterals in the area develop cracks that let tree roots in. Our sewer root intrusion guide covers the local root-intrusion pattern and what triggers it in more detail."
  },
  {
    question: "Are these my exact repair costs?",
    answer:
      "No. These are planning estimates built from Angi's 2026 published national cost data. Your actual quote depends on pipe depth, soil conditions, access, permit requirements in your specific city, and what a camera inspection finds - a licensed plumber's inspection is always the final word."
  },
  {
    question: "Does homeowners insurance cover sewer line repair?",
    answer:
      "It varies by policy and cause, and you should check your own policy before assuming anything. Texas homeowners insurance generally covers water damage from a sudden, accidental plumbing failure like a burst pipe, but typically excludes gradual leaks, wear-and-tear, and standard sewer backups — and even then, the policy usually covers the resulting water damage, not the cost to repair the pipe itself. Our post on whether homeowners insurance covers a plumbing leak in Texas explains the distinction in detail."
  },
  {
    question: "Pipe bursting vs pipe lining — what's the difference?",
    answer:
      "Both are trenchless methods, meaning neither requires digging up the whole yard. Pipe lining installs a new liner inside the existing pipe, while pipe bursting pulls a new pipe through while breaking the old one apart. Lining runs about $135-$150 per linear foot and bursting about $150-$190 in the 2026 data this calculator uses. Neither works if the pipe has fully collapsed or has significant bellies — a sewer camera inspection confirms which method your line qualifies for."
  },
  {
    question: "How do I know if I need sewer line repair in DFW?",
    answer:
      "The clearest signs are several fixtures reacting together — a toilet flush that makes water rise in a tub or floor drain, sewage odor with slow drains, an outdoor cleanout that overflows, or a backup that returns weeks after clearing. In DFW, the usual underlying causes are tree roots finding cracks in older cast-iron or clay laterals and expansive clay soil shifting a line after heavy rain. A sewer camera inspection is what confirms whether the line needs repair and which method it qualifies for, rather than another clearing."
  },
  {
    question: "Can I get sewer line repair near me in Dallas-Fort Worth?",
    answer:
      "Yes — sewer line repair is available across Dallas-Fort Worth, including Dallas, Fort Worth, Plano, Arlington, Irving, Garland, Frisco, and McKinney. When you request help, share your city, whether several fixtures back up together, whether the outdoor cleanout is overflowing, and whether the problem followed heavy rain, so the provider can tell whether the issue is a fixture branch or the main sewer line — and whether a camera inspection should come before any repair is proposed."
  },
  {
    question: "Is trenchless sewer line repair near me available in DFW?",
    answer:
      "Yes, where the pipe qualifies. Trenchless lining or pipe bursting is available across Dallas-Fort Worth, but it needs a pipe that has not fully collapsed and does not have significant bellies where it has settled — a sewer camera inspection confirms that. Where it qualifies, lining runs about $135-$150 per linear foot and bursting about $150-$190 in the 2026 data this calculator uses, and neither requires digging up the whole yard."
  },
  {
    question: "How much does sewer line replacement cost in DFW?",
    answer:
      "It depends on the length of the line and the method. The calculator on this page builds its range from the same 2026 figures used elsewhere here: trenchless lining about $135-$150 per linear foot, pipe bursting about $150-$190, and traditional excavation about $50-$250 per linear foot depending on depth, access, and yard restoration. Enter your line length and pick a method above to see the modeled range for your home — a camera inspection and a licensed plumber's quote are still the final word."
  },
  {
    question: "How much does sewer backup repair cost?",
    answer:
      "It depends on what the backup turns out to need: clearing alone, a camera inspection, a repair to the line itself, and cleanup are separate scopes that can each change the total, and depth, access, and permit requirements in your city matter too. That is why the first step is usually diagnosis — a camera inspection that shows whether the cause is roots, a cracked or sagging section, or just a blockage — before anyone proposes a repair. Use the calculator above for the repair-method part of the range, and ask the matched provider what the visit covers before approving work."
  },
  {
    question: "What does it cost to fix a sewer backup in DFW?",
    answer:
      "A backup that only needs clearing costs less than one that needs a line repair, and the difference is decided by what a camera inspection finds — roots, a cracked or bellied section, or a simple blockage. In DFW's older neighborhoods, cast-iron and clay laterals with root intrusion are the common repair case; in newer homes the cause is more often a fixture-level clog or debris. The calculator above models the repair-method range from 2026 per-foot figures; your actual quote depends on pipe depth, access, and what the inspection finds, so confirm the scope and the price before approving work."
  }
];

export default function SewerRepairCostCalculatorPage() {
  const embed = `<a href="${siteConfig.baseUrl}${PATH}" target="_blank" rel="noopener">Sewer Line Repair Cost Calculator</a> by Plumbing Hands`;

  return (
    <>
      <JsonLd
        data={[
          webPageSchema(PATH, TITLE, DESCRIPTION),
          webApplicationSchema(PATH, TITLE, DESCRIPTION),
          faqSchema(faqs, PATH),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Tools", path: "/tools" },
            { name: "Sewer Repair Cost Calculator", path: PATH }
          ])
        ]}
      />

      <main className="page-shell">
        <div className="max-w-4xl mx-auto">
          <h1 className="display-title font-bold">{TITLE}</h1>
          <p className="lead mt-4 mb-6">
            A quoted sewer repair can range from a few thousand dollars to well over ten thousand,
            mostly depending on length and method. Enter your line&apos;s length and pick a repair
            method to see a real cost range, built from Angi&apos;s published 2026 national data --
            then compare quotes line by line before approving work.
          </p>

          <div className="mb-6">
            <CallButton location="tool-sewer-line-repair-cost-calculator-top" />
          </div>

          <div className="photo-frame relative mt-2 mb-8 h-56 w-full sm:h-72">
            <Image
              src={getArticleImage(undefined, 156)}
              alt={`${TITLE} - Sewer camera inspection equipment used to diagnose a DFW sewer line before repair`}
              fill
              sizes="(min-width: 1024px) 56rem, 100vw"
              className="object-cover"
              priority
            />
          </div>

          <InBodyVisual path={PATH} />
          <SewerRepairCostCalculator />
          <ToolServiceCta
            links={[
              { label: "Sewer line repair", href: "/services/sewer-line-repair" },
              { label: "Main sewer line clog", href: "/services/main-sewer-line-clog" }
            ]}
          />

          <section className="content-section">
            <h2 className="text-2xl font-bold text-ink mb-3">Why DFW homeowners hit this decision often</h2>
            <p className="text-ink-2 mb-4">
              Dallas-Fort Worth&apos;s combination of expansive clay soil and decades-old neighborhoods with
              mature trees means cast-iron and clay sewer laterals crack, and tree roots find their way in
              through those cracks. Once a camera inspection confirms root intrusion or pipe damage, the
              repair-method decision comes down to how bad the damage is and how much yard disruption is
              acceptable. Our{" "}
              <Link href="/guides/dfw-sewer-root-intrusion" className="text-accent underline">
                sewer root intrusion guide
              </Link>{" "}
              covers why this happens locally and how it&apos;s diagnosed.
            </p>
            <p className="text-ink-2">
              Older homes carry more of this risk simply because their original pipe materials have had
              more years to develop the small cracks roots exploit. See how your city&apos;s housing stock
              compares in our{" "}
              <Link href="/guides/dfw-housing-age-by-city" className="text-accent underline">
                DFW housing age by city guide
              </Link>
              .
            </p>
          </section>


          <section className="content-section">
            <h2 className="text-2xl font-bold text-ink mb-3">Sewer line repair in Dallas-Fort Worth</h2>
            <p className="text-ink-2 mb-4">
              Sewer line repair in DFW usually starts with the same local story: older neighborhoods with
              cast-iron or clay laterals, mature trees whose roots find the cracks, and expansive clay soil
              that shifts a line after heavy rain. A sewer camera inspection is what turns that story into a
              repair plan — it shows whether the line needs lining, bursting, or traditional excavation, and
              whether the pipe even qualifies for a trenchless method. Our{" "}
              <Link href="/guides/dfw-sewer-root-intrusion" className="text-accent underline">
                sewer root intrusion guide
              </Link>{" "}
              covers the local root-intrusion pattern and how it is diagnosed.
            </p>
            <p className="text-ink-2">
              If the line qualifies for a no-dig repair, our{" "}
              <Link href="/cost-guides/sewer-line-repair-trenchless-cost" className="text-accent underline">
                trenchless sewer line repair cost guide
              </Link>{" "}
              breaks down lining and bursting prices per foot, and when trenchless is not an option.
            </p>
          </section>

          <section className="content-section">
            <h2 className="text-2xl font-bold text-ink mb-3">Sources</h2>
            <ul className="list-disc pl-5 text-ink-2 space-y-1">
              <li>
                <a href="https://www.angi.com/articles/how-much-does-sewer-line-replacement-or-repair-cost.htm" className="underline" target="_blank" rel="noopener noreferrer">
                  Angi: How Much Does Sewer Line Replacement Cost?
                </a>{" "}
                (2026 data - traditional excavation and total cost figures)
              </li>
              <li>
                <a href="https://www.angi.com/articles/trenchless-sewer-line-replacement-cost.htm" className="underline" target="_blank" rel="noopener noreferrer">
                  Angi: How Much Does Trenchless Sewer Line Piping Cost?
                </a>{" "}
                (2026 data - CIPP lining and pipe bursting figures)
              </li>
            </ul>
            <p className="mt-3 text-sm text-muted">Last reviewed: December 3, 2026</p>
          </section>

          <section className="content-section">
            <h2 className="text-2xl font-bold text-ink mb-3">Questions</h2>
            <div className="space-y-4">
              {faqs.map((f) => (
                <div key={f.question}>
                  <h3 className="text-ink font-semibold">{f.question}</h3>
                  <p className="text-ink-2">{f.answer}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="content-section">
            <h2 className="text-2xl font-bold text-ink mb-3">Share this calculator</h2>
            <p className="text-ink-2 mb-3">
              Free for property managers, real estate agents, home inspectors, and local bloggers. Copy this link:
            </p>
            <pre className="bg-paper text-ink-2 text-xs p-3 overflow-x-auto"><code>{embed}</code></pre>
          </section>

          <LowRankDepth path="/tools/sewer-line-repair-cost-calculator" />
          <ContextualInterlinks path="/tools/sewer-line-repair-cost-calculator" />
          <OfficialSources
            title={sourcesHeading(TITLE, "Official resources for")}
            intro="Calculators give estimates. These official sources help with the decisions around them: confirming that the plumber who quotes the job holds a current Texas license, and checking what a typical home policy covers before you approve work."
            links={[sources.tsbpeLookup, sources.tdiWaterDamage]}
          />

          <div className="mt-10">
            <InternalLinks
              extra={[
                { label: "Sewer line maintenance & root intrusion in DFW", href: "/guides/dfw-sewer-root-intrusion" },
                { label: "DFW housing age by city", href: "/guides/dfw-housing-age-by-city" },
                { label: "Free DFW plumbing tools", href: "/tools" },
                { label: "24-hour emergency plumber", href: "/services/24-hour-emergency-plumber" },
                // B3-PH-5 (2026-12-07): the license blog is the site's #2
                // click-getter (45 clicks, pos 10.2) -- link it from this
                // converting tool so its one-push-to-page-1 gets link support.
                { label: "How to verify a Texas plumber's license", href: "/guides/how-to-verify-a-texas-plumber-license" }
              ]}
            />
          </div>
        </div>
      </main>
    </>
  );
}
