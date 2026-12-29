import Link from "next/link";
import { ToolServiceCta } from "@/components/ToolServiceCta";
import Image from "next/image";
import { buildMetadata, truncateForMeta } from "@/lib/seo";
import { JsonLd, breadcrumbSchema, faqSchema, webApplicationSchema, webPageSchema } from "@/lib/schema";
import { ContextualInterlinks, InternalLinks, LowRankDepth, OfficialSources } from "@/components/PageSections";
import { sources, sourcesHeading } from "@/data/externalSources";
import PressureRegulatorCostCalculator from "@/components/PressureRegulatorCostCalculator";
import { getArticleImage } from "@/lib/articleImages";
import { siteConfig } from "@/data/site";
import { CallButton } from "@/components/CallButton";

const PATH = "/tools/water-pressure-regulator-cost-calculator";
const TITLE = "Water Pressure Regulator (PRV) Replacement Cost Calculator";
const DESCRIPTION =
  "Free calculator: pick your line size to see a real 2026 cost range for replacing a failed water pressure regulator (PRV) - plus the signs it has failed open (high pressure) or closed (low pressure).";

export const metadata = buildMetadata({
  title: TITLE,
  description: truncateForMeta(DESCRIPTION),
  path: PATH
});

const faqs = [
  {
    question: "How much does it cost to replace a water pressure regulator (PRV)?",
    answer:
      "Angi's 2026 data (cross-checked against HomeAdvisor's own 2026 figures, which match closely) puts the nationwide average at $400, with a typical range of $200 to $700. By size: a standard 3/4-inch residential installation runs $200-$400, a 1-inch installation for a larger home runs $300-$600, and a commercial or large-capacity unit runs $600-$1,200. These are national planning figures, not a DFW-specific average - treat this calculator as a starting point rather than a quote."
  },
  {
    question: "How do I know if my PRV has failed?",
    answer:
      "A PRV almost always fails open rather than closed, which lets unregulated municipal pressure into the house - banging pipes, a toilet that keeps refilling, fixtures wearing out early, and a water heater failing sooner than expected are the signs, covered in our high water pressure guide. A PRV failing closed (less common) causes a sudden, whole-house pressure drop instead, covered in our sudden low water pressure guide. A simple gauge test at an outdoor hose bib confirms which situation you actually have."
  },
  {
    question: "Should I repair or replace a failing pressure regulator?",
    answer:
      "A repair typically runs $75-$200, which can be worth it on an otherwise new unit. But once a repair quote gets close to half the cost of a new installed regulator for your size category, replacement is usually the better value, since you avoid paying twice for a unit that is already near the end of its service life."
  },
  {
    question: "Where is my water pressure regulator located?",
    answer:
      "Usually on the main line where it enters the house: near the meter, in a garage or utility wall, or in a yard box on newer DFW builds. It is a bell-shaped brass valve with an adjustment bolt on top, often just before or after the main shutoff. If you cannot find one, the home may not have a regulator at all, which is itself worth knowing before fixture problems repeat."
  },
  {
    question: "How long does a water pressure regulator last?",
    answer:
      "Service life depends on street pressure, water quality and how hard the valve cycles; many regulators serve well past a decade, while homes on high-pressure mains wear them faster. Age alone is not the test - a gauge reading at a hose bib, taken in the morning and again late at night, shows whether the valve still holds its set pressure when neighbourhood demand drops."
  },
  {
    question: "Can high pressure damage my water heater expansion tank?",
    answer:
      "Yes. On a closed system the expansion tank absorbs the pressure rise when heated water expands; if the regulator lets excess street pressure in, or the expansion tank has lost its air charge, that pressure lands on the relief valve, supply lines and fixture cartridges instead. Ask for both to be checked together whenever a regulator is replaced, so the new valve is not protecting a system with a failed expansion tank behind it."
  }
];

