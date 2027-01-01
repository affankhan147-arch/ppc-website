import Image from "next/image";
import { buildMetadata, truncateForMeta } from "@/lib/seo";
import { JsonLd, breadcrumbSchema, webPageSchema, Byline, AuthorBox, articleSchema } from "@/lib/schema";
import { InternalLinks } from "@/components/PageSections";
import { CallButton } from "@/components/CallButton";
import { getArticleImage } from "@/lib/articleImages";
import CombinedKeywords, { CombinedAnchor } from "@/components/CombinedKeywords";

export const metadata = buildMetadata({
  title: "Texas Homeowners Insurance & Plumbing Claims",
  description: truncateForMeta(
    "A research-backed guide explaining what Texas homeowners insurance covers (and doesn't cover) when a plumbing leak occurs, with real TDI sources."
  ),
  path: "/guides/texas-insurance-plumbing-claims"
});

export default function InsuranceGuidePage() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema(
            "/guides/texas-insurance-plumbing-claims",
            "Texas Homeowners Insurance & Plumbing Claims – What’s Covered?",
            "A research-backed guide explaining what Texas homeowners insurance covers (and doesn't cover) when a plumbing leak occurs."
          ),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Guides", path: "/guides" },
            { name: "Texas Insurance & Plumbing Claims", path: "/guides/texas-insurance-plumbing-claims" }
          ])
        ]}
      />
      <JsonLd data={articleSchema("/guides/texas-insurance-plumbing-claims", "Texas Homeowners Insurance & Plumbing Claims", "A research-backed guide explaining what Texas homeowners insurance covers (and doesn't cover) when a plumbing leak occurs, with real TDI sources.")} />

      <main className="page-shell">
        <article className="max-w-4xl mx-auto">
          <h1 className="display-title font-bold text-ink">
            Texas Homeowners Insurance:<br />
            <span className="text-call">What’s Actually Covered in a Plumbing Leak?</span>
          </h1>
          <Byline path="/guides/texas-insurance-plumbing-claims" />
          <AuthorBox path="/guides/texas-insurance-plumbing-claims" />

          <p className="lead mt-6">Texas insurance claims for plumbing leaks usually turn on one question: was the damage sudden and accidental, or gradual? This guide explains that rule, what a homeowners policy usually covers, and the common exclusions and myths.</p>

          <div className="mt-6">
            <CallButton location="guide-texas-insurance-plumbing-claims-top" />
          </div>

          <div className="photo-frame relative mt-6 h-64 w-full sm:h-80">
            <Image
              src={getArticleImage(undefined, 154)}
              alt="Homeowner reviewing a plumbing insurance claim with a consultant in Texas"
              fill
              sizes="(min-width: 1024px) 56rem, 100vw"
              className="object-cover"
              priority
            />
          </div>

          <aside role="note" className="bg-paper border-l-4 border-call p-5 text-ink-2 text-sm">
            <p>This guide is for informational purposes only and does not constitute legal or insurance advice. Always review your specific policy and consult with your insurance provider or a qualified professional.</p>
          </aside>

          <section className="content-section">
            <h2 className="text-2xl font-bold text-ink mb-3">Section 1: The &quot;Sudden and Accidental&quot; Rule in Texas Plumbing Insurance Claims</h2>
            <p className="text-ink-2 mb-4">
              In Texas, the vast majority of homeowners insurance policies (HO-B) are standardized by the Texas Department of Insurance. The central test that determines whether a water damage claim is approved or denied is the distinction between <strong>sudden and accidental</strong> damage and <strong>gradual</strong> damage.
            </p>
            <p className="text-ink-2 mb-4">
              According to the Texas Department of Insurance’s own consumer guidance, a standard policy generally covers sudden and accidental water damage, but typically excludes damage caused by gradual leaks, seepage, or long‑term maintenance issues. This distinction is the single most important factor in whether a claim is approved or denied.
            </p>
            <p className="text-sm text-muted">
              Source: TDI consumer blog, <a href="https://tdi.texas.gov/blog/water-damage.html" target="_blank" className="text-accent hover:underline">tdi.texas.gov/blog/water-damage.html</a>; and TDI report, <a href="https://tdi.texas.gov/reports/documents/texas-homeowners-policies-04122018.pdf" target="_blank" className="text-accent hover:underline">tdi.texas.gov/reports/documents/texas-homeowners-policies-04122018.pdf</a>.
            </p>
            <p className="text-ink-2 mt-4">
              <strong>Sudden and accidental</strong> means the leak was abrupt, unexpected, and not the result of long‑term deterioration. Examples include a burst pipe that fails without warning, or a water heater that catastrophically ruptures.
            </p>
            <p className="text-ink-2">
              <strong>Gradual</strong> means the leak developed slowly over time — corrosion, wear and tear, or a small drip that went unnoticed for weeks or months. Gradual leaks are almost always excluded from coverage, because they are considered a maintenance issue rather than an insurable event.
            </p>
          </section>

          <section className="content-section">
            <h2 className="text-2xl font-bold text-ink mb-3">Section 2: What Is Actually Covered?</h2>
            <p className="text-ink-2 mb-4">
              If the leak qualifies as &quot;sudden and accidental&quot;, what does your policy actually pay for? The short answer is: <strong>the resulting damage to your home, not the repair of the failed pipe itself.</strong>
            </p>
            <p className="text-ink-2 mb-4">
              Water damage to flooring, drywall, cabinets, and personal belongings is generally covered (subject to your policy&apos;s limits and deductible). However, the cost to repair or replace the burst pipe, failed water heater, or cracked fitting is typically treated as a maintenance expense and is not covered.
            </p>
            <p className="text-ink-2 mb-4">
              Another common coverage is a freeze‑related burst pipe — but this often comes with a condition: the homeowner must have maintained adequate heat in the home during freezing weather. If the home was unoccupied and the heat was turned off, the claim may be denied.
            </p>
            <p className="text-sm text-muted">
              Source: TDI consumer guidance on burst pipes and water damage. The exact wording of any heat or vacancy condition varies by policy, so check yours before winter.
            </p>
            <p className="text-ink-2 mt-4">
              This distinction is why hiring a licensed plumber to document the exact cause of the failure is so critical. An adjuster will base their decision on the plumber&apos;s professional assessment of whether the failure was sudden or gradual.
            </p>
          </section>

          <section className="content-section">
            <h2 className="text-2xl font-bold text-ink mb-3">Section 3: Common Exclusions and Myths</h2>
            <p className="text-ink-2 mb-4">
              Even when a water leak is sudden and accidental, several common exclusions can still prevent a claim from being paid. Understanding these before an emergency happens is the best way to avoid surprises.
            </p>

            <h3 className="text-lg font-medium text-ink mt-6 mb-2">1. Sewer and Drain Backups</h3>
            <p className="text-ink-2 mb-4">
              Standard Texas homeowners policies typically exclude sewer and drain backups, regardless of whether the backup is sudden or gradual. Coverage for this is generally available only as a separate endorsement — often called water backup coverage — which must be added to the policy before a loss occurs. This is consistent with the Texas Department of Insurance’s framework for standard policy exclusions and is widely confirmed by industry practice.
            </p>

            <h3 className="text-lg font-medium text-ink mt-6 mb-2">2. Mold Remediation</h3>
            <p className="text-ink-2 mb-4">
              Mold damage resulting from a covered water loss is not automatically covered in full. Texas standard policies often cap mold remediation at a low limit or exclude it entirely unless a specific mold endorsement (HO‑161A) is added. Even with an endorsement, policyholders must report hidden mold within 30 days of detection. The Texas Department of Insurance mandates this endorsement structure, making it a genuine, verifiable feature of Texas homeowners policies.
            </p>

            <h3 className="text-lg font-medium text-ink mt-6 mb-2">3. Polybutylene (PB) Pipe Exclusions</h3>
            <p className="text-ink-2 mb-4">
              Homes built between 1978 and 1995 that still have original polybutylene supply lines face a distinct issue: many insurance carriers will deny coverage entirely, refuse to renew, or charge significantly higher premiums. This is because PB pipe has a documented history of premature failure, and insurers treat it as an unacceptable risk. This pattern is widely reported across the insurance industry nationally, and Texas homeowners with polybutylene plumbing should expect similar scrutiny from carriers.
            </p>

            <h3 className="text-lg font-medium text-ink mt-6 mb-2">4. Slab Leaks: The Texas Gray Area</h3>
            <p className="text-ink-2 mb-4">
              Slab leaks are a particularly difficult issue in Texas because expansive clay soil can shift and stress underground pipes. Adjusters often distinguish between a sudden failure (covered) and a slow, long‑term corrosion leak (excluded). The determining factor is usually the plumber’s diagnosis of the cause, not the symptom. Ask the plumber to put the cause of the leak in writing, because that report is often what the adjuster relies on.
            </p>

            <h3 className="text-lg font-medium text-ink mt-6 mb-2">5. The Maintenance Myth</h3>
            <p className="text-ink-2 mb-4">
              Many homeowners believe that simply having insurance means all plumbing‑related damage is covered. In reality, standard policies explicitly exclude damage caused by poor maintenance, including corroded pipes, aging water heaters, and neglected fixtures. It comes back to the sudden-versus-gradual rule in Section 1: insurers expect homeowners to keep their plumbing in reasonable condition, and damage from deferred maintenance is not insurable.
            </p>
          </section>

          <CombinedKeywords path="/guides/texas-insurance-plumbing-claims" />
          <CombinedAnchor from="/guides/texas-insurance-plumbing-claims" />

          <div className="mt-12 pt-6 border-t border-rule text-muted text-sm">
            <p><strong>Have a plumbing emergency?</strong> PlumbingHands is a free referral service — call <a href="tel:+18443978298" className="font-bold text-accent underline">1-844-397-8298</a> to be connected with a local plumbing provider, day or night.</p>
          </div>

          <div className="mt-10">
            <InternalLinks
              extra={[
                { label: "Water Heater Lifespan & Maintenance in DFW", href: "/guides/dfw-water-heater-lifespan" },
                { label: "Slab Leak Repair Cost Calculator", href: "/tools/slab-leak-repair-cost-calculator" }
              ]}
            />
          </div>
        </article>
      </main>
    </>
  );
}
