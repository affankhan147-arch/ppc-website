import Link from "next/link";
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
import PostedMaterialReviews from "@/components/PostedMaterialReviews";
import { ContextualInterlinks, InternalLinks, PathTable, SplitParagraphs } from "@/components/PageSections";
import { CallButton } from "@/components/CallButton";
import InBodyVisual from "@/components/InBodyVisual";
import V3OwnerDepth from "@/components/V3OwnerDepth";
import LongtailWinners from "@/components/LongtailWinners";
import CombinedKeywords, { CombinedAnchor } from "@/components/CombinedKeywords";

// Lagging-4 cannibalisation decision (staged, NO PUSH): this guide is the
// single owner for "verify a Texas plumber licence" intent. The existing
// /blog/how-to-verify-a-texas-plumbers-license must 308 to this guide in the
// same push (redirect wiring lives outside this staged set: next.config
// redirects or the blog retired-slug mechanism in the target repo), and
// internal links point here (freeze checklist updated in this set). Do not
// ship both competing. PlumbingHands needs no licence: referral only; the
// reader verifies the independent contractor.
const path = "/guides/how-to-verify-a-texas-plumber-license";
const title = "How to Verify a Texas Plumber License (TSBPE Lookup)";
const description =
  "Verify an independent Texas plumber before work starts: ask for the Responsible Master Plumber name and licence number, search the TSBPE Public License Search by number digits only, and check status, expiry, insurance on file, endorsements, and disciplinary actions.";

export const metadata = buildMetadata({
  title,
  description: truncateForMeta(description),
  path,
});

const faqs = [
  {
    question: "Does PlumbingHands hold a Texas plumbing licence?",
    answer:
      "No, and it does not need one. PlumbingHands is a referral service only: it does not do plumbing work, employ plumbers, or contract to perform plumbing, so there is no plumbing licence for the website itself to hold or display. The licence that matters is the independent provider's, and this page exists to help you verify that provider's licence yourself before any work begins.",
  },
  {
    question: "What name and number should I ask a Texas plumbing provider for?",
    answer:
      "Ask for the business name exactly as it appears on the invoice, plus the name and licence number of the Responsible Master Plumber (RMP) for that business. In Texas, a plumbing company operates under its Responsible Master Plumber, so the RMP name and number are the record you verify with the Texas State Board of Plumbing Examiners (TSBPE), not just the name of the technician at your door.",
  },
  {
    question: "How do I search the TSBPE Public License Search by licence number?",
    answer:
      "Use the Find a license/registration search at tsbpe.texas.gov and follow the Board's own Public License Search how-to guide. When searching by licence number, enter the digits only and leave off any rank letter in front of the number, because the search expects the number itself. Confirm the board shown is the Texas State Board of Plumbing Examiners (TSBPE) and that the name returned matches the Responsible Master Plumber you were given.",
  },
  {
    question: "What should I check on the TSBPE record once I find it?",
    answer:
      "Check that the licence status is current, note the expiry date, confirm a certificate of insurance (COI) is on file, review any endorsements, and look for disciplinary actions. The name, status, and expiry should all line up with what the provider told you. Screenshot the record with the date visible so you have your own copy of what you verified and when.",
  },
  {
    question: "What are the red flags if a provider will not give a licence number?",
    answer:
      "Treat it as a stop sign. A legitimate Texas provider can state the Responsible Master Plumber's name and licence number without hesitation. Refusing, giving a number that returns no TSBPE record, a name that does not match, an expired status, or pressure to approve work before you can check are all reasons to pause and choose a different provider. Never pay in full up front to someone whose licence you could not verify.",
  },
  {
    question: "Should I get the price and scope in writing as well as checking the licence?",
    answer:
      "Yes. Licence verification tells you the provider is authorised to do plumbing work in Texas; it does not set the price. Before work starts, get the scope of work, the total price or the exact basis for it, what is excluded, and the arrival plan in writing from the provider directly. PlumbingHands does not set provider prices, so the written agreement between you and the provider is the document that protects you.",
  },
];

