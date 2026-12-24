import Link from "next/link";
import type { ReactNode } from "react";
import { CheckCircle2 } from "lucide-react";
import { FAQ } from "@/data/faqs";
import type { SourceLink } from "@/data/externalSources";
import { internalLinkGroups } from "@/data/internalLinks";
import type { PageEnhancement } from "@/data/pageEnhancements";
import { siteConfig } from "@/data/site";
import { contextualInterlinks, lowRankDepth } from "@/data/lowRankPremium";

// Bold run-in that restates the page topic at the start of an intro paragraph.
// NOTE (design.md): templates no longer render LeadIn — the H1 echo is a gate 69
// fix; the intro paragraph starts with its own sentence. Kept exported so no
// import breaks while templates are migrated.
export function LeadIn({ topic }: { topic: string }) {
  const text = topic.trim();
  const end = /[?.!]$/.test(text) ? "" : ".";
  return (
    <>
      <strong className="font-bold text-ink">
        {text}
        {end}
      </strong>{" "}
    </>
  );
}

// Outbound citation section: official / authoritative sources for the page topic.
export function OfficialSources({ title, intro, links }: { title: string; intro?: string; links: SourceLink[] }) {
  if (!links.length) return null;
  return (
    <section className="content-section">
      <h2 className="text-2xl font-bold text-ink">{title}</h2>
      {intro ? <SplitParagraphs className="mt-3 leading-7 text-ink-2" text={intro} /> : null}
      <ul className="mt-4 grid gap-3 md:grid-cols-2">
        {links.map((link) => (
          <li key={link.href} className="rounded-card border border-rule bg-paper p-4">
            <a href={link.href} target="_blank" rel="noopener noreferrer" className="font-bold text-accent underline hover:text-ink">
              {link.label}
            </a>
            {link.note ? <p className="mt-1 text-sm leading-6 text-ink-2">{link.note}</p> : null}
          </li>
        ))}
      </ul>
    </section>
  );
}

export function DirectAnswer({ children }: { children: ReactNode }) {
  return (
    <section className="rounded-card border border-rule bg-paper-3 p-5">
      <p className="text-sm font-bold text-accent">Quick answer</p>
      <div className="mt-2 text-lg font-semibold leading-7 text-ink">{children}</div>
    </section>
  );
}

