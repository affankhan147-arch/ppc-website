import Image from "next/image";
import { buildMetadata, truncateForMeta } from "@/lib/seo";
import { JsonLd, breadcrumbSchema, faqSchema, webPageSchema, Byline, AuthorBox, articleSchema } from "@/lib/schema";
import { ContextualInterlinks, FAQBlock, InternalLinks, LowRankDepth, PathTable } from "@/components/PageSections";
import TopicHubLinks, { TopicHubStrip } from "@/components/TopicHubLinks";
import InBodyVisual from "@/components/InBodyVisual";
import LongtailWinners from "@/components/LongtailWinners";
import PostedMaterialReviews from "@/components/PostedMaterialReviews";
import { lowRankFaqs } from "@/data/lowRankPremium";
import { CallButton } from "@/components/CallButton";

export const metadata = buildMetadata({
  title: "Polybutylene Pipe in DFW: Risks & Replacement",
  description: truncateForMeta(
    "A research-backed guide to polybutylene (PB) pipe: how to identify it, why DFW homes are at added risk, insurance implications, and real replacement costs."
  ),
  path: "/guides/dfw-polybutylene-pipe-replacement"
});

// Lagging-4: FAQ answers carrying unsourced dollar figures are pruned at
// render (their source data, src/data/lowRankPremium.ts, is outside this
// staged set) and the accordion is capped at 6; schema = visible.
const polyFaqs = (lowRankFaqs["/guides/dfw-polybutylene-pipe-replacement"] || [])
  .filter((faq) => !faq.answer.includes("$"))
  .slice(0, 6);

export default function PolybutylenePipeGuidePage() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema(
            "/guides/dfw-polybutylene-pipe-replacement",
            "Polybutylene Pipe in DFW – Identification, Insurance, Replacement",
            "A research-backed guide to polybutylene (PB) pipe: how to identify it, why DFW homes are at added risk, insurance implications, and real replacement costs."
          ),
          faqSchema(polyFaqs),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Guides", path: "/guides" },
            { name: "Polybutylene Pipe in DFW", path: "/guides/dfw-polybutylene-pipe-replacement" }
          ])
        ]}
      />
      <JsonLd data={articleSchema("/guides/dfw-polybutylene-pipe-replacement", "Polybutylene Pipe in DFW: Risks & Replacement", "A research-backed guide to polybutylene (PB) pipe: how to identify it, why DFW homes are at added risk, insurance implications, and real replacement costs.")} />

      <main className="page-shell">
        <article className="max-w-4xl mx-auto">
          <h1 className="display-title font-bold text-ink">
            Polybutylene Pipe in DFW:<br />
            <span className="text-call">Identification, Insurance, and Replacement</span>
          </h1>
          <Byline path="/guides/dfw-polybutylene-pipe-replacement" />
                    <section className="content-section"><h2 className="text-2xl font-bold text-ink mb-3">Repair, partial repipe, or full repipe: how the decision is made</h2><p className="text-ink-2 mb-4">One fitting leak on an otherwise dry system is a repair conversation. Repeated pinhole leaks, brittle pipe at multiple fixtures, or a history of water damage is a repipe conversation, because each new leak risks flooring, cabinets and mould remediation that dwarf the plumbing scope. Ask the provider to show you the pipe markings, photograph every leak point, and separate the written scope into pipe, fittings, drywall access and restoration so you can compare quotes line by line. PlumbingHands is a free referral service, not a plumbing company: confirm the provider licence, written scope and warranty directly before work starts.</p></section>
