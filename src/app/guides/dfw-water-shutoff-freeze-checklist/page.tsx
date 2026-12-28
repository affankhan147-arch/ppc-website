import Link from "next/link";
import Image from "next/image";
import { buildMetadata, truncateForMeta } from "@/lib/seo";
import {
  JsonLd,
  breadcrumbSchema,
  webPageSchema,
  Byline,
  AuthorBox,
  articleSchema,
  faqSchema,
} from "@/lib/schema";
import TopicHubLinks, { TopicHubStrip } from "@/components/TopicHubLinks";
import InBodyVisual from "@/components/InBodyVisual";
import LongtailWinners from "@/components/LongtailWinners";
import PostedMaterialReviews from "@/components/PostedMaterialReviews";
import { ContextualInterlinks, InternalLinks, PathTable, SplitParagraphs } from "@/components/PageSections";
import { CallButton } from "@/components/CallButton";
import { getArticleImage } from "@/lib/articleImages";

const path = "/guides/dfw-water-shutoff-freeze-checklist";
const title = "DFW Water Shutoff & Freeze Checklist for Homeowners";
const description =
  "Find, test, and photograph your main water shutoff before a Dallas-Fort Worth freeze: private cut-off locations, fixture valves, hose bibs, attic pipes, condo and landlord steps, and what to do if a pipe bursts.";

export const metadata = buildMetadata({
  title,
  description: truncateForMeta(description),
  path,
});

const faqs = [
  {
    question: "Where is the main water shutoff valve in a Dallas-Fort Worth home?",
    answer:
      "Dallas Water Utilities says the private shut-off valve is frequently near an outside faucet and close to the house. Homes with in-ground irrigation may have it near the irrigation valves, often near the property line, and older homes may have a buried valve with a small L-shaped iron handle. In Fort Worth, the resident-side gate valve in the meter box is also a shutoff point. \n\nGarage, utility closet, and water-heater locations are common indoor patterns, so check those too and test whichever valve you find.",
  },
  {
    question: "How do I test my water shutoff valve before a freeze?",
    answer:
      "Turn the valve fully closed, open a faucet, and confirm the flow stops. Then turn the valve back on and check for leaks around the stem. Note any stiffness or corrosion. If the valve is seized, will not close fully, or leaks when operated, do not force it: have an independent licensed plumber service or replace it before winter, while it is still a planned job instead of an emergency.",
  },
  {
    question: "Should I drip faucets during a hard freeze in DFW?",
    answer:
      "Yes. Dallas guidance for subfreezing weather is to let hot and cold water drip slowly from inside faucets during a hard freeze and to open cabinet doors under sinks on outside walls so warm room air reaches the pipes. Drip the lines that run through attics, garages, crawl spaces, or exterior walls first, because those are the runs that freeze earliest in a North Texas cold snap.",
  },
  {
    question: "What should I do first if a pipe bursts?",
    answer:
      "Shut off the water at the closest valve first, then at the main shutoff if needed. Keep people away from wet electrics, open a low faucet to relieve pressure, photograph the damage before cleanup, and then call for help. \n\nNever thaw a frozen pipe with an open flame or torch. If you need a provider, confirm the business name, the responsible master plumber's Texas license, the price in writing, and the arrival plan directly with that provider.",
  },
  {
    question: "Is PlumbingHands a plumbing company?",
    answer:
      "No. PlumbingHands is a referral service, not a plumbing company. It does not do plumbing work, employ the plumbers who respond, or set their prices. Callers on 1-844-397-8298 are connected with independent local providers, and the homeowner confirms license, price in writing, and arrival directly with the provider before work begins.",
  },
];

