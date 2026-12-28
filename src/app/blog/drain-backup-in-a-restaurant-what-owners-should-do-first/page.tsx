import Link from "next/link";
import Image from "next/image";
import { Metadata } from "next";
import { buildMetadata, truncateForMeta } from "@/lib/seo";
import TopicHubLinks, { TopicHubStrip } from "@/components/TopicHubLinks";
import PostedMaterialReviews from "@/components/PostedMaterialReviews";
import { DirectAnswer, EarlyReferralDisclosure, InternalLinks, OfficialSources, PathTable, SplitParagraphs } from "@/components/PageSections";
import { getTopicSources, sourcesHeading } from "@/data/externalSources";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd, articleSchema, breadcrumbSchema, webPageSchema, faqSchema, Byline } from "@/lib/schema";
import { CallButton } from "@/components/CallButton";
import { siteConfig } from "@/data/site";
import { AlertTriangle, Clock, ShieldAlert, FileWarning } from "lucide-react";
import LongtailWinners from "@/components/LongtailWinners";
import InBodyVisual from "@/components/InBodyVisual";

const path = "/blog/drain-backup-in-a-restaurant-what-owners-should-do-first";
const title = "Drain Backup in a Restaurant: What Owners Should Do First";
const description = truncateForMeta(
  "Restaurant drain backup in DFW? Stop the spread, check grease, drain flies and floor drains, and get matched for commercial emergency help."
);

const faqs = [
  {
    question: "Can a restaurant stay open during a drain backup?",
    answer: "It depends on which fixtures are affected and whether wastewater has reached food prep, storage, or customer-facing areas. If a health inspector or your local health department would consider the area contaminated, close that section (or the kitchen) until it is cleaned and the backup is resolved - continuing to operate through visible sewage or grease overflow is a health code risk, not a judgment call worth gambling on."
  },
  {
    question: "How often does a grease trap need to be cleaned in Dallas-Fort Worth?",
    answer: "Dallas requires grease traps to be fully emptied and cleaned by a licensed hauler at least every 90 days, or sooner if grease and solids reach 25% of the trap's capacity - whichever comes first. \n\nFort Worth follows a similar interval and also requires permits, inspections, and a minimum trap size (roughly 500 to 750 gallons depending on the establishment) at installation. Arlington sizes grease traps based on fixture count rather than a flat minimum. \n\nCheck with your specific city's water utilities or pretreatment program for the exact current rule, since intervals and paperwork requirements can vary by city and change over time."
  },
  {
    question: "What happens if a restaurant's grease trap backup reaches the sewer system?",
    answer: "Grease that escapes a trap and hardens inside city sewer lines is a leading cause of sanitary sewer overflows (SSOs), and DFW-area cities can issue fines - sometimes into the thousands of dollars - to the business responsible, on top of the cost of cleanup and any repair to your own plumbing. \n\nMaintenance records are also typically required to be kept on file (five years in both Dallas and Fort Worth), so a poorly documented trap can turn a single backup into a compliance problem during your next inspection."
  },
  {
    question: "Is a kitchen drain backup a plumber problem or a grease trap service problem?",
    answer: "It can be either, and the fix is different. A grease trap that is simply full needs pumping by a licensed liquid waste hauler, not a plumber. A backup caused by a cracked or misaligned trap, a blocked line between the kitchen and the trap, or a restriction further downstream in your main line is a plumbing problem. \n\nIf pumping the trap does not resolve a slow or backed-up drain, or if the backup keeps recurring shortly after a routine cleaning, that points toward a line or grade issue that a plumber needs to diagnose, not a grease volume issue."
  },
  {
    question: "Do enzyme or chemical drain treatments work instead of pumping a grease trap?",
    answer: "No - Fort Worth and Dallas both note that enzyme or chemical treatments are not an acceptable substitute for physically pumping and cleaning a grease trap under their code requirements, and relying on them can let a trap go over capacity without an obvious warning sign until a backup happens."
  },
  {
    question: "Will my business insurance cover a restaurant drain backup?",
    answer: "Many commercial property policies cover sudden water or sewage backup damage under a specific backup/overflow endorsement, but this is often an add-on rather than standard coverage, and policies frequently exclude damage caused by a lack of maintenance (like a neglected grease trap). Review your policy's sewer/drain backup endorsement and maintenance-exclusion language directly with your insurance agent before you assume a backup is covered."
  },
  {
    question: "Who provides emergency commercial plumbing for a restaurant kitchen backup?",
    answer: "Plumbing Hands connects Dallas-Fort Worth restaurants with commercial emergency plumbing providers for kitchen drain and grease-trap-adjacent line backups - the plumbing side of the problem (diagnosing whether it's a line blockage, a trap installation issue, or a main sewer problem, and clearing it), not the grease trap pumping itself, which is a licensed liquid waste hauler's job. Have your affected fixtures ready when you request service."
  },
  {
    question: "How do I get rid of drain flies in a restaurant kitchen?",
    answer: "Clean the breeding film, not just the air. Scrub the floor-drain grate and reachable pipe wall, flush with hot water, remove food debris, then use an enzyme drain cleaner as labelled for maintenance. If flies return quickly or drains run slow, the build-up is deeper in the line and needs a provider to clear it."
  },
  {
    question: "Are drain gnats and drain flies the same thing?",
    answer: "In most kitchens, yes — staff use \u201cdrain gnats\u201d for the same small flies that breed in drain film. The name matters less than the source: if they gather over one drain, that drain is holding organic build-up."
  },
  {
    question: "What do drain fly larvae in a floor drain mean?",
    answer: "Larvae mean the film inside the drain has been there long enough to breed in, so a quick rinse will not finish the job. Clean the grate and pipe wall properly, and if several drains are affected, have the line and grease trap checked rather than treating each drain separately."
  },
  {
    question: "Can I pour drain cleaner into a restaurant drain that is already backing up?",
    answer: "Avoid it. In standing water it can create a splash and fume risk for staff and may never reach the grease blockage causing the backup. Stop using the affected fixtures and request help instead; chemical treatment is maintenance for a draining line, not a fix for a backed-up one."
  }
];