export default function VerifyTexasPlumberLicensePage() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema(path, title, description, {
            dateModified: "2026-12-25",
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Guides", path: "/guides" },
            { name: "How to Verify a Texas Plumber License", path },
          ]),
          faqSchema(faqs, path),
        ]}
      />
      <JsonLd
        data={articleSchema(path, title, description, {
          citations: [
            "https://tsbpe.texas.gov/wp-content/uploads/documents/TSBPE_HowTo_PublicLicenseSearch.pdf",
            "https://tsbpe.texas.gov",
          ],
        })}
      />

      <main className="page-shell">
        <article className="max-w-4xl mx-auto">
          <h1 className="display-title font-bold text-ink">
            How to Verify a Texas Plumber License:{" "}
            <span className="text-call">
              The TSBPE Lookup, Step by Step, Before Any Work Starts
            </span>
          </h1>
          <Byline path={path} />
          <InBodyVisual path={path} />

          <aside
            role="note"
            className="mt-6 bg-paper border-l-4 border-call p-5 text-ink-2 text-sm"
          >
            <p>
              <strong>Referral disclosure:</strong> PlumbingHands is a referral
              service, not a plumbing company and not a licensed plumber. It
              does not do plumbing work, employ the plumbers who respond, or
              set their prices, and because it only connects callers with
              independent providers, the website itself needs no plumbing
              licence and holds none. This page is reader help only: it shows
              you how to verify the licence of whichever independent provider
              you are considering. Callers on{" "}
              <a
                href="tel:+18443978298"
                className="font-bold text-accent underline"
              >
                1-844-397-8298
              </a>{" "}
              are connected with independent providers; confirm the business
              name, the Responsible Master Plumber&apos;s Texas licence, the
              price in writing, and arrival directly with the provider. Read
              the full{" "}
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
            In Texas, plumbing work is licensed by the state, and the record
            is public. Before you let anyone open a wall, replace a water
            heater, or dig toward a sewer line, you can confirm in a few
            minutes that the business in front of you operates under a
            current Responsible Master Plumber licence with the Texas State
            Board of Plumbing Examiners (TSBPE). This guide shows exactly
            what to ask for, how the Board&apos;s Public License Search
            works, which fields on the record actually matter, and which
            answers should stop the job before it starts.
          </p>
          <p className="mt-4 leading-7 text-ink-2">
            <strong>Boundary:</strong> this page owns verifying an independent
            contractor&apos;s Texas licence before work starts. It is not a
            PlumbingHands licence page — a referral website needs no plumbing
            licence — and it does not set prices or arrival times.
          </p>
          <TopicHubStrip path={path} />

          <div className="mt-6">
            <CallButton location="guide-verify-texas-plumber-license-top" />
          </div>

          <section className="content-section">
            <h2 className="text-2xl font-bold text-ink mb-3">
              Quick answer: the two-minute version
            </h2>
            <ol className="list-decimal list-inside text-ink-2 space-y-2 mb-4">
              <li>
                Ask the provider for the business name and the name and
                licence number of its Responsible Master Plumber (RMP).
              </li>
              <li>
                Open the Find a license/registration search at{" "}
                <a
                  href="https://tsbpe.texas.gov"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent underline"
                >
                  tsbpe.texas.gov
                </a>{" "}
                and follow the Board&apos;s Public License Search how-to
                guide.
              </li>
              <li>
                Search by licence number using the digits only — leave off
                any rank letter in front of the number.
              </li>
              <li>
                Confirm the board is the Texas State Board of Plumbing
                Examiners (TSBPE) and the name matches the RMP you were
                given.
              </li>
              <li>
                Check status is current, note the expiry date, confirm
                insurance (COI) on file, review endorsements, and look for
                disciplinary actions.
              </li>
              <li>Screenshot the record, then get scope and price in writing before work starts.</li>
            </ol>
            <p className="text-ink-2 mb-4">
              That is the whole routine. The rest of this page explains why
              each step matters, what the fields mean, and what to do when
              something does not line up — including during an emergency,
              when a{" "}
              <Link
                href="/services/24-hour-emergency-plumber"
                className="text-accent underline"
              >
                24-hour emergency plumber connection
              </Link>{" "}
              still leaves you the same right to ask for a name, a number,
              and a written price before approving work.
            </p>
          </section>

          <section className="content-section">
            <h2 className="text-2xl font-bold text-ink mb-3">
              1. Why the Responsible Master Plumber is the record that matters
            </h2>
            <p className="text-ink-2 mb-4">
              Texas does not license a plumbing business in the abstract. A
              plumbing company operates under a Responsible Master Plumber:
              a named master plumber who is responsible for the plumbing
              work the business performs. That is why asking only &quot;are
              you licensed?&quot; proves nothing, and why the useful
              question is specific: &quot;Who is your Responsible Master
              Plumber, and what is the licence number?&quot;
            </p>
            <p className="text-ink-2 mb-4">
              The technician at your door may be a journeyman or an
              apprentice working under that master plumber&apos;s licence,
              which is normal in Texas. What you are verifying is the
              licence the business operates under, the person answerable
              for the work, and whether that licence is current. A provider
              who can answer with a name and number immediately is showing
              you the first sign of a legitimate operation; a provider who
              cannot is showing you the opposite.
            </p>
            <p className="text-ink-2 mb-4">
              This applies the same way whether you found the provider
              yourself, through a neighbour, or through a referral service
              such as PlumbingHands. A referral connection is not a licence
              check, and no referral website — including this one — needs a
              plumbing licence of its own, because it performs no plumbing.
              The check is yours to run, it is free, and the state publishes
              the record precisely so homeowners can run it.
            </p>
          </section>

          <section className="content-section">
            <h2 className="text-2xl font-bold text-ink mb-3">
              2. What to ask the provider before you search
            </h2>
            <ul className="list-disc list-inside text-ink-2 space-y-2 mb-4">
              <li>
                <strong>Business name</strong> exactly as it will appear on
                the invoice and the written estimate.
              </li>
              <li>
                <strong>Responsible Master Plumber name</strong> for that
                business.
              </li>
              <li>
                <strong>RMP licence number</strong>, read back to you digit
                by digit so there is no transcription error.
              </li>
              <li>
                <strong>Who will actually attend</strong> your home, and
                under whose licence they will be working.
              </li>
              <li>
                <strong>Scope and price in writing</strong> before work
                starts: what is included, what is excluded, and what would
                change the price.
              </li>
            </ul>
            <p className="text-ink-2 mb-4">
              Ask these questions on the first call, not at the door with
              water on the floor. Homeowners in{" "}
              <Link href="/cities/fort-worth" className="text-accent underline">
                Fort Worth plumbing service areas
              </Link>{" "}
              and across Dallas-Fort Worth deal with the same state system:
              one board, one public search, no city-by-city licence maze to
              untangle. If the answers come easily, the search that follows
              usually confirms them in minutes.
            </p>
          </section>

          <section className="content-section">
            <h2 className="text-2xl font-bold text-ink mb-3">
              3. Running the TSBPE Public License Search
            </h2>
            <p className="text-ink-2 mb-4">
              The Texas State Board of Plumbing Examiners publishes a{" "}
              <a
                href="https://tsbpe.texas.gov/wp-content/uploads/documents/TSBPE_HowTo_PublicLicenseSearch.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent underline"
              >
                Public License Search how-to guide (PDF)
              </a>{" "}
              and a Find a license/registration search on{" "}
              <a
                href="https://tsbpe.texas.gov"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent underline"
              >
                tsbpe.texas.gov
              </a>
              . Follow the Board&apos;s own instructions on that page; the
              points below are the ones homeowners most often get wrong.
            </p>
            <ul className="list-disc list-inside text-ink-2 space-y-2 mb-4">
              <li>
                <strong>Search by the number, digits only.</strong> Texas
                licence numbers are often written with a rank letter in
                front of the digits. For the number search, enter the
                digits only and leave the letter off, exactly as the
                Board&apos;s how-to guide directs. A search that returns
                nothing with the letter included may return the record
                immediately without it.
              </li>
              <li>
                <strong>Confirm the board is TSBPE.</strong> Texas runs
                several licensing boards. The record you want is issued by
                the Texas State Board of Plumbing Examiners; a similar
                number under a different board is a different credential
                and proves nothing about plumbing.
              </li>
              <li>
                <strong>Match the name.</strong> The record returned should
                carry the Responsible Master Plumber name the provider gave
                you. A current licence belonging to a different person, or
                to a business with a similar name, is not verification of
                the provider in front of you.
              </li>
              <li>
                <strong>Screenshot the result.</strong> Capture the record
                with the date visible and keep it with the written estimate
                and invoice. If a dispute ever arises, your screenshot
                shows what the state record said on the day you checked.
              </li>
            </ul>
            <p className="text-ink-2 mb-4">
              If the number search fails, try the name search with the RMP
              name before concluding anything: one mistyped digit is enough
              to hide a valid record. But if neither the number (digits
              only) nor the name returns a TSBPE record that matches, treat
              the licence as unverified and do not proceed until the
              provider explains the discrepancy in a way the state record
              confirms.
            </p>
          </section>

          <section className="content-section">
            <h2 className="text-2xl font-bold text-ink mb-3">
              4. Fields to check on the record
            </h2>
            <div className="overflow-x-auto mb-4">
              <table className="w-full text-left text-ink-2 text-sm">
                <thead>
                  <tr className="border-b border-rule">
                    <th className="py-2 pr-4 font-bold text-ink">Field</th>
                    <th className="py-2 pr-4 font-bold text-ink">What to confirm</th>
                    <th className="py-2 font-bold text-ink">Stop and ask if…</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-rule">
                    <td className="py-2 pr-4">Board</td>
                    <td className="py-2 pr-4">Texas State Board of Plumbing Examiners (TSBPE)</td>
                    <td className="py-2">The record sits under a different board</td>
                  </tr>
                  <tr className="border-b border-rule">
                    <td className="py-2 pr-4">Name</td>
                    <td className="py-2 pr-4">Matches the Responsible Master Plumber name you were given</td>
                    <td className="py-2">The name differs or belongs to another business</td>
                  </tr>
                  <tr className="border-b border-rule">
                    <td className="py-2 pr-4">Licence status</td>
                    <td className="py-2 pr-4">Current / active on the day you check</td>
                    <td className="py-2">Expired, suspended, revoked, or inactive</td>
                  </tr>
                  <tr className="border-b border-rule">
                    <td className="py-2 pr-4">Expiry date</td>
                    <td className="py-2 pr-4">Still valid through the planned work</td>
                    <td className="py-2">Expiry has passed or falls mid-project</td>
                  </tr>
                  <tr className="border-b border-rule">
                    <td className="py-2 pr-4">Insurance on file (COI)</td>
                    <td className="py-2 pr-4">Certificate of insurance shown on file with the Board</td>
                    <td className="py-2">No insurance on file for the licence</td>
                  </tr>
                  <tr className="border-b border-rule">
                    <td className="py-2 pr-4">Endorsements</td>
                    <td className="py-2 pr-4">Any endorsements relevant to the work you are hiring for</td>
                    <td className="py-2">The job needs an endorsement the record does not show</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-4">Disciplinary actions</td>
                    <td className="py-2 pr-4">None, or history you have read and understood</td>
                    <td className="py-2">Recent or repeated actions you cannot get explained</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-ink-2 mb-4">
              Status and expiry are the pass/fail fields: a licence that is
              not current does not authorise the work, however confident
              the provider sounds. Insurance on file matters because
              plumbing failures damage homes, and the certificate of
              insurance (COI) on the Board record is the state&apos;s
              evidence that coverage stood behind the licence. Endorsements
              tell you about additional qualifications recorded against the
              licence, and disciplinary history tells you how the Board has
              had to deal with this licensee before. Read all of it before
              you sign anything, and keep the screenshot with your project
              paperwork.
            </p>
          </section>

          <section className="content-section">
            <h2 className="text-2xl font-bold text-ink mb-3">
              5. Red flags that should stop the job
            </h2>
            <ul className="list-disc list-inside text-ink-2 space-y-2 mb-4">
              <li>The provider will not state a Responsible Master Plumber name or licence number.</li>
              <li>The number, searched digits-only, returns no TSBPE record, and the name search does not match either.</li>
              <li>The record shows an expired, suspended, or otherwise not-current status.</li>
              <li>The name on the record does not match the business asking for your signature or payment.</li>
              <li>No insurance is shown on file, and the provider cannot produce a current certificate.</li>
              <li>You are pressured to approve work or pay in full before you have had the chance to check.</li>
              <li>The price exists only as a verbal promise, with nothing in writing about scope or exclusions.</li>
            </ul>
            <p className="text-ink-2 mb-4">
              Emergencies compress decisions, but they do not remove them.
              Even with a burst pipe, the licence questions take one phone
              call, and stopping the water first buys you the minutes to
              ask them: our{" "}
              <Link
                href="/guides/dfw-water-shutoff-freeze-checklist"
                className="text-accent underline"
              >
                DFW water shutoff and freeze checklist
              </Link>{" "}
              shows how to find and test your main valve so an emergency
              never forces you to skip verification. A provider who
              respects the check during an emergency is the provider you
              want in your home.
            </p>
          </section>

          <section className="content-section">
            <h2 className="text-2xl font-bold text-ink mb-3">
              6. Licence checked — now the written price and scope
            </h2>
            <p className="text-ink-2 mb-4">
              A current licence answers &quot;may this provider legally do
              plumbing work in Texas?&quot; It does not answer &quot;what
              will this job cost, and what exactly is included?&quot; Those
              answers belong in writing from the provider before work
              starts: the scope, the total price or the precise basis on
              which it will be calculated, what is excluded, how changes
              are approved, and the arrival plan. PlumbingHands does not
              set provider prices, so the written agreement between you and
              the provider is the only price protection either side has.
            </p>
            <p className="text-ink-2 mb-4">
              To sense-check what you are quoted, read our{" "}
              <Link
                href="/guides/dfw-emergency-plumbing-costs"
                className="text-accent underline"
              >
                DFW emergency plumbing costs guide
              </Link>{" "}
              for the factors that move a Texas emergency bill, and browse{" "}
              <Link href="/services" className="text-accent underline">
                all plumbing service connections
              </Link>{" "}
              to see how each job type is scoped before you call. Then keep
              the set together: TSBPE screenshot, written scope and price,
              and the final invoice showing the business name and the
              Responsible Master Plumber behind it.
            </p>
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
                  href="https://tsbpe.texas.gov/wp-content/uploads/documents/TSBPE_HowTo_PublicLicenseSearch.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent underline"
                >
                  Texas State Board of Plumbing Examiners, Public License Search how-to (PDF)
                </a>{" "}
                (searching by licence number, digits only, no rank letter)
              </li>
              <li>
                <a
                  href="https://tsbpe.texas.gov"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent underline"
                >
                  Texas State Board of Plumbing Examiners, tsbpe.texas.gov
                </a>{" "}
                (Find a license/registration)
              </li>
            </ul>
            <p className="text-muted text-sm">
              Last reviewed December 25, 2026. This guide is general
              homeowner information about using the state&apos;s public
              licence search, not legal advice and not a licence held by
              PlumbingHands, which is a referral service and needs no
              plumbing licence. Board procedures change; follow the current
              instructions at tsbpe.texas.gov.
            </p>
          </section>

          <AuthorBox path={path} />

          <div className="mt-12 pt-6 border-t border-rule text-muted text-sm">
            <p>
              <strong>Need a provider, then want to verify them?</strong>{" "}
              PlumbingHands is a free referral service, not a plumbing
              company, and holds no plumbing licence because it does no
              plumbing work. Call{" "}
              <a
                href="tel:+18443978298"
                className="font-bold text-accent underline"
              >
                1-844-397-8298
              </a>{" "}
              to be connected with an independent local plumbing provider,
              then run the TSBPE check above and confirm scope and price in
              writing with that provider directly.
            </p>
          </div>

          <ContextualInterlinks path={path} />
          <V3OwnerDepth path={path} />
      <LongtailWinners path={path} />
          <CombinedKeywords path={path} />
          <CombinedAnchor from="/guides/how-to-verify-a-texas-plumber-license" />
          <TopicHubLinks path={path} />
          <PostedMaterialReviews articlePath={path} />
          <div className="mt-10">
            <InternalLinks
              extra={[
                {
                  label: "24-Hour Emergency Plumber",
                  href: "/services/24-hour-emergency-plumber",
                },
                {
                  label: "Fort Worth Plumber Connections",
                  href: "/cities/fort-worth",
                },
                {
                  label: "DFW Water Shutoff & Freeze Checklist",
                  href: "/guides/dfw-water-shutoff-freeze-checklist",
                },
                {
                  label: "DFW Emergency Plumbing Costs",
                  href: "/guides/dfw-emergency-plumbing-costs",
                },
                { label: "All Plumbing Services", href: "/services" },
                { label: "All DFW Plumbing Guides", href: "/guides" },
              ]}
            />
          </div>
        </article>
      </main>
    </>
  );
}