<AuthorBox path="/guides/dfw-polybutylene-pipe-replacement" />

          <p className="mt-4 rounded-card border border-rule bg-paper p-4 text-sm leading-6 text-ink-2"><strong>Referral disclosure:</strong> PlumbingHands is a free referral service, not a plumbing company. It does not repipe homes or set prices. Callers on 1-844-397-8298 are connected with independent local providers; confirm the Texas licence, scope, and price in writing with the provider.</p>
          <p className="lead mt-6">Polybutylene pipe replacement comes up often in older DFW homes. This guide explains what polybutylene pipe is, how to identify it, how insurers tend to treat it, and the replacement options and costs worth comparing.</p>
          <TopicHubStrip path="/guides/dfw-polybutylene-pipe-replacement" />
          <InBodyVisual path="/guides/dfw-polybutylene-pipe-replacement" />

          <div className="mt-6">
            <CallButton location="guide-dfw-polybutylene-pipe-replacement-top" />
          </div>

          <div className="photo-frame relative mt-6 h-64 w-full sm:h-80">
            <Image
              src="/images/photography/home-emergency-plumber.jpg"
              alt="Two plumbers measuring and cutting a new length of pipe, the core job in a polybutylene repipe"
              fill
              sizes="(min-width: 1024px) 56rem, 100vw"
              className="object-cover"
              priority
            />
          </div>

          <aside role="note" className="bg-paper border-l-4 border-call p-5 text-ink-2 text-sm">
            <p>This guide is for informational purposes only and does not constitute professional plumbing, legal, or insurance advice. Always consult a licensed professional for your specific situation.</p>
          </aside>

          <section className="content-section">
            <h2 className="text-2xl font-bold text-ink mb-3">Section 1: What Is Polybutylene Pipe?</h2>
            <p className="text-ink-2 mb-4">
              Polybutylene, often referred to as PB pipe, is a flexible gray plastic supply pipe that was widely used in residential construction from 1978 until 1995. It was developed by Shell Chemical and sold under brand names such as Qest, Vanguard, Dura-Pex, and Phillips.
            </p>
            <p className="text-ink-2 mb-4">
              At the time, polybutylene was seen as a major improvement over copper. It was cheaper, faster to install, more flexible, and resistant to freezing, making it especially attractive to homebuilders during the housing boom of the 1980s and early 1990s. It is estimated that PB pipe was installed in millions of homes across the United States - including a significant number in the Dallas-Fort Worth metroplex.
            </p>
            <p className="text-ink-2 mb-4">
              The primary failure mechanism of polybutylene pipe is two-fold. First, the municipal water supply - which contains chlorine and chloramine - oxidizes the polymer from the inside over time. This creates micro-fractures that eventually lead to sudden, catastrophic bursts, often with little or no warning. </p>
            <p className="text-ink-2 mb-4">
              Second, the fittings used to connect PB pipe sections have also been a source of failure. Pre-late-1980s plastic insert fittings failed at a much higher rate than the copper crimp fittings that became more common afterward.
            </p>
            <p className="text-ink-2 mb-4">
              The legal history of polybutylene is well-documented. A class-action lawsuit, <em>Cox v. Shell</em>, was filed on behalf of homeowners with PB pipe, eventually settling in 1995 for approximately $1 billion. Production of polybutylene pipe ceased in the same year.
            </p>
            <p className="text-ink-2">
              For homeowners in DFW, the risk is compounded by two local factors: the region&apos;s hard water (7-12 grains per gallon in many cities) and expansive clay soil, which can stress underground plumbing lines. These conditions accelerate the degradation process, making PB pipe failures more common in DFW than in areas with softer water and more stable soil. </p>
            <p className="text-ink-2">
              There is often no legal requirement to disclose the presence of polybutylene pipe when selling a home, which means many buyers may not be aware of the potential liability until a leak occurs.
            </p>
          </section>

          <section className="content-section">
            <h2 className="text-2xl font-bold text-ink mb-3">Section 2: How to Identify Polybutylene Pipe</h2>
            <p className="text-ink-2 mb-4">
              Identifying polybutylene pipe is the first and most important step for any homeowner concerned about its presence. Unlike copper or PEX, PB pipe has a distinct visual profile and set of markings.
            </p>
            <p className="text-ink-2 mb-4">The most reliable visual identifiers are:</p>
            <ul className="list-disc list-inside text-ink-2 space-y-2 mb-4">
              <li><strong>Color:</strong> Polybutylene is almost always a dull, light gray plastic. It is distinct from the bright red, blue, or white colors of modern PEX piping, and it does not have the metallic sheen of copper.</li>
              <li><strong>Markings:</strong> The pipe is often stamped with the manufacturer&apos;s name and the material code. Common markings include &ldquo;PB2110&rdquo;, &ldquo;Qest&rdquo;, or &ldquo;Vanguard&rdquo;. These stamps are usually printed along the length of the pipe every few feet.</li>
              <li><strong>Fittings:</strong> PB pipe is joined with crimp-style fittings. Early installations used plastic insert fittings, which have a higher failure rate. Later installations (late 1980s onward) used copper crimp fittings, which have proven more reliable, but the pipe itself remains the primary risk factor.</li>
              <li><strong>Location:</strong> PB pipe was installed as both hot and cold supply lines throughout the home. It is commonly found in the attic, crawlspace, or basement, running from the main water heater to fixtures.</li>
            </ul>
            <p className="text-ink-2 mb-4">
              In the Dallas-Fort Worth area, the risk is compounded by two persistent local factors: moderately hard water (7-12 grains per gallon in many cities, including Mesquite, which has documented PB failures) and the region&apos;s expansive clay soil. The clay soil causes constant shifting, which stresses underground plumbing lines, while hard water accelerates the oxidation of the pipe from the inside out.
            </p>
            <p className="text-ink-2">
              A critical piece of advice for homeowners: there is often <strong>no legal requirement</strong> to disclose the presence of polybutylene pipe during a home sale in many Texas jurisdictions. Buyers should specifically ask the seller or their real estate agent whether the property was built between 1978 and 1995 and whether PB pipe is present. A proactive inspection by a licensed plumber is the only way to be certain.
            </p>
          </section>

          <section className="content-section">
            <h2 className="text-2xl font-bold text-ink mb-3">Section 3: Insurance Implications</h2>
            <p className="text-ink-2 mb-4">
              Polybutylene pipe is not just a maintenance issue - it is a serious insurance consideration. Many carriers are reluctant to provide or renew coverage for homes with known PB piping, and those that do often charge significantly higher premiums.
            </p>
            <p className="text-ink-2 mb-4">
              The reason is straightforward: polybutylene has a well-documented, statistically significant history of premature failure. Insurers classify the resulting damage as a &ldquo;gradual&rdquo; issue stemming from material degradation, rather than a sudden and accidental event. As a result, standard homeowners policies often exclude water damage caused by PB pipe failures. </p>
            <p className="text-ink-2 mb-4">
              This framework - sudden vs. gradual - is the same one established by the <a href="https://www.tdi.texas.gov/blog/does-insurance-cover-water-damage-caused-by-burst-pipes.html" target="_blank" rel="noopener noreferrer" className="text-accent underline">Texas Department of Insurance&apos;s general guidance on water damage claims</a>, and it applies directly to polybutylene failures.
            </p>
            <p className="text-ink-2 mb-4">
              A Texas-based public adjuster firm describes this distinction plainly: a poly-B failure that happens suddenly counts as a covered water-damage event, while the pipe replacement itself is treated as routine maintenance and stays the homeowner&apos;s responsibility. Carriers sometimes push back by arguing the failure was gradual rather than sudden, and Texas policies commonly exclude any seepage that has been ongoing for 14 days or more.
            </p>
            <p className="text-ink-2 mb-4">
              This reinforces the same principle covered elsewhere: the pipe repair itself is almost never covered; the resulting water damage may be, but only if the failure qualifies as sudden and accidental. Homeowners with PB pipe should contact their insurance agent and ask explicitly:
            </p>
            <ul className="list-disc list-inside text-ink-2 space-y-2 mb-4">
              <li>&ldquo;Does my policy exclude water damage from polybutylene pipe?&rdquo;</li>
              <li>&ldquo;Is my home eligible for renewal with this piping in place?&rdquo;</li>
              <li>&ldquo;What documentation would I need to provide if I choose to repipe?&rdquo;</li>
            </ul>
            <p className="text-ink-2">
              There is no Texas-specific mandate requiring carriers to cover PB pipe damage - it is a matter of individual carrier policy. This makes it all the more important to confirm coverage before a failure occurs, rather than assuming it will be covered after the fact.
            </p>
          </section>

          <section className="content-section">
            <h2 className="text-2xl font-bold text-ink mb-3">Section 4: Polybutylene Pipe Replacement Options and Costs in DFW</h2>
            <p className="text-ink-2 mb-4">
              If PB pipe is identified, replacement is the most common and reliable solution. The approach can vary depending on the home&apos;s layout, the extent of the piping, and budget.
            </p>
            <p className="text-ink-2 mb-4">
              <strong>How to read the costs below:</strong> this page no longer carries repipe
              price ranges, because no source was named for them here and PlumbingHands does not
              repipe homes or set prices. What decides a quote is listed below; test it against a
              written, itemised quote from the matched provider — labour, materials, permits and
              any restoration work as separate lines — before approving replacement.
            </p>
            <p className="text-ink-2 mb-4">
              <strong>Full re-pipe</strong> - This is the standard recommendation. A full re-pipe replaces all of the home&apos;s PB supply lines with modern PEX piping, ensuring that the entire system is safe and up to code. What a full re-pipe quote depends on:
            </p>
            <ul className="list-disc list-inside text-ink-2 space-y-2 mb-4">
              <li>The size of the home</li>
              <li>The number of fixtures and water heaters</li>
              <li>The complexity of the attic, crawlspace, or slab access</li>
              <li>The need for drywall or flooring repairs</li>
            </ul>
            <p className="text-ink-2 mb-4">
              Smaller homes with PB-only scope sit at the simpler end; larger homes or significant
              access work sit at the complex end. Our{" "}
              <a href="/tools/repipe-cost-calculator" className="text-accent underline">whole-house repipe cost calculator</a>{" "}
              lets you plug in your home&apos;s actual square footage and compare a PEX vs. copper estimate directly.
            </p>
            <p className="text-ink-2 mb-4">
              <strong>Partial replacement</strong> - In some cases, homeowners opt to replace only the sections of PB pipe that are most vulnerable or accessible. However, this is generally considered a temporary measure, as the remaining PB piping still carries the same failure risk.
            </p>
            <p className="text-ink-2 mb-4">Before approving any replacement work, homeowners should:</p>
            <ol className="list-decimal list-inside text-ink-2 space-y-2 mb-4">
              <li>Confirm the plumber holds an active Master or Journeyman license from the <a href="https://tsbpe.texas.gov" target="_blank" rel="noopener noreferrer" className="text-accent underline">Texas State Board of Plumbing Examiners (TSBPE)</a>.</li>
              <li>Obtain a written, itemized quote that separates labor, materials, permits, and any restoration work.</li>
              <li>Ask whether the quote includes a post-installation pressure test and municipal inspection.</li>
            </ol>
            <p className="text-ink-2 mb-4">Additional real-world details to confirm before signing:</p>
            <ul className="list-disc list-inside text-ink-2 space-y-2 mb-4">
              <li><strong>Permit fees</strong> vary by city and are set by the city, not the provider - Fort Worth, for example, explicitly requires permits for repipe work, so ask for the permit line and who pulls it.</li>
              <li><strong>Drywall repair is commonly excluded</strong> from the base quote. Confirm in writing whether opening walls, repairing drywall, or repainting is included or will be billed separately.</li>
            </ul>
            <p className="text-ink-2">
              While the upfront cost of a full re-pipe is significant, it permanently eliminates the risk of sudden, catastrophic failure - and in many cases, it can lead to lower insurance premiums and greater peace of mind for homeowners and buyers alike.
            </p>
          </section>

          <section className="content-section">
            <h2 className="text-2xl font-bold text-ink mb-3">Where to look for PB2110 markings</h2>
            <div className="overflow-x-auto rounded-card border border-rule bg-paper">
              <table className="w-full min-w-[32rem] text-left text-sm text-ink-2">
                <thead><tr className="border-b border-rule text-ink"><th className="p-3">Spot</th><th className="p-3">What to photograph</th></tr></thead>
                <tbody>
                  <tr className="border-b border-rule"><td className="p-3">Water heater and main shutoff</td><td className="p-3">PB2110 stamp, fitting type, any flaking or blistering</td></tr>
                  <tr className="border-b border-rule"><td className="p-3">Under sinks and behind toilets</td><td className="p-3">Whether copper stub-outs hide gray pipe inside the wall</td></tr>
                  <tr><td className="p-3">Attic runs above the garage</td><td className="p-3">Heat-aged sections, ceiling stains below the line</td></tr>
                </tbody>
              </table>
            </div>
          </section>
          <PathTable path="/guides/dfw-polybutylene-pipe-replacement" />
          <LowRankDepth path="/guides/dfw-polybutylene-pipe-replacement" />
          <FAQBlock faqs={polyFaqs} />
          <ContextualInterlinks path="/guides/dfw-polybutylene-pipe-replacement" />
          <LongtailWinners path="/guides/dfw-polybutylene-pipe-replacement" />
          <TopicHubLinks path="/guides/dfw-polybutylene-pipe-replacement" />
          <PostedMaterialReviews articlePath="/guides/dfw-polybutylene-pipe-replacement" />
          <div className="mt-12 pt-6 border-t border-rule text-muted text-sm">
            <p><strong>Have a plumbing emergency?</strong> PlumbingHands is a free referral service — call <a href="tel:+18443978298" className="font-bold text-accent underline">1-844-397-8298</a> to be connected with a local plumbing provider, day or night.</p>
          </div>

          <div className="mt-10">
            <InternalLinks
              extra={[
                { label: "Whole-House Repipe Cost Calculator", href: "/tools/repipe-cost-calculator" },
                { label: "DFW Housing Age by City", href: "/guides/dfw-housing-age-by-city" },
                { label: "DFW Slab Leaks Guide", href: "/guides/dfw-slab-leaks" },
                { label: "Texas Insurance & Plumbing Claims", href: "/guides/texas-insurance-plumbing-claims" },
                { label: "DFW Emergency Plumbing Costs", href: "/guides/dfw-emergency-plumbing-costs" },
                { label: "Burst-Pipe Emergency", href: "/services/burst-pipe-emergency" },
                { label: "Free DFW Data Badges (Embeddable)", href: "/tools/dfw-data-badges" }
              ]}
            />
          </div>
        </article>
      </main>
    </>
  );
}
