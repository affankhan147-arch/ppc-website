import Image from "next/image";
import { buildMetadata, truncateForMeta } from "@/lib/seo";
import { JsonLd, breadcrumbSchema, faqSchema, webPageSchema, Byline, AuthorBox, articleSchema } from "@/lib/schema";
import { FAQBlock, InternalLinks } from "@/components/PageSections";
import { CallButton } from "@/components/CallButton";
import { getArticleImage } from "@/lib/articleImages";

export const metadata = buildMetadata({
  title: "Slab Leaks in DFW – What Homeowners Need to Know",
  description: truncateForMeta(
    "A research-backed guide explaining why slab leaks are uniquely common in Dallas-Fort Worth, how they're diagnosed, and what homeowners can do."
  ),
  path: "/guides/dfw-slab-leaks"
});

// PH-C-CL5: FAQ grounded in this guide's own text (Sections 1-4) — no new claims.
const slabLeakFaqs = [
  {
    question: "Why are slab leaks so common in Dallas-Fort Worth?",
    answer:
      "Dallas-Fort Worth sits on Blackland Prairie clay, which expands when wet and shrinks when dry — a cycle that repeats with every rain and drought and stresses the plumbing lines under slab foundations. A 1974 Dallas County survey found 8,470 residential foundation failures in a single year, 98% of them in expansive soils."
  },
  {
    question: "What are the signs of a slab leak?",
    answer:
      "The most common early signs are unexplained water-bill increases, warm spots on floors, foundation cracks, and the sound of running water when all fixtures are off. Two or more appearing together deserves attention — thousands of gallons can be lost under a foundation before a leak is noticed."
  },
  {
    question: "How is a slab leak found without tearing up the floor?",
    answer:
      "Plumbers locate slab leaks with a water-meter self-test, acoustic listening, thermal imaging, pressure testing, video pipe inspection, and — in some cases — tracer gas. Ask any provider you call which methods they use and whether an initial inspection fee can be credited toward future work."
  },
  {
    question: "How much does slab leak repair cost?",
    answer:
      "Cost depends heavily on the method: trenchless pipe relining versus rerouting the line entirely. Our slab leak repair cost calculator models both using real 2026 published cost data."
  },
  {
    question: "Does homeowners insurance cover a slab leak?",
    answer:
      "It depends on whether the leak was sudden and accidental or gradual. Resulting property damage from a sudden pipe failure is generally covered, subject to limits and deductible — but repair or replacement of the pipe itself is almost never covered, and gradual leaks are typically excluded."
  },
  {
    question: "What should I do first if I suspect a slab leak?",
    answer:
      "Get a professional leak-detection diagnosis before filing a claim — a documented, dated report from a licensed plumber is the strongest evidence you can give an adjuster. Photograph and date everything as you find it, before any cleanup or repair work begins."
  }
];