export function EmergencySteps({ steps }: { steps: string[] }) {
  return (
    <section className="content-section">
      <h2 className="text-2xl font-bold text-ink">What to do now</h2>
      <ol className="mt-4 grid gap-3 md:grid-cols-2">
        {steps.map((step, index) => (
          <li key={step} className="rounded-card border border-rule bg-paper p-4">
            <span className="text-sm font-bold text-accent">Step {index + 1}</span>
            <p className="mt-1 font-semibold text-ink">{step}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function CostFactors({ factors }: { factors: string[] }) {
  return (
    <section className="content-section">
      <h2 className="text-2xl font-bold text-ink">Cost factors</h2>
      <p className="mt-3 text-ink-2">Pricing should be confirmed directly with the matched provider before work starts. Common factors include:</p>
      <ul className="mt-4 grid gap-2 sm:grid-cols-2">
        {factors.map((factor) => (
          <li key={factor} className="flex gap-2 rounded-card bg-paper p-3 text-sm font-semibold text-ink-2">
            <CheckCircle2 className="mt-0.5 h-4 w-4 flex-none text-accent" aria-hidden="true" />
            {factor}
          </li>
        ))}
      </ul>
    </section>
  );
}

export function InfoListSection({
  title,
  intro,
  items
}: {
  title: string;
  intro?: string;
  items: string[];
}) {
  return (
    <section className="content-section">
      <h2 className="text-2xl font-bold text-ink">{title}</h2>
      {intro ? <SplitParagraphs className="mt-3 leading-7 text-ink-2" text={intro} /> : null}
      <ul className="mt-4 grid gap-3 md:grid-cols-2">
        {items.map((item) => (
          <li key={item} className="rounded-card border border-rule bg-paper p-4 font-semibold leading-6 text-ink-2">
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}

export function LocalGuidance({ cityName = "Dallas-Fort Worth" }: { cityName?: string }) {
  return (
    <section className="content-section">
      <p className="leading-7 text-ink-2">
        This page is written for homeowners and property managers in {cityName}. {siteConfig.serviceStatement} Availability, pricing,
        credentials, and arrival details should be confirmed directly with the matched provider.
      </p>
    </section>
  );
}

export function EnhancementSections({ enhancement }: { enhancement?: PageEnhancement }) {
  if (!enhancement) return null;

  return (
    <>
      <InfoListSection
        title={enhancement.decisionTitle}
        intro={enhancement.decisionIntro}
        items={enhancement.decisionItems}
      />
      <InfoListSection
        title={enhancement.providerTitle}
        items={enhancement.providerItems}
      />
      <InfoListSection
        title={enhancement.safetyTitle}
        items={enhancement.safetyItems}
      />
      {enhancement.preventionItems?.length ? (
        <InfoListSection
          title={enhancement.preventionTitle || "How to reduce repeat risk"}
          items={enhancement.preventionItems}
        />
      ) : null}
    </>
  );
}

export function FAQBlock({ faqs, title = "Frequently asked questions" }: { faqs: FAQ[]; title?: string }) {
  return (
    <section className="content-section">
      <h2 className="text-2xl font-bold text-ink">{title}</h2>
      <div className="mt-4 grid gap-3">
        {faqs.map((faq) => (
          <details key={faq.question} className="rounded-card border border-rule bg-paper p-4">
            <summary className="cursor-pointer font-bold text-ink">{faq.question}</summary>
            <SplitParagraphs className="mt-2 leading-7 text-ink-2" text={faq.answer} />
          </details>
        ))}
      </div>
    </section>
  );
}

export function InternalLinks({ extra = [] }: { extra?: { label: string; href: string }[] }) {
  const seen = new Set<string>();
  const links = [...extra, ...internalLinkGroups]
    .filter((link) => {
      if (seen.has(link.href)) return false;
      seen.add(link.href);
      return true;
    })
    .slice(0, 8);
  return (
    <section className="content-section">
      <h2 className="text-2xl font-bold text-ink">Related emergency plumbing resources</h2>
      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {links.map((link) => (
          <Link key={link.href} href={link.href} className="rounded-card border border-rule bg-paper p-4 font-bold text-ink transition-colors hover:border-accent">
            {link.label}
          </Link>
        ))}
      </div>
    </section>
  );
}

// Low-rank premium (16 Dec 2026): in-body depth prose + contextual sentence
// links for owning/source pages. Rendered inside page body, never footer/card.
// SERP11 visual fix: depth data ships single paragraphs up to ~1,200 words.
// Split at sentence boundaries into <=~75-word paragraphs, preserving links.
function splitDepthParagraph(paragraph: { text: string; href?: string }[]) {
  const chunks: { text: string; href?: string }[][] = [];
  let current: { text: string; href?: string }[] = [];
  let words = 0;
  for (const segment of paragraph) {
    const parts = segment.href ? [segment.text] : segment.text.split(/(?<=[.!?])\s+/);
    for (const part of parts) {
      if (!part) continue;
      const count = part.split(/\s+/).filter(Boolean).length;
      if (words > 0 && words + count > 75) { chunks.push(current); current = []; words = 0; }
      current.push(segment.href ? { text: part, href: segment.href } : { text: (current.length ? " " : "") + part });
      words += count;
    }
  }
  if (current.length) chunks.push(current);
  return chunks.length ? chunks : [paragraph];
}

export function LowRankDepth({ path }: { path: string }) {
  const depth = lowRankDepth[path];
  if (!depth) return null;
  return (
    <section className="content-section">
      <h2 className="text-2xl font-bold text-ink">{depth.title}</h2>
      {depth.sections.map((section, si) => (
        <div key={si}>
          {section.heading ? <h3 className="mt-6 text-xl font-bold text-ink">{section.heading}</h3> : null}
          {section.paragraphs.flatMap((paragraph) => splitDepthParagraph(paragraph)).map((paragraph, pi) => (
            <p key={pi} className="mt-3 max-w-prose leading-7 text-ink-2">
              {paragraph.map((segment, gi) =>
                segment.href ? (
                  <Link key={gi} className="font-bold text-accent underline" href={segment.href}>{segment.text}</Link>
                ) : (
                  <span key={gi}>{segment.text}</span>
                )
              )}
            </p>
          ))}
        </div>
      ))}
    </section>
  );
}

export function ContextualInterlinks({ path }: { path: string }) {
  const links = contextualInterlinks[path];
  if (!links?.length) return null;
  return (
    <section className="content-section">
      {links.map((link) => (
        <p key={link.href + link.anchor} className="mt-3 leading-7 text-ink-2">
          {link.prefix}
          <Link className="font-bold text-accent underline" href={link.href}>{link.anchor}</Link>
          .
        </p>
      ))}
    </section>
  );
}

// SERP11 round 2: plain-text paragraphs (service seoIntro/costDiscussion and
// similar data fields) ship as single blocks up to ~584 words. Split at
// sentence boundaries into <=~75-word paragraphs, same rule as LowRankDepth.
export function SplitParagraphs({ text, className = "mt-3 max-w-prose leading-7 text-ink-2" }: { text: string; className?: string }) {
  const chunks: string[] = [];
  let current = "";
  let words = 0;
  for (const sentence of text.split(/(?<=[.!?])\s+/)) {
    if (!sentence) continue;
    const count = sentence.split(/\s+/).filter(Boolean).length;
    if (words > 0 && words + count > 75) { chunks.push(current); current = ""; words = 0; }
    current = current ? current + " " + sentence : sentence;
    words += count;
  }
  if (current) chunks.push(current);
  return <>{chunks.map((chunk, i) => <p key={i} className={className}>{chunk}</p>)}</>;
}

// Early referral disclosure: trust statement inside the first screen, not
// buried at word 700-1,900. Referral only; no licence/review/price claim.
export function EarlyReferralDisclosure() {
  return (
    <p className="mt-4 max-w-prose rounded-card border border-rule bg-paper p-4 text-sm leading-6 text-ink-2">
      <strong className="text-ink">How PlumbingHands works:</strong> this is a free referral service, not a plumbing
      company. We connect you with independent local providers; confirm the provider&apos;s Texas licence, written
      price, and arrival window directly before work starts. Call {siteConfig.phoneDisplay}.
    </p>
  );
}

// Decision tables keyed by path: scannable comparison instead of prose walls.
// Facts only; no invented prices, licences, reviews, or arrival times.
const pathTables: Record<string, { title: string; head: string[]; rows: string[][] }> = {
  "/blog/sewer-camera-inspection-cost-dallas-fort-worth-what-it-finds": {
    title: "Camera findings: what each one usually means next",
    head: ["Finding", "What it points to", "Ask before digging"],
    rows: [
      ["Roots at a joint", "Joint gap or offset letting roots in", "Which joint, what depth, spot repair or full line?"],
      ["Standing water / belly", "Low section holding water and solids", "How long is the belly and does it explain the backups?"],
      ["Offset or cracked pipe", "Soil movement, age, or clay joint failure", "Can it be lined, or is excavation the only route?"],
      ["Clean, round pipe", "Blockage was soft (grease, wipes, scale)", "Is clearing plus prevention enough for now?"],
    ],
  },
  "/blog/bathtub-backing-up-when-toilet-flushes-what-causes-it": {
    title: "Branch line or main line? Read the pattern",
    head: ["Pattern", "Likely level", "First move"],
    rows: [
      ["Only the tub drains slowly", "Tub branch / trap", "Clear the tub drain and overflow path first"],
      ["Tub gurgles when toilet flushes", "Shared branch vent or partial blockage", "Check other fixtures on the same branch"],
      ["Tub, toilet and sink react together", "Shared line or main sewer", "Stop adding water; main-line diagnosis first"],
      ["Sewage smell at several drains", "Main line or vent problem", "Treat as urgent; do not keep flushing"],
    ],
  },
  "/blog/shower-water-suddenly-scalding-or-freezing-what-it-means": {
    title: "Scalding swing: which part is failing?",
    head: ["Symptom", "Common cause", "Check"],
    rows: [
      ["Scalding when a toilet flushes", "Pressure-balance or thermostatic cartridge worn", "Valve type and cartridge age"],
      ["Sudden cold, then recovery", "Water heater capacity or dip tube issue", "Heater age and recovery behaviour"],
      ["Only one shower swings", "That shower valve, not the heater", "Compare a second shower before replacing parts"],
      ["Every fixture swings", "Heater, mixing valve, or pressure problem", "Whole-home pressure and heater outlet setting"],
    ],
  },
  "/blog/drain-backup-in-a-restaurant-what-owners-should-do-first": {
    title: "Grease trap, branch line, or main sewer?",
    head: ["Sign", "Points to", "Owner action"],
    rows: [
      ["Slow kitchen drains, drain flies", "Grease build-up / trap due for cleaning", "Check last cleaning date and trap level"],
      ["One fixture backs up only", "Branch line blockage", "Stop that fixture; clear the branch"],
      ["Floor drains rise together", "Main line or sewer side", "Close affected area; urgent provider call"],
      ["Backup after heavy rain", "Surcharged municipal main possible", "Document timing; ask provider to confirm level"],
    ],
  },
  "/cities/fort-worth": {
    title: "Fort Worth home type: what to check first",
    head: ["Home type", "Watch first", "Tell the provider"],
    rows: [
      ["Historic pier-and-beam", "Under-floor supply and drain runs, freeze exposure", "Access point and any prior repipe"],
      ["Older slab construction", "Under-slab leaks, clay sewer joints, tree roots", "Meter movement and backup history"],
      ["Newer slab build", "Water heater, pressure, fixture valves", "Build year and heater age"],
      ["Any home, sewage backup", "Main line level before fixture level", "Which fixtures react together"],
    ],
  },
  "/services/24-hour-emergency-plumber": {
    title: "Call now or wait until morning?",
    head: ["Situation", "Timing", "While you wait"],
    rows: [
      ["Active leak you cannot stop", "Now", "Shut off main water; move valuables"],
      ["Sewage backing into the home", "Now", "Stop flushing and running water"],
      ["No water to the whole home", "Now", "Check meter and main shutoff position"],
      ["Single slow drain, no backup", "Usually morning", "Avoid chemicals; note which fixture"],
    ],
  },
  "/services/sink-and-shower-drain-backup": {
    title: "Sink and shower together: where is the blockage?",
    head: ["Pattern", "Likely level", "First move"],
    rows: [
      ["One sink slow only", "Trap or branch", "Clean trap and pop-up assembly"],
      ["Sink and shower back up together", "Shared branch line", "Stop both; branch clearing, not plunging one"],
      ["Toilet also gurgles or rises", "Main sewer line", "Stop water use; main-line diagnosis"],
      ["Backup only after laundry runs", "Shared line capacity / partial blockage", "Note timing for the provider"],
    ],
  },
  "/guides/dfw-polybutylene-pipe-replacement": {
    title: "Spot repair or full repipe? Compare the scope",
    head: ["Route", "Covers", "Ask in writing"],
    rows: [
      ["Spot repair", "One failed section or fitting", "What condition is the remaining pipe in?"],
      ["Partial repipe", "One run, floor, or attic section", "Which fixtures and fittings stay original?"],
      ["Full repipe", "Supply system end to end", "Material, fixture count, patching, permit, warranty"],
      ["Wait and monitor", "No leak yet, markings confirmed", "Insurance and resale position in writing"],
    ],
  },
  "/guides/dfw-emergency-plumbing-costs": {
    title: "Quote lines to compare before you approve",
    head: ["Line", "Confirm", "Red flag"],
    rows: [
      ["Call-out / diagnosis", "Credited toward repair or separate?", "Total given before diagnosis"],
      ["Repair scope", "Parts, labour, access and patching itemised", "One lump sum with no scope"],
      ["After-hours terms", "What changes at night or weekends?", "Arrival promised before dispatch is confirmed"],
      ["Warranty and licence", "Provider licence number and warranty in writing", "Licence or warranty refused in writing"],
    ],
  },
  "/guides/dfw-water-shutoff-freeze-checklist": {
    title: "Which shutoff, and when?",
    head: ["Valve", "Use it when", "Before a freeze"],
    rows: [
      ["Main house shutoff", "Burst pipe or whole-home leak", "Find, test, photograph its location"],
      ["Fixture shutoff", "One sink, toilet, or heater leak", "Turn each gently; note stiff valves"],
      ["Water heater shutoff", "Heater leak or burst nearby", "Know gas/electric shutoff too"],
      ["Hose bib / sprinkler isolation", "Exterior freeze protection", "Drain and insulate exposed runs"],
    ],
  },
};

export function PathTable({ path }: { path: string }) {
  const table = pathTables[path];
  if (!table) return null;
  return (
    <section className="content-section">
      <h2 className="text-2xl font-bold text-ink">{table.title}</h2>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[36rem] border-collapse text-left text-sm leading-6 text-ink-2">
          <thead>
            <tr>{table.head.map((h) => <th key={h} className="border border-rule bg-paper p-3 font-bold text-ink">{h}</th>)}</tr>
          </thead>
          <tbody>
            {table.rows.map((row) => (
              <tr key={row[0]}>{row.map((cell, i) => <td key={i} className="border border-rule p-3">{cell}</td>)}</tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