// Lagging-4: accordion capped at 6 distinct topical FAQs. The generic
// insurance and who-provides questions (referral line already early on the
// page) and the drain-gnats near-duplicate of the drain-flies FAQ are
// pruned; schema and visible FAQs read this same array.
const visibleFaqs = faqs
  .filter(
    (faq) =>
      faq.question !== "Will my business insurance cover a restaurant drain backup?" &&
      faq.question !== "Who provides emergency commercial plumbing for a restaurant kitchen backup?" &&
      faq.question !== "Are drain gnats and drain flies the same thing?"
  )
  .slice(0, 6);

// Search-result title matches the top GSC query ("emergency commercial plumbing for restaurant
// kitchen backups", pos ~9). H1 stays `title`.
export const metadata: Metadata = buildMetadata({
  title: "Restaurant Drain Backup & Drain Flies: What DFW Owners Do First",
  description,
  path
});

export default function DrainBackupRestaurantPage() {
  return (
    <main className="page-shell">
      <JsonLd data={[
        webPageSchema(path, title, description),
        breadcrumbSchema([
          { name: "Guides", path: "/blog" },
          { name: title, path }
        ]),
        faqSchema(visibleFaqs)
      ]} />
      <JsonLd data={articleSchema(path, title, description)} />
      <Breadcrumbs items={[
        { label: "Guides", href: "/blog" },
        { label: "Restaurant Drain Backup", href: path }
      ]} />
      <h1 className="display-title mt-6 text-4xl font-bold leading-tight text-ink">{title}</h1>
      <Byline path={path} />
      <EarlyReferralDisclosure />

      <DirectAnswer>
        <p>
          A restaurant drain backup should be treated as urgent given health code, food safety, and service disruption risk. In the first few minutes: stop using any affected fixture (sink, floor drain, dishwasher, or toilet), keep staff and customers away from the area, document what you see with photos, and request a commercial emergency plumbing connection with details about which lines are affected and whether the backup involves the grease trap or a main line.
        </p>
      </DirectAnswer>
      <TopicHubStrip path={path} />

      <section className="content-section">
        <div className="overflow-hidden border border-rule">
          <Image
            src="/images/blog/restaurant-grease-trap-drain-backup-diagram.svg"
            alt="Restaurant drain backup diagram: the grease trap between the kitchen drain line and the sewer cleanout, what owners should check first"
            width={640}
            height={360}
            className="w-full"
          />
        </div>
      </section>

      <section className="content-section">
        <h2 className="text-2xl font-bold text-ink">The First 15 Minutes</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div className="p-4 border border-rule rounded-card bg-paper">
            <div className="flex items-start gap-3">
              <Clock className="h-5 w-5 text-ink-2 mt-0.5" />
              <div>
                <h3 className="font-semibold text-ink">Stop using affected fixtures</h3>
                <p className="text-sm text-ink-2">Every sink, floor drain, or dishwasher run adds more water to a line that is already backing up, and can push contaminated water further into the kitchen.</p>
              </div>
            </div>
          </div>
          <div className="p-4 border border-rule rounded-card bg-paper">
            <div className="flex items-start gap-3">
              <ShieldAlert className="h-5 w-5 text-ink-2 mt-0.5" />
              <div>
                <h3 className="font-semibold text-ink">Keep the area clear</h3>
                <p className="text-sm text-ink-2">Block off the affected section from staff and customers. Wastewater backup - especially anything touching a floor drain tied to the sewer side - is a contamination risk, not just a mess.</p>
              </div>
            </div>
          </div>
          <div className="p-4 border border-rule rounded-card bg-paper">
            <div className="flex items-start gap-3">
              <FileWarning className="h-5 w-5 text-ink-2 mt-0.5" />
              <div>
                <h3 className="font-semibold text-ink">Document before cleanup starts</h3>
                <p className="text-sm text-ink-2">Photos and a short written timeline (when it started, which fixtures, how far it spread) help with insurance, an inspector&apos;s questions, and giving a provider accurate information before dispatch.</p>
              </div>
            </div>
          </div>
          <div className="p-4 border border-rule rounded-card bg-paper">
            <div className="flex items-start gap-3">
              <AlertTriangle className="h-5 w-5 text-ink-2 mt-0.5" />
              <div>
                <h3 className="font-semibold text-ink">Decide if you need to close a section</h3>
                <p className="text-sm text-ink-2">If wastewater has reached food prep, storage, or a customer-facing area, that section should close until it is cleaned and the cause is resolved - this is a health code call, not just an operations one.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="content-section">
        <h2 className="text-2xl font-bold text-ink">Why Restaurant Drains Back Up Differently Than Home Drains</h2>
        <p className="mt-2">
          A home kitchen sink backup is usually a single clogged trap or branch line. A restaurant kitchen runs through a grease trap (also called a grease interceptor) first - a dedicated container that is supposed to let fats, oils, and grease (often shortened to FOG in city code documents) cool, separate, and stay out of the sewer line, while wastewater continues on to the main sewer connection. </p>
        <p className="mt-2">
          When a restaurant backs up, the cause is more often one of three things: the grease trap itself is full or near capacity, grease has hardened somewhere in the line between the kitchen and the trap, or - less commonly but more seriously - the main line past the trap has its own blockage or damage.
        </p>
        <p className="mt-2">
          That distinction matters because the fix is different. A full trap needs pumping by a licensed liquid waste hauler. A blocked line or a trap that is cracked, undersized, or installed at the wrong grade needs a plumber. Treating a recurring backup as &quot;just needs pumping&quot; when the real problem is a line issue means paying for cleanings that never actually fix the problem.
        </p>
      </section>

      <section className="content-section">
        <h2 className="text-2xl font-bold text-ink">DFW City Grease Trap Requirements (What We Could Verify)</h2>
        <div className="mt-4 space-y-4">
          <div>
            <h3 className="font-semibold">Dallas</h3>
            <p className="mt-1">Any commercial or institutional food service operation is required to have a grease trap. Dallas Water Utilities requires it to be fully emptied and cleaned by a licensed hauler at least every 90 days, or sooner if grease and sediment reach 25% of capacity, whichever comes first. Waste must go to a hauler licensed by both the Texas Commission on Environmental Quality (TCEQ) and Dallas Water Utilities.</p>
          </div>
          <div>
            <h3 className="font-semibold">Fort Worth</h3>
            <p className="mt-1">Follows a similar 90-day (or 25% capacity) cleaning interval, and additionally requires a permit, inspection, and a minimum trap size - roughly 500 to 750 gallons depending on the type of establishment - at installation. Maintenance records must be kept on file for five years.</p>
          </div>
          <div>
            <h3 className="font-semibold">Arlington</h3>
            <p className="mt-1">Sizes grease trap requirements based on the number and type of plumbing fixtures connected, and may require an undersized existing trap to be replaced. Neglected traps that contribute to a sanitary sewer overflow can carry city fines described as reaching into the thousands of dollars, on top of cleanup costs.</p>
          </div>
        </div>
        <p className="mt-3 text-sm text-ink-2">
          City ordinances change, and exact intervals, sizing tables, and fine amounts vary by city and over time - confirm current requirements directly with your city&apos;s water utilities or pretreatment program before relying on any specific number here.
        </p>
      </section>

      <section className="content-section">
        <h2 className="text-2xl font-bold text-ink">Grease Trap Backup vs. Main Sewer Line Backup: How to Tell</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div className="p-4 border border-rule rounded-card bg-paper">
            <h3 className="font-semibold text-ink">Points to a grease trap issue</h3>
            <ul className="mt-2 list-disc ml-5 space-y-1 text-sm text-ink">
              <li>Backup is limited to kitchen fixtures upstream of the trap</li>
              <li>Slow draining has been getting worse over days or weeks</li>
              <li>It has been longer than 90 days (or your city&apos;s interval) since the trap was last pumped</li>
              <li>Strong grease or sewer-gas odor near the trap access lid</li>
            </ul>
          </div>
          <div className="p-4 border border-rule rounded-card bg-paper">
            <h3 className="font-semibold text-ink">Points to a line or main sewer issue</h3>
            <ul className="mt-2 list-disc ml-5 space-y-1 text-sm text-ink">
              <li>Backup happened suddenly, not gradually</li>
              <li>Non-kitchen fixtures (restroom, floor drains elsewhere) are affected too</li>
              <li>The trap was recently pumped and the backup happened anyway</li>
              <li>Backup recurs again within days or weeks of a cleaning</li>
            </ul>
          </div>
        </div>
        <p className="mt-3">
          When it is unclear which side of the trap the problem is on, that is itself useful information to give a provider when you request emergency service - it helps them bring the right equipment (a camera inspection can usually confirm the cause) instead of guessing on-site.
        </p>
      </section>

      <section className="content-section">
        <h2 className="text-2xl font-bold text-ink">Drain flies around floor drains: the warning sign owners miss</h2>
        <p className="mt-3">A drain fly problem in a commercial kitchen is rarely just a pest problem. Those small, moth-like flies — plenty of staff call them drain gnats — breed in the slimy film that builds up inside floor drains, mop sinks and the pipe walls just below a grate.</p>
        <p className="mt-3">In a Dallas–Fort Worth restaurant running fryers through a long lunch and dinner service, that film is fed by grease, food fines and standing water that never quite dries out between close and open.</p>
        <p className="mt-3">If you are seeing drain flies hovering over one floor drain, look closer before you reach for a spray: lift the grate if it comes up safely, shine a light in, and check for drain fly larvae, the tiny worm-like stage living in that film.</p>
        <p className="mt-3">
          Larvae mean the drain has been holding organic build-up for a while, not just since yesterday. A single drain with flies usually points to local build-up in that branch. Flies at several drains, slow drainage across the kitchen, or a sour sewer smell near the grease trap points the other way — the line itself may be narrowing, and the flies are simply the first thing you noticed. </p>
        <p className="mt-3">
          That distinction matters, because surface cleaning fixes the first case and only hides the second.
        </p>
        <h3 className="mt-6 text-xl font-bold text-ink">How to get rid of drain flies without masking a bigger blockage</h3>
        <p className="mt-3">
          Start with the film, not the flies. Scrub the grate and the first stretch of pipe you can safely reach, flush the drain with hot water, and clear any food debris sitting in the basket or trap. An enzyme drain cleaner can then help break down the remaining organic layer in a slow, greasy kitchen drain, used exactly as its label directs and never mixed with other chemicals. </p>
        <p className="mt-3">
          Treat a harsh chemical drain cleaner differently: in a commercial line that is already backing up, it can sit in standing water, create a splash and fume risk for staff, and still leave the grease mass untouched further down the pipe. If flies return within days, drainage stays slow, or water rises in a floor drain when the dish pit empties, stop treating it as housekeeping. </p>
        <p className="mt-3">
          That pattern needs the line itself checked — PlumbingHands can match you with a provider for <Link href="/services/emergency-drain-cleaning" className="text-accent underline">emergency drain cleaning</Link>, and for a kitchen that cannot trade through a backup, <Link href="/services/commercial-emergency-plumbing" className="text-accent underline">commercial emergency plumbing</Link> is the faster route to request. Before you approve any work, it also helps to see how <Link href="/cost-guides/drain-cleaning-cost-dfw" className="text-accent underline">drain cleaning cost in DFW</Link> is usually built up, so the quote you are given makes sense line by line.
        </p>
        <h3 className="mt-6 text-xl font-bold text-ink">Tape test, biofilm scrub and the schedule inspectors expect</h3>
        <p className="mt-3">
          Confirm the breeding drain before treating anything: dry the rim, stretch clear tape sticky-side down across part of the opening overnight, and check for stuck adults in the morning. Repeat across floor drains, mop sink, dish area and grease trap access points, because one untreated drain reseeds the rest. </p>
        <p className="mt-3">Then remove the biofilm mechanically: lift the grate, scoop debris, stiff-brush the sump and pipe walls you can safely reach, flush hot, and only then use an enzyme product as labelled. Bleach and sprays flow over the film and leave larvae alive.</p>
        <p className="mt-3">Keep a simple log owners can show an inspector: daily grate debris cleared, weekly brush and enzyme treatment, grease trap pumped on its required schedule, and a line check when drainage slows across several drains. Flies plus backup together are not housekeeping; they are a line and sanitation problem. PlumbingHands is a referral service and does not carry out the work.</p>
      </section>

      <section className="content-section">
        <h2 className="text-2xl font-bold text-ink">Plumber, Grease Hauler, or Restoration Company First?</h2>
        <p className="mt-2">
          For a straightforward full trap, call your licensed grease hauler. For anything involving a suspected line blockage, damaged trap, or backup that a routine pumping did not fix, that is a plumbing call. </p>
        <p className="mt-2">
          If wastewater has already spread onto flooring, into walls, or under equipment, the plumbing side generally needs to be controlled first - stopping the source and clearing the line - before a water-restoration company can safely dry the space and check for hidden moisture. See our guide on <Link href="/blog/plumber-or-water-restoration-company-first" className="text-accent underline">who to call first after a leak or backup</Link> for more on that sequencing.
        </p>
      </section>

      <PathTable path={path} />

      <section className="content-section">
        <h2 className="text-2xl font-bold text-ink">Frequently Asked Questions</h2>
        <div className="mt-4 grid gap-3">
          {visibleFaqs.map((faq) => (
            <details key={faq.question} className="rounded-card border border-rule bg-paper p-4">
              <summary className="cursor-pointer font-bold text-ink">{faq.question}</summary>
              <SplitParagraphs className="mt-2 leading-7 text-ink-2" text={faq.answer} />
            </details>
          ))}
        </div>
      </section>

      <section className="content-section">
        <h2 className="text-2xl font-bold text-ink">Requesting Commercial Emergency Plumbing</h2>
        <p className="mt-2">
          When you request help, have the affected fixtures, how long the backup has been happening, and your last known grease trap cleaning date ready - it helps a provider triage whether this looks like a trap, line, or main sewer issue before they arrive.
        </p>
        <div className="mt-4">
          <CallButton location="blog-restaurant-drain-backup-bottom" label="Request Commercial Emergency Plumbing" pagePath={path} pageType="blog" service="commercial-emergency-plumbing" city={siteConfig.marketName} />
        </div>
      </section>

      <OfficialSources
        title={sourcesHeading(title)}
        intro="These official sources back up the guidance above. Use them to check a plumber's Texas license, see what a typical Texas home policy covers, or read more on the problem before you approve work."
        links={getTopicSources(`${title} sewer drain`)}
      />
      <InBodyVisual path={path} />
          <LongtailWinners path={path} />
          <TopicHubLinks path={path} />
      <PostedMaterialReviews articlePath={path} />
      <InternalLinks extra={[
        { label: "Commercial Emergency Plumbing", href: "/services/commercial-emergency-plumbing" },
        { label: "Same-Day Emergency Drain Service", href: "/services/emergency-drain-cleaning" },
        { label: "Main Sewer Line Clog", href: "/services/main-sewer-line-clog" },
        { label: "Plumber or Restoration Company First?", href: "/blog/plumber-or-water-restoration-company-first" },
      ]} />
    </main>
  );
}