export default function SlabLeaksGuidePage() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema(
            "/guides/dfw-slab-leaks",
            "Slab Leaks in DFW – What Homeowners Need to Know",
            "A research-backed guide explaining why slab leaks are uniquely common in Dallas-Fort Worth, how they're diagnosed, and what homeowners can do."
          ),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Guides", path: "/guides" },
            { name: "Slab Leaks in DFW", path: "/guides/dfw-slab-leaks" }
          ]),
          faqSchema(slabLeakFaqs)
        ]}
      />
      <JsonLd data={articleSchema("/guides/dfw-slab-leaks", "Slab Leaks in DFW – What Homeowners Need to Know", "A research-backed guide explaining why slab leaks are uniquely common in Dallas-Fort Worth, how they're diagnosed, and what homeowners can do.")} />

      <main className="page-shell">
        <article className="max-w-4xl mx-auto">
          <h1 className="display-title font-bold text-ink">
            Slab Leaks in DFW:<br />
            <span className="text-call">What Homeowners Need to Know</span>
          </h1>
          <Byline path="/guides/dfw-slab-leaks" />
          <AuthorBox path="/guides/dfw-slab-leaks" />

          <p className="lead mt-6">Slab leaks are a well-known DFW homeowner problem. This guide explains why they happen here, how they are detected, how insurance treats them, and what you can do if you suspect one under your foundation.</p>

          <div className="mt-6">
            <CallButton location="guide-dfw-slab-leaks-top" />
          </div>

          <div className="photo-frame relative mt-6 h-64 w-full sm:h-80">
            <Image
              src={getArticleImage(undefined, 167)}
              alt="Slab leak repair in progress inside a Dallas-Fort Worth home's foundation area"
              fill
              sizes="(min-width: 1024px) 56rem, 100vw"
              className="object-cover"
              priority
            />
          </div>

          <aside role="note" className="bg-paper border-l-4 border-call p-5 text-ink-2 text-sm">
            <p>This guide is for informational purposes only and does not constitute professional plumbing, legal, or insurance advice. Always consult a licensed professional for your specific situation.</p>
          </aside>

          { /* REMOTE SECTION 1 (actual improved text from remote) */ }

          <section className="content-section">
            <h2 className="text-2xl font-bold text-ink mb-3">Section 1: Why Slab Leaks Hit DFW Homes</h2>
            <p className="text-ink-2 mb-4">
              Slab leaks are not evenly distributed across the country — they are heavily concentrated in regions with expansive clay soils. The Dallas-Fort Worth metroplex sits squarely on the Blackland Prairie, a geological formation known for its highly reactive clay. This clay expands when wet and shrinks when dry, a cycle that repeats with every rain and drought. Over decades, this constant movement puts immense stress on concrete slab foundations and the plumbing lines embedded beneath them.
            </p>
            <p className="text-ink-2 mb-4">
              The impact is well documented. According to research published by the American Society of Civil Engineers (ASCE), expansive soils cause more financial damage to structures in the United States each year than earthquakes, floods, hurricanes, and tornadoes combined. While the exact dollar figure varies by study — estimates range from $2 billion to $15 billion annually — the comparison itself is consistently cited across engineering literature.
            </p>
            <p className="text-ink-2 mb-4">
              DFW’s own history with this problem is not abstract. A survey conducted in Dallas County alone identified 8,470 residential foundation failures in a single year (1974), with 98% of those failures occurring in expansive soils (Wray, 1989). More than fifty years later, the same clay continues to shift under the same neighborhoods, and the same shrink‑swell cycle remains the primary driver of foundation movement across the Metroplex.
            </p>
            <p className="text-ink-2">
              For homeowners, the practical takeaway is clear: a slab leak in DFW is rarely just a pipe that happened to fail. It is the intersection of two realities — aging infrastructure reaching the end of its service life, and decades of soil movement stressing that pipe at exactly the point where it finally gives way.
            </p>
            <p className="text-muted text-sm mt-4">
              <strong>Sources:</strong> ASCE research on expansive soil damage; Wray, 1989, Dallas County foundation failure survey; multiple industry sources.
            </p>
          </section>

          { /* REMOTE SECTION 2 (actual improved text with numbered subsections) */ }
          <section className="content-section">
            <h2 className="text-2xl font-bold text-ink mb-3">Section 2: Diagnosis & Detection</h2>
            <p className="text-ink-2 mb-4">
              A slab leak does not always announce itself dramatically. In many cases, the signs are subtle enough to be mistaken for normal wear and tear — which is why thousands of gallons of water can be lost under a foundation before a homeowner becomes aware of the problem.
            </p>
            <p className="text-ink-2 mb-4">
              The most common early indicators include unexplained water bill increases, warm spots on floors, foundation cracks, and the sound of running water when all fixtures are turned off. Each of these deserves attention, especially when two or more appear together.
            </p>
            <p className="text-ink-2 mb-4">
              When a slab leak is suspected, professional leak detection is the next step. The following methods are used by plumbers and foundation specialists to locate leaks without unnecessary demolition:
            </p>
            <ol className="list-decimal list-inside text-ink-2 space-y-3">
              <li><strong>Water Meter Self-Test</strong> – Turn off all water-using fixtures and observe the meter. If the meter continues to spin, a hidden leak is likely.</li>
              <li><strong>Acoustic Listening</strong> – A sensitive microphone placed on the slab or near plumbing lines can detect the sound of water escaping through cracks in the pipe. This method is effective for locating leaks that are not visible.</li>
              <li><strong>Thermal Imaging</strong> – A thermal camera identifies temperature differences in the slab. Hot water leaks appear as warm patches, while cold water leaks may show as cooler areas. This non‑invasive technique can quickly narrow down the search area.</li>
              <li><strong>Pressure Testing</strong> – The plumber isolates the suspected line and applies pressure. If the pressure drops over time, a leak is confirmed. This method is often used in conjunction with other diagnostics.</li>
              <li><strong>Video Pipe Inspection</strong> – A small camera is inserted into the plumbing line to visually inspect for cracks, corrosion, or blockages. This provides a direct look at the pipe’s interior condition.</li>
              <li><strong>Tracer Gas & Slab Penetration</strong> – In some cases, a harmless tracer gas is introduced into the pipe, and a detector is used to pinpoint the exact leak location. This method is highly accurate and minimizes the need for exploratory demolition.</li>
            </ol>
            <p className="text-ink-2 mt-4">
              Homeowners should ask any provider they call which methods they use and whether they offer an initial inspection fee that can be credited toward future work. A professional diagnosis before any claim is filed is one of the most important steps a homeowner can take.
            </p>
            <p className="text-ink-2 mt-4">
              Once a leak is confirmed, repair cost depends heavily on the method - trenchless relining versus rerouting the line entirely. Our{" "}
              <a href="/tools/slab-leak-repair-cost-calculator" className="text-accent underline">
                slab leak repair cost calculator
              </a>{" "}
              models both using real 2026 published cost data.
            </p>
          </section>

          <section className="content-section">
            <h2 className="text-2xl font-bold text-ink mb-3">Slab Leak Signs: A Homeowner Checklist</h2>
            <p className="text-ink-2 mb-4">
              Slab leak signs rarely arrive one at a time. Walk the house and tick off what you find -- two or more of these together, in a DFW home on expansive clay, is the pattern that justifies professional detection rather than waiting for the next water bill.
            </p>
            <ul className="list-disc list-inside text-ink-2 space-y-2 mb-4">
              <li><strong>A water bill that climbs for no reason</strong> -- same household, same habits, higher use.</li>
              <li><strong>The meter moves with everything off</strong> -- the free meter test: turn every fixture off and watch the leak indicator for 15 to 30 minutes.</li>
              <li><strong>A warm patch on the floor</strong> points to a hot water line; a cold damp patch points to a cold line.</li>
              <li><strong>Running-water sounds at night</strong> when no tap, toilet or appliance is running.</li>
              <li><strong>Musty smell, buckling flooring or popping tiles</strong> -- water spreading under the slab lifts and loosens floor finishes.</li>
              <li><strong>New cracks, or doors that suddenly stick</strong> -- escaping water washes soil from under the slab and the foundation shifts.</li>
              <li><strong>Low water pressure</strong> at several fixtures at once, with no city-side explanation.</li>
            </ul>
            <p className="text-ink-2 mb-4">
              How to detect a slab leak, in order: start with the meter test yourself, note whether the patch is warm or cold, then let a provider confirm with a second method -- pressure testing, acoustic listening, thermal imaging or tracer gas -- before anyone opens concrete. Detection first, opening second, and only over a confirmed location. One call to PlumbingHands connects you with a local plumber who does this work; we do not do plumbing work ourselves.
            </p>
            <p className="text-ink-2">
              Before you agree to a repair, run the numbers with our{" "}
              <a href="/tools/slab-leak-repair-cost-calculator" className="text-accent underline">
                slab leak repair cost
              </a>{" "}
              calculator, and read how slab leak detection in Dallas works step by step in the linked article below.
            </p>
          </section>

          { /* LOCAL SECTIONS 3 & 4 (unchanged, approved) */ }
          <section className="content-section">
            <h2 className="text-2xl font-bold text-ink mb-3">Section 3: The Insurance Gray Area</h2>
            <p className="text-ink-2 mb-4">
              When a slab leak is discovered, the first question many homeowners ask is: <em>&quot;Will my insurance cover this?&quot;</em> The answer depends on one critical distinction: <strong>was the leak sudden and accidental, or did it develop gradually over time?</strong>
            </p>
            <p className="text-ink-2 mb-4">
              Multiple industry sources — including restoration companies, public adjusters, and legal guidance — consistently confirm the same pattern:
            </p>
            <ul className="list-disc list-inside text-ink-2 space-y-2 mb-4">
              <li>A slab leak that results from an abrupt pipe failure — such as a pressure spike, sudden corrosion breakthrough, or physical impact — typically qualifies as sudden and accidental. In such cases, the resulting property damage (flooring, drywall, cabinets) is generally covered under a standard homeowners policy, subject to the policy&apos;s limits and deductible.</li>
              <li>The repair or replacement of the pipe itself, however, is almost never covered. This is treated as a maintenance item, consistent with the general insurance principle established in the Texas Department of Insurance&apos;s own guidance.</li>
              <li>Insurers investigate physical evidence to determine the timeline of the leak. Extensive mold growth, deep saturation of flooring, and moisture that has penetrated far into subfloor framing all point toward a gradual leak, which is typically excluded from coverage. A claim discovered through a routine inspection or a sudden water bill spike — without those extended‑exposure signs — supports a finding of sudden and accidental damage.</li>
            </ul>
            <p className="text-ink-2">
              While there is no single TDI publication dedicated specifically to slab leaks, the <a href="https://www.tdi.texas.gov/blog/does-insurance-cover-water-damage-caused-by-burst-pipes.html" target="_blank" rel="noopener noreferrer" className="text-accent underline">agency&apos;s general guidance on water damage claims</a> — which distinguishes sudden and accidental events from gradual seepage and maintenance issues — applies directly to slab leak cases.
            </p>
          </section>

          <section className="content-section">
            <h2 className="text-2xl font-bold text-ink mb-3">Section 4: What Homeowners Can Do</h2>
            <p className="text-ink-2 mb-4">
              If you suspect a slab leak, taking the right steps in the right order can make a significant difference in how your claim is handled and whether coverage is approved. These are the steps restoration companies, public adjusters and plumbers recommend most often.
            </p>
            <ol className="list-decimal list-inside text-ink-2 space-y-3 mb-4">
              <li><strong>Get a professional leak‑detection diagnosis <em>before</em> filing a claim.</strong> A documented, dated report from a licensed plumber that identifies the cause and timeline of the leak is the single strongest piece of evidence you can provide to an adjuster.</li>
              <li><strong>Photograph and date everything as you find it.</strong> Take clear photos of the leak location, any visible water damage, and the surrounding area before any cleanup or repair work begins.</li>
              <li><strong>Be careful with recorded statements or examinations under oath.</strong> Restoration and public-adjuster sources warn that describing &quot;I noticed something a while back&quot; can be used by the insurer to argue the loss was gradual, even if the actual leak was recent.</li>
              <li><strong>Weigh the cost of filing a claim against paying out of pocket.</strong> Multiple sources note that filing a claim can raise your premiums at renewal. For smaller, contained leaks, it may be more cost‑effective to handle the repair and cleanup yourself.</li>
              <li><strong>If you file, document everything.</strong> Keep copies of the plumber&apos;s diagnosis, all photos, and any correspondence with your insurance company. A well‑documented claim is much harder to deny than one that relies on verbal descriptions.</li>
            </ol>
            <p className="text-ink-2">
              These steps don&apos;t guarantee a claim will be approved — but they significantly improve your chances by presenting a clear, consistent, professionally supported timeline of the event, rather than leaving the adjuster to interpret ambiguous evidence.
            </p>
          </section>

          <div className="mt-12 pt-6 border-t border-rule text-muted text-sm">
            <p><strong>Have a plumbing emergency?</strong> PlumbingHands is a free referral service — call <a href="tel:+18443978298" className="font-bold text-accent underline">1-844-397-8298</a> to be connected with a local plumbing provider, day or night.</p>
          </div>

          <FAQBlock faqs={slabLeakFaqs} />

          <div className="mt-10">
            <InternalLinks
              extra={[
                { label: "slab leak repair cost", href: "/tools/slab-leak-repair-cost-calculator" },
                { label: "slab leak detection dallas", href: "/blog/slab-leak-detection-dallas-fort-worth" },
                { label: "Polybutylene Pipe Replacement Guide", href: "/guides/dfw-polybutylene-pipe-replacement" },
                { label: "Texas Insurance & Plumbing Claims", href: "/guides/texas-insurance-plumbing-claims" },
                { label: "Free DFW Data Badges (Embeddable)", href: "/tools/dfw-data-badges" }
              ]}
            />
          </div>
        </article>
      </main>
    </>
  );
}