export default function PressureRegulatorCostCalculatorPage() {
  const embed = `<a href="${siteConfig.baseUrl}${PATH}" target="_blank" rel="noopener">Water Pressure Regulator (PRV) Cost Calculator</a> by Plumbing Hands`;

  return (
    <>
      <JsonLd
        data={[
          webPageSchema(PATH, TITLE, DESCRIPTION),
          webApplicationSchema(PATH, TITLE, DESCRIPTION),
          faqSchema(faqs),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Tools", path: "/tools" },
            { name: "Water Pressure Regulator (PRV) Cost Calculator", path: PATH }
          ])
        ]}
      />

      <main className="page-shell">
        <div className="max-w-4xl mx-auto">
          <h1 className="display-title font-bold">{TITLE}</h1>
          <p className="lead mt-4 mb-6">
            A pressure-reducing valve (PRV) regulates the municipal supply pressure coming into your home. When it
            fails - almost always open rather than closed - unregulated pressure can quietly stress pipes, fixtures,
            and your water heater for months before anything obvious breaks. Pick your line size below to see a
            real, sourced 2026 cost range for replacing it.
          </p>

          <div className="mb-6">
            <CallButton location="tool-water-pressure-regulator-cost-calculator-top" />
          </div>

          <div className="photo-frame relative mt-2 mb-8 h-56 w-full sm:h-72">
            <Image
              src={getArticleImage(undefined, 157)}
              alt={`${TITLE} - Plumber inspecting a water pressure regulator valve on a home's main water line in Dallas-Fort Worth`}
              fill
              sizes="(min-width: 1024px) 56rem, 100vw"
              className="object-cover"
              priority
            />
          </div>

          <PressureRegulatorCostCalculator />
          <ToolServiceCta
            links={[
              { label: "Burst pipe emergency", href: "/services/burst-pipe-emergency" }
            ]}
          />

          <section className="content-section">
            <h2 className="text-2xl font-bold text-ink mb-3">Failed open vs. failed closed</h2>
            <p className="text-ink-2 mb-4">
              A PRV almost always fails toward being wide open, which lets full municipal pressure run unregulated
              into your home&apos;s pipes. Our{" "}
              <Link href="/blog/high-water-pressure-in-dallas-home-hidden-pipe-damage-risk" className="text-accent underline">
                high water pressure guide
              </Link>{" "}
              covers the warning signs - banging pipes, a toilet that keeps refilling, fixtures wearing out early,
              and a water heater failing sooner than expected. A PRV failing toward closed is less common and shows
              up as a sudden, whole-house pressure drop instead, covered in our{" "}
              <Link href="/blog/sudden-low-water-pressure-in-dallas-home-what-it-means" className="text-accent underline">
                sudden low water pressure guide
              </Link>
              . A simple gauge test at an outdoor hose bib is the fastest way to confirm which one you actually have.
            </p>
          </section>

          <section className="content-section">
            <h2 className="text-2xl font-bold text-ink mb-3">Sources</h2>
            <ul className="list-disc pl-5 text-ink-2 space-y-1">
              <li>
                <a href="https://www.angi.com/articles/water-pressure-regulator-replacement-cost.htm" className="underline" target="_blank" rel="noopener noreferrer">
                  Angi: How Much Does Water Pressure Regulator Replacement Cost?
                </a>{" "}
                (updated Apr 6, 2026 - installed cost by size, unit cost by type, labor rate, add-ons, repair alternative)
              </li>
              <li>
                <a href="https://www.homeadvisor.com/cost/plumbing/replace-water-pressure-regulator" className="underline" target="_blank" rel="noopener noreferrer">
                  HomeAdvisor: How Much Does It Cost to Replace a Water Pressure Regulator?
                </a>{" "}
                (updated Jun 19, 2026 - independent cross-check, confirms the same figures)
              </li>
            </ul>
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
              Free for home inspectors, real estate agents, insurance agents, and local bloggers. Copy this link:
            </p>
            <pre className="bg-paper text-ink-2 text-xs p-3 overflow-x-auto"><code>{embed}</code></pre>
          </section>

          <LowRankDepth path="/tools/water-pressure-regulator-cost-calculator" />
          <ContextualInterlinks path="/tools/water-pressure-regulator-cost-calculator" />
          <OfficialSources
            title={sourcesHeading(TITLE, "Official resources for")}
            intro="Calculators give estimates. These official sources help with the decisions around them: confirming that the plumber who quotes the job holds a current Texas license, and checking what a typical home policy covers before you approve work."
            links={[sources.tsbpeLookup, sources.epaLeaks]}
          />

          <div className="mt-10">
            <InternalLinks
              extra={[
                { label: "High Water Pressure: Hidden Pipe Damage Risk", href: "/blog/high-water-pressure-in-dallas-home-hidden-pipe-damage-risk" },
                { label: "Sudden Low Water Pressure: What It Means", href: "/blog/sudden-low-water-pressure-in-dallas-home-what-it-means" },
                { label: "Water Heater Expansion Tank Failure Signs", href: "/blog/water-heater-expansion-tank-failure-signs-dallas" },
                { label: "DFW Water Leak Cost Calculator", href: "/tools/dfw-leak-cost-calculator" },
                { label: "Free DFW plumbing tools", href: "/tools" },
                { label: "Burst Pipe Emergency Service", href: "/services/burst-pipe-emergency" },
                // PH-A (2026-12-12): complete the license-blog links from the
                // three converting tools (sewer calculator + age lookup already
                // link it); this was the missing one.
                { label: "How to verify a Texas plumber's license", href: "/guides/how-to-verify-a-texas-plumber-license" }
              ]}
            />
          </div>
        </div>
      </main>
    </>
  );
}
