import Image from "next/image";
import { buildMetadata, truncateForMeta } from "@/lib/seo";
import { JsonLd, breadcrumbSchema, webPageSchema, Byline, AuthorBox, articleSchema } from "@/lib/schema";
import { InternalLinks } from "@/components/PageSections";
import { CallButton } from "@/components/CallButton";
import { CombinedAnchor } from "@/components/CombinedKeywords";

export const metadata = buildMetadata({
  title: "Gas Line Safety in DFW: What to Know",
  description: truncateForMeta(
    "A research-backed guide explaining gas line capacity, safety steps, and what homeowners should know before adding outdoor kitchens or pool heaters in DFW."
  ),
  path: "/guides/dfw-gas-line-safety"
});

export default function GasLineGuidePage() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema(
            "/guides/dfw-gas-line-safety",
            "Gas Line Safety & Capacity in DFW",
            "A research-backed guide explaining gas line capacity, safety steps, and what homeowners should know before adding outdoor kitchens or pool heaters in DFW."
          ),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Guides", path: "/guides" },
            { name: "Gas Line Safety & Capacity", path: "/guides/dfw-gas-line-safety" }
          ])
        ]}
      />
      <JsonLd data={articleSchema("/guides/dfw-gas-line-safety", "Gas Line Safety in DFW: What to Know", "A research-backed guide explaining gas line capacity, safety steps, and what homeowners should know before adding outdoor kitchens or pool heaters in DFW.")} />

      <main className="page-shell">
        <article className="max-w-4xl mx-auto">
          <h1 className="display-title font-bold text-ink">
            Gas Line Safety &amp; Capacity in DFW<br />
            <span className="text-call">What Homeowners Need to Know</span>
          </h1>
          <Byline path="/guides/dfw-gas-line-safety" />
          <AuthorBox path="/guides/dfw-gas-line-safety" />

          <p className="lead mt-6">Gas line safety in DFW starts with knowing whether your line can carry the load you plan to add. This guide covers gas line capacity, safety steps for homeowners, Texas licensing and permit rules, and what to ask before adding a gas appliance.</p>

          <div className="mt-6">
            <CallButton location="guide-dfw-gas-line-safety-top" />
          </div>

          <div className="photo-frame relative mt-6 h-64 w-full sm:h-80">
            <Image
              src="/images/photography/gas-line-valve-check.jpg"
              alt="Technician checking an overhead pipe run and shut-off valve before gas appliance work"
              fill
              sizes="(min-width: 1024px) 56rem, 100vw"
              className="object-cover"
              priority
            />
          </div>

          <aside role="note" className="bg-paper border-l-4 border-call p-5 text-ink-2 text-sm">
            <p>This guide is for informational purposes only and does not constitute professional plumbing, gas, or legal advice. Always consult a licensed professional for your specific situation.</p>
          </aside>

          <section className="content-section">
            <h2 className="text-2xl font-bold text-ink mb-3">Section 1: Gas Line Capacity – Why It Matters</h2>
            <p className="text-ink-2 mb-4">
              Gas lines are sized to deliver a specific volume of gas at a specific pressure. When a home’s gas demand exceeds the line’s capacity, appliances may not operate properly – and in extreme cases, the system can become unsafe.
            </p>
            <p className="text-ink-2 mb-4">
              This issue is not hypothetical in DFW. Multiple local plumbing sources report that the outdoor‑kitchen and pool‑heater boom in Keller and Southlake has pushed gas lines close to capacity in thousands of homes. One real example: a Keller home added a 24kW generator, a pool heater, and an outdoor kitchen. The existing 406 CFH line was already nearly maxed out by the generator alone, which required 306 CFH – before the other new appliances were even considered.
            </p>
            <p className="text-ink-2">
              Older homes in Keller and Southlake (pre‑1990) often still have black iron gas pipe with threaded connections – a material that can be more susceptible to corrosion and joint failure over time. For homeowners adding gas appliances, a professional load calculation is not just recommended – it is essential.
            </p>
          </section>

          <section className="content-section">
            <h2 className="text-2xl font-bold text-ink mb-3">Section 2: Gas Line Safety Steps for DFW Homeowners</h2>
            <p className="text-ink-2 mb-4">
              If you suspect a gas leak, the correct response is not to investigate or call a plumber first. The standard, universally recommended sequence is:
            </p>
            <ol className="list-decimal list-inside text-ink-2 space-y-3 mb-4">
              <li><strong>Evacuate immediately.</strong> Leave the home and take all occupants and pets with you. Do not stop to open windows or turn off appliances.</li>
              <li><strong>Do not create ignition sources.</strong> Do not flip light switches, use phones inside the home, operate garage door openers, or do anything that could create a spark.</li>
              <li><strong>Move to a safe distance.</strong> Stay at least 100 feet away from the home (sources recommend up to 350 feet in some cases – further is always safer).</li>
              <li><strong>Call 911 and/or the gas utility’s emergency line from outside</strong> – at a safe distance, using a phone away from the home.</li>
              <li><strong>Do not re‑enter the home</strong> until cleared by emergency responders or the gas utility’s authorized personnel.</li>
              <li><strong>Only after the emergency is fully resolved</strong> should a licensed plumber be contacted – and then only to repair or upgrade the gas system, not to respond to the active leak.</li>
            </ol>
            <p className="text-ink-2">
              This sequence is consistent with guidance from multiple independent sources, including university safety offices and gas utility emergency protocols.
            </p>
          </section>

          <section className="content-section">
            <h2 className="text-2xl font-bold text-ink mb-3">Section 3: Licensing and Permits</h2>
            <p className="text-ink-2 mb-4">
              In Texas, the <a href="https://tsbpe.texas.gov" target="_blank" rel="noopener noreferrer" className="text-accent underline">Texas State Board of Plumbing Examiners (TSBPE)</a> holds exclusive statewide authority to license plumbers. Any plumber performing fuel gas piping, line extensions, or appliance connections must hold a current, active Master or Journeyman Plumber license issued by TSBPE – the same license that covers general plumbing work. No separate &quot;gas-work endorsement&quot; is required for standard residential fuel gas installations (such as outdoor kitchens, pool heaters, or appliance connections); the standard plumbing license already covers this work.
            </p>
            <p className="text-ink-2 mb-4">
              Before any work begins, homeowners should confirm two things:
            </p>
            <ul className="list-disc list-inside text-ink-2 space-y-2 mb-4">
              <li>The plumber&apos;s license is active and current via the <a href="https://vo.licensing.hpc.texas.gov/datamart/selSearchType.do" target="_blank" rel="noopener noreferrer" className="text-accent underline">TSBPE public license search tool</a>.</li>
              <li>The local building department (Keller, Southlake, or the applicable city) has issued the required permit for the work.</li>
            </ul>
            <p className="text-ink-2">
              Municipalities issue permits, but they cannot license plumbers – only TSBPE can. Permits ensure the installation is inspected for safety and code compliance, and they are particularly important for gas line additions due to the inherent safety risks of improper sizing or connections.
            </p>
          </section>

          <section className="content-section">
            <h2 className="text-2xl font-bold text-ink mb-3">Section 4: What to Ask Before Adding Gas Appliances</h2>
            <p className="text-ink-2 mb-4">
              Before approving a gas appliance installation, homeowners should ask the following questions – and receive clear, verifiable answers:
            </p>
            <ul className="list-disc list-inside text-ink-2 space-y-2 mb-4">
              <li><strong>Has my gas line been sized correctly for this additional load?</strong> A professional load calculation (not just a visual inspection) is required to ensure the existing line can safely handle the new appliance.</li>
              <li><strong>Does this installation require a permit?</strong> If the answer is “no” for gas work, that is a red flag. Most municipalities require permits for any new or extended gas piping.</li>
              <li><strong>Is the contractor licensed to perform gas work in Texas?</strong> Confirm that the plumber holds a current, active Master or Journeyman license from TSBPE. You can verify this directly through TSBPE&apos;s public license search database.</li>
              <li><strong>What are the pressure test and inspection requirements?</strong> After installation, the system must be pressure‑tested to confirm there are no leaks. Ask whether this test is included in the quote, and whether the city inspector will sign off on the completed work.</li>
            </ul>
            <p className="text-ink-2">
              These questions help separate a safe, code‑compliant installation from one that may create long‑term safety or performance issues.
            </p>
          </section>

          <CombinedAnchor from="/guides/dfw-gas-line-safety" />

          <div className="mt-12 pt-6 border-t border-rule text-muted text-sm">
            <p><strong>Have a plumbing or gas emergency?</strong> PlumbingHands is a free referral service — call <a href="tel:+18443978298" className="font-bold text-accent underline">1-844-397-8298</a> to be connected with a local plumbing provider, day or night.</p>
          </div>

          <div className="mt-10">
            <InternalLinks
              extra={[
                { label: "How to Verify a Texas Plumber's License", href: "/guides/how-to-verify-a-texas-plumber-license" },
                { label: "Emergency Plumbing Services", href: "/services" },
                { label: "Free DFW Data Badges (Embeddable)", href: "/tools/dfw-data-badges" }
              ]}
            />
          </div>
        </article>
      </main>
    </>
  );
}