export default function ShutoffFreezeChecklistPage() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema(path, title, description, {
            dateModified: "2026-12-18",
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Guides", path: "/guides" },
            { name: "DFW Water Shutoff & Freeze Checklist", path },
          ]),
          faqSchema(faqs, path),
        ]}
      />
      <JsonLd
        data={articleSchema(path, title, description, {
          citations: [
            "https://dallascityhall.com/departments/waterutilities/Water%20Bill%20Insert/24_25%20Inserts/02%20-%20NOV/FINAL_DWU_WinterPrep24_Digital.pdf",
            "https://www.fortworthtexas.gov/departments/water/education/frozen-pipes",
            "https://tsbpe.texas.gov/wp-content/uploads/documents/TSBPE_HowTo_PublicLicenseSearch.pdf",
            "https://www.tdi.texas.gov/blog/does-insurance-cover-water-damage-caused-by-burst-pipes.html",
          ],
        })}
      />

      <main className="page-shell">
        <article className="max-w-4xl mx-auto">
          <h1 className="display-title font-bold text-ink">
            DFW Water Shutoff &amp; Freeze Checklist:{" "}
            <span className="text-call">
              Find It, Test It, Photograph It Before the First Hard Freeze
            </span>
          </h1>
          <Byline path={path} />

          <aside
            role="note"
            className="mt-6 bg-paper border-l-4 border-call p-5 text-ink-2 text-sm"
          >
            <p>
              <strong>Referral disclosure:</strong> PlumbingHands is a referral
              service, not a plumbing company. It does not do plumbing work,
              employ responding plumbers, or set their prices. Callers on{" "}
              <a
                href="tel:+18443978298"
                className="font-bold text-accent underline"
              >
                1-844-397-8298
              </a>{" "}
              are connected with independent providers; confirm the business
              name, Texas license, price in writing, and arrival directly with
              the provider. Read the full{" "}
              <Link href="/disclosure" className="text-accent underline">
                provider-connection disclosure
              </Link>{" "}
              and{" "}
              <Link href="/about" className="text-accent underline">
                how PlumbingHands works
              </Link>
              .
            </p>
          </aside>

          <p className="lead mt-6">
            Before a freeze, every adult in the home should know where the
            private main shutoff is, that it actually turns, and where the
            fixture shutoffs are. Photograph all of it. That ten-minute job is
            the difference between a contained leak and a flooded room,
            because in Dallas-Fort Worth the damage from a burst pipe is set
            by how fast the water stops, not by how fast anyone arrives.
          </p>
          <TopicHubStrip path={path} />
          <InBodyVisual path={path} />

          <div className="mt-6">
            <CallButton location="guide-dfw-shutoff-freeze-checklist-top" />
          </div>

          <div className="photo-frame relative mt-6 h-64 w-full sm:h-80">
            <Image
              src={getArticleImage(undefined, 285)}
              alt="Exposed water pipe running through a concrete wall, the kind of uninsulated run to wrap before a freeze"
              fill
              sizes="(min-width: 1024px) 56rem, 100vw"
              className="object-cover"
              priority
            />
          </div>

          <section className="content-section">
            <h2 className="text-2xl font-bold text-ink mb-3">
              Quick answer: the checklist in one pass
            </h2>
            <ul className="list-disc list-inside text-ink-2 space-y-2 mb-4">
              <li>Find the private main shutoff and test that it stops the flow.</li>
              <li>Label and photograph the main valve and every fixture valve.</li>
              <li>Wrap exposed pipes outside and in unheated areas, including the attic.</li>
              <li>Disconnect and drain garden hoses; insulate outdoor faucets.</li>
              <li>Cover pier-and-beam foundation vents; check the sprinkler freeze sensor.</li>
              <li>During a hard freeze, open cabinets on outside walls and drip hot and cold slowly.</li>
              <li>Write down the HOA, landlord, or building after-hours number before you need it.</li>
            </ul>
            <p className="text-ink-2 mb-4">
              DFW homes are built for mild winters, so pipe runs through
              attics, garages, crawl spaces, and exterior walls are often the
              least protected part of the house. Our{" "}
              <Link
                href="/guides/dfw-burst-pipes"
                className="text-accent underline"
              >
                burst pipes in DFW guide
              </Link>{" "}
              explains why those runs split and what Winter Storm Uri showed,
              and the{" "}
              <Link
                href="/guides/dfw-freeze-history"
                className="text-accent underline"
              >
                DFW freeze history data
              </Link>{" "}
              shows how often the metroplex actually drops below freezing.
            </p>
            <p className="text-ink-2 mb-4">
              This page is the practical companion: the shutoff and freeze
              routine itself, drawn from Dallas and Fort Worth city guidance.
            </p>
          </section>

          <section className="content-section">
            <h2 className="text-2xl font-bold text-ink mb-3">
              1. Find your shutoff: Dallas and Fort Worth patterns
            </h2>
            <p className="text-ink-2 mb-4">Dallas Water Utilities tells homeowners to learn where the private cut-off valve is and how to operate it before freezing weather. In Dallas, that valve is frequently near an outside faucet and close to the house. If the home has an in-ground irrigation system, the private shutoff may instead sit near the irrigation valves, often near the property line.</p>
        <p className="text-ink-2 mb-4">Older Dallas homes may have the valve buried in the ground, marked by a quarter-inch piece of iron bent at ninety degrees, like an upside-down L; turning that handle perpendicular to the pipe stops the flow to the home.</p>
            <p className="text-ink-2 mb-4">In Fort Worth, city guidance points to the gate valve on the resident&apos;s side of the meter box, and reminds homeowners to keep the meter-box lid in place so the meter itself does not freeze. Many DFW homes of either pattern also have an indoor main valve in a garage, utility closet, or near the water heater.</p>
        <p className="text-ink-2 mb-4">Walk all three patterns (front of house, meter box, indoor utility space) until one valve proves itself by stopping the water at a faucet. A valve you have only looked at is not a shutoff you can count on.</p>
            <p className="text-ink-2 mb-4">
              If water is actively leaking and you cannot find or operate the
              private valve, Dallas residents can call 311 for emergency help
              turning water off or on, and Fort Worth residents can call the
              water utility emergency line, 817-392-4477, option 1, for a
              crew to shut the valve feeding the home. Those are city
              numbers for the city side of the system; the private plumbing
              inside the home remains the homeowner&apos;s responsibility.
            </p>
          </section>

          <section className="content-section">
            <h2 className="text-2xl font-bold text-ink mb-3">
              2. Test it now, not during a burst
            </h2>
            <p className="text-ink-2 mb-4">
              Turn the valve fully closed, open a faucet, and watch the flow
              stop. Turn it back on and check the valve stem and the pipe
              around it for weeping. Note stiffness, corrosion, or a handle
              that spins without closing: each one means the valve may fail
              you in the only minute it matters. </p>
            <p className="text-ink-2 mb-4">
              Do not force a seized valve
              with a cheater bar, because snapping a corroded stem turns a
              planned replacement into an open pipe. Book an independent
              licensed plumber to service or replace a doubtful valve before
              winter instead. Our guide on what to do when a{" "}
              <Link
                href="/blog/water-shutoff-valve-will-not-close"
                className="text-accent underline"
              >
                water shutoff valve will not close
              </Link>{" "}
              covers the emergency version of that problem.
            </p>
            <p className="text-ink-2 mb-4">
              Then label the valve with a tag or tape, photograph it with a
              landmark in frame (the hose bib, the meter box, the garage
              corner), and send the photo to everyone who sleeps in the
              house. Fort Worth&apos;s guidance makes the same point in one
              line: make sure everyone in the household knows where the main
              shut-off is, and check the valve now to make sure it works.
            </p>
          </section>

          <section className="content-section">
            <h2 className="text-2xl font-bold text-ink mb-3">
              3. Fixture shutoffs: the valves that buy you time
            </h2>
            <p className="text-ink-2 mb-4">
              The main valve stops everything, but the closest valve stops
              the leak fastest and keeps the rest of the house usable. Find
              and test the angle stops under every sink, the valve behind
              each toilet, the washing-machine valves, and the cold-water
              inlet valve on the water heater.
            </p>
            <p className="text-ink-2 mb-4">
              Label each one, photograph it,
              and clear whatever is stored in front of it; a shutoff behind
              three paint cans and a toolbox is not reachable at 2 a.m. with
              water on the floor. If a fixture valve is corroded or will not
              close, add it to the same pre-winter list as a doubtful main
              valve, and see our{" "}
              <Link
                href="/blog/frozen-pipes-dallas-fort-worth-prevention-before-the-next-freeze"
                className="text-accent underline"
              >
                frozen pipe prevention guide for Dallas-Fort Worth
              </Link>{" "}
              for the seasonal routine around these valves.
            </p>
          </section>

          <section className="content-section">
            <h2 className="text-2xl font-bold text-ink mb-3">
              4. Freeze prep, step by step
            </h2>
            <ul className="list-disc list-inside text-ink-2 space-y-2 mb-4">
              <li>
                <strong>Wrap exposed pipes</strong> outside and in unheated
                areas, including the attic, crawl space, and garage walls.
                Both Dallas and Fort Worth put attic and crawl-space runs at
                the top of the list.
              </li>
              <li>
                <strong>Disconnect and drain garden hoses</strong> from
                outside faucets, then insulate the faucets with hard foam
                covers or cloth. A connected hose traps water in the faucet
                body, which is how hose bibs split.
              </li>
              <li>
                <strong>Cover pier-and-beam vents</strong> around the
                foundation so cold air does not wash over under-floor pipes.
              </li>
              <li>
                <strong>Check the sprinkler rain and freeze sensor.</strong>{" "}
                Dallas requires one by ordinance; it stops the irrigation
                controller from running when temperatures drop below
                freezing. If yours does not work, switch the controller off
                for the freeze.
              </li>
              <li>
                <strong>During a hard freeze,</strong> open cabinet doors
                under sinks on outside walls and let hot and cold water drip
                slowly from inside faucets, per Dallas guidance.
              </li>
              <li>
                <strong>If the home will sit unoccupied for several days,</strong>{" "}
                Dallas guidance is to turn the water off at the private
                shutoff and drain the outside faucets. Keep the heat on in
                any home that still has water in its pipes.
              </li>
            </ul>
            <p className="text-ink-2 mb-4">
              Watch the forecast rather than the calendar: our free{" "}
              <Link
                href="/tools/freeze-watch-widget"
                className="text-accent underline"
              >
                DFW Freeze Watch widget
              </Link>{" "}
              tracks the National Weather Service overnight low and flags
              freeze risk, so the drip-and-cabinet routine starts on the
              right night instead of a week early or a night late.
            </p>
          </section>

          <section className="content-section">
            <h2 className="text-2xl font-bold text-ink mb-3">
              5. Condos, townhomes, and HOAs: who owns which valve?
            </h2>
            <p className="text-ink-2 mb-4">
              In a condo or townhome, the valve that matters may not be
              yours to turn. Before winter, ask the HOA or building manager
              four questions and get the answers in writing: Is there a unit
              shutoff, or only a building riser shutoff? Who maintains the
              common plumbing and who maintains the pipes inside the unit?
            </p>
            <p className="text-ink-2 mb-4">
              Where does the master insurance policy end and the unit policy
              begin for water damage? And who answers after hours when a
              pipe breaks at night? Owners in older Uptown, Oak Lawn, and
              East Dallas buildings learn this split during a flood more
              often than before one; a five-minute email in November is the
              cheap version. Keep the after-hours number with the shutoff
              photo on your phone.
            </p>
          </section>

          <section className="content-section">
            <h2 className="text-2xl font-bold text-ink mb-3">
              6. Landlords and tenants: the move-in shutoff card
            </h2>
            <p className="text-ink-2 mb-4">
              Show the tenant the main shutoff at move-in, label it, and put
              one sentence in the lease packet: shut the water off first to
              mitigate damage, then call. List what to report immediately: a
              running toilet, water under a sink, a ceiling stain, a warm
              spot on the floor, or a water meter that keeps moving with
              every fixture off.
            </p>
            <p className="text-ink-2 mb-4">
              That last sign matters in DFW clay soil,
              where a slow under-slab leak can run for weeks; our{" "}
              <Link
                href="/guides/dfw-slab-leaks"
                className="text-accent underline"
              >
                slab leaks in DFW guide
              </Link>{" "}
              covers the warning signs and how diagnosis works. A tenant who
              knows the valve and the reporting list protects the property
              better than any clause written after the fact.
            </p>
          </section>

          <section className="content-section">
            <h2 className="text-2xl font-bold text-ink mb-3">
              7. If a pipe freezes or bursts
            </h2>
            <ul className="list-disc list-inside text-ink-2 space-y-2 mb-4">
              <li>
                <strong>Shut off the closest valve first,</strong> then the
                main shutoff if the leak continues.
              </li>
              <li>
                <strong>Never use an open flame or torch</strong> to thaw a
                pipe. Gentle heat only, and only once you can shut the
                water off fast if the pipe has already split; see{" "}
                <Link
                  href="/blog/how-to-thaw-frozen-pipes-safely-dallas-fort-worth"
                  className="text-accent underline"
                >
                  how to thaw frozen pipes safely in Dallas-Fort Worth
                </Link>
                .
              </li>
              <li>
                <strong>Protect electrics:</strong> do not touch switches or
                outlets with wet hands or while standing in water.
              </li>
              <li>
                <strong>Photograph before cleanup.</strong> The Texas
                Department of Insurance stresses the homeowner&apos;s duty
                to mitigate: stop the water, move valuables, and document
                the original extent of the damage for the claim.
              </li>
              <li>
                <strong>Then call for help.</strong> For a{" "}
                <Link
                  href="/services/burst-pipe-emergency"
                  className="text-accent underline"
                >
                  burst pipe emergency
                </Link>{" "}
                or a{" "}
                <Link
                  href="/services/24-hour-emergency-plumber"
                  className="text-accent underline"
                >
                  24-hour emergency plumber connection
                </Link>
                , ask for the business name and the responsible master
                plumber&apos;s Texas license number, and get the price in
                writing before work starts. Our walkthrough of{" "}
                <Link
                  href="/guides/how-to-verify-a-texas-plumber-license"
                  className="text-accent underline"
                >
                  how to verify a Texas plumber&apos;s license
                </Link>{" "}
                shows the state lookup step by step.
              </li>
            </ul>
          </section>

          <section className="content-section">
            <h2 className="text-2xl font-bold text-ink mb-3">
              8. Slab-leak and clay-soil watch
            </h2>
            <p className="text-ink-2 mb-4">
              Freeze season is not the only time the shutoff test pays off.
              A warm spot on a slab floor, a meter that moves with every
              fixture off, a water bill that climbs with no change in use,
              or a damp area with no visible source are the classic DFW
              under-slab signs, and expansive clay soil moving through wet
              and dry cycles is part of why they are common here.
            </p>
            <p className="text-ink-2 mb-4">
              Do not
              ignore them and do not guess at a repair: shut the water off
              if the leak is active, then get a diagnosis from an
              independent provider. The{" "}
              <Link
                href="/services/slab-leak-repair"
                className="text-accent underline"
              >
                slab leak repair connection page
              </Link>{" "}
              explains what to ask before approving any work.
            </p>
          </section>

          <section className="content-section">
            <h2 className="text-2xl font-bold text-ink mb-3">
              Printable one-page checklist
            </h2>
            <p className="text-ink-2 mb-4">
              Print this page or the{" "}
              <a
                href="/assets/dfw-water-shutoff-guide.html"
                className="text-accent underline"
              >
                one-page DFW water shutoff guide
              </a>{" "}
              and keep it at the valve, in the lease packet, or in the HOA
              newsletter. Tick each box once a year, before the first hard
              freeze:
            </p>
            <ul className="text-ink-2 space-y-2 mb-4">
              <li>☐ Main shutoff found, tested, labelled, photographed</li>
              <li>☐ Fixture valves found and tested: sinks, toilets, washer, water heater</li>
              <li>☐ Exposed pipes wrapped: outside, attic, crawl space, garage</li>
              <li>☐ Hoses disconnected and drained; outdoor faucets insulated</li>
              <li>☐ Pier-and-beam vents covered; sprinkler freeze sensor checked</li>
              <li>☐ Drip plan ready: which faucets, hot and cold, cabinets open</li>
              <li>☐ HOA, landlord, or building after-hours number written down</li>
              <li>☐ Provider license check understood: name, license, price in writing</li>
            </ul>
          </section>

          <PathTable path={path} />

          <section className="content-section">
            <h2 className="text-2xl font-bold text-ink mb-3">
              Frequently asked questions
            </h2>
            <div className="grid gap-3">
              {faqs.map((faq) => (
                <details key={faq.question} className="rounded-card border border-rule bg-paper p-4">
                  <summary className="cursor-pointer font-bold text-ink">{faq.question}</summary>
                  <SplitParagraphs className="mt-2 leading-7 text-ink-2" text={faq.answer} />
                </details>
              ))}
            </div>
          </section>

          <section className="content-section">
            <h2 className="text-2xl font-bold text-ink mb-3">Sources</h2>
            <ul className="list-disc list-inside text-ink-2 space-y-2 mb-4">
              <li>
                <a
                  href="https://dallascityhall.com/departments/waterutilities/Water%20Bill%20Insert/24_25%20Inserts/02%20-%20NOV/FINAL_DWU_WinterPrep24_Digital.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent underline"
                >
                  City of Dallas Water Utilities, Prepare Your Home for Winter
                </a>{" "}
                (private shut-off locations, freeze steps, 311 emergency help)
              </li>
              <li>
                <a
                  href="https://www.fortworthtexas.gov/departments/water/education/frozen-pipes"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent underline"
                >
                  City of Fort Worth, Prepare pipes for freezing temperatures
                </a>{" "}
                (meter-box valve, household shutoff check, utility emergency line)
              </li>
              <li>
                <a
                  href="https://tsbpe.texas.gov/wp-content/uploads/documents/TSBPE_HowTo_PublicLicenseSearch.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent underline"
                >
                  Texas State Board of Plumbing Examiners, Public License Search how-to
                </a>
              </li>
              <li>
                <a
                  href="https://www.tdi.texas.gov/blog/does-insurance-cover-water-damage-caused-by-burst-pipes.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent underline"
                >
                  Texas Department of Insurance, burst-pipe water damage coverage
                </a>
              </li>
            </ul>
            <p className="text-muted text-sm">
              Last reviewed December 18, 2026. This checklist is general
              homeowner information, not professional plumbing or insurance
              advice for a specific property. City guidance changes; check
              your city water utility for current instructions.
            </p>
          </section>

          <AuthorBox path={path} />

          <div className="mt-12 pt-6 border-t border-rule text-muted text-sm">
            <p>
              <strong>Water running where it should not be?</strong>{" "}
              PlumbingHands is a free referral service, not a plumbing
              company. Call{" "}
              <a
                href="tel:+18443978298"
                className="font-bold text-accent underline"
              >
                1-844-397-8298
              </a>{" "}
              to be connected with an independent local plumbing provider,
              and confirm license, price in writing, and arrival with that
              provider directly.
            </p>
          </div>

          <ContextualInterlinks path={path} />
          <LongtailWinners path={path} />
          <TopicHubLinks path={path} />
          <PostedMaterialReviews articlePath={path} />
          <div className="mt-10">
            <InternalLinks
              extra={[
                {
                  label: "Burst Pipes in DFW Guide",
                  href: "/guides/dfw-burst-pipes",
                },
                {
                  label: "Slab Leaks in DFW Guide",
                  href: "/guides/dfw-slab-leaks",
                },
                {
                  label: "How Often Does DFW Freeze?",
                  href: "/guides/dfw-freeze-history",
                },
                {
                  label: "Free DFW Freeze Watch Widget",
                  href: "/tools/freeze-watch-widget",
                },
                {
                  label: "24-Hour Emergency Plumber",
                  href: "/services/24-hour-emergency-plumber",
                },
                {
                  label: "Burst Pipe Emergency",
                  href: "/services/burst-pipe-emergency",
                },
                {
                  label: "Texas Insurance & Plumbing Claims",
                  href: "/guides/texas-insurance-plumbing-claims",
                },
                { label: "All DFW Plumbing Guides", href: "/guides" },
              ]}
            />
          </div>
        </article>
      </main>
    </>
  );
}
