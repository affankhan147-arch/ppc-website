import Image from "next/image";
import { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { ContextualInterlinks, DirectAnswer, InternalLinks, LowRankDepth, OfficialSources } from "@/components/PageSections";
import { getTopicSources, sourcesHeading } from "@/data/externalSources";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd, articleSchema, breadcrumbSchema, faqSchema, webPageSchema, Byline } from "@/lib/schema";
import { CallButton } from "@/components/CallButton";
import { getArticleImage } from "@/lib/articleImages";
import { siteConfig } from "@/data/site";
import { AlertTriangle, Info, Shield, XCircle } from "lucide-react";

const path = "/blog/how-to-verify-a-texas-plumbers-license";
const title = "How to Verify a Texas Plumber’s License";
const description = "Step-by-step guide to using the Texas State Board of Plumbing Examiners license search tool, plus what results mean and red flags to watch for.";

// Search-result title/description tuned to the queries this page already ranks for in GSC
// ("tsbpe license search", "texas state board of plumbing examiners license search"). H1 stays `title`.
export const metadata: Metadata = buildMetadata({
  title: "TSBPE License Search: Verify a Texas Plumber",
  description:
    "Use the free TSBPE public license search to check a Texas plumber's license, see what each result means, and spot red flags before you hire.",
  path
});

const faqs = [
  {
    question: "Is it illegal to hire an unlicensed plumber in Texas?",
    answer:
      "Yes - with one narrow exception: the Texas Occupations Code allows a homeowner to perform their own plumbing work on their own occupied primary residence (DIY). That exemption does not extend to hiring someone else to do the work for you. If you hire an unlicensed individual to perform plumbing work - even on your own home - you are not covered by the homeowner exemption, and that person is operating illegally. In addition, hiring an unlicensed plumber for any rental property, commercial building, or gas/utility work is explicitly forbidden and can result in fines and liability."
  },
  {
    question: "What happens if a plumber doesn't have insurance?",
    answer:
      "Without liability insurance, you are personally responsible for any property damage, injuries, or code violations that occur during the work. That could cost you far more than the original repair."
  },
  {
    question: "How often do plumber licenses expire?",
    answer:
      "Texas plumber licenses have a fixed expiration date printed on the license and shown in the TSBPE search results. Renewal periods are established by the Texas State Board of Plumbing Examiners. To be certain, always check the license's expiration date directly in the search result - that is the authoritative source."
  },
  {
    question: "Can I verify a plumber's license by phone?",
    answer:
      "Yes. The TSBPE provides a phone number for license verification: (512) 936-5200. However, the online search is faster and gives you immediate access to all details."
  },
  {
    question: "What does \"Apprentice\" mean?",
    answer:
      "An apprentice is a trainee working under a licensed plumber. They may not work independently; a Master or Journeyman plumber must supervise them. If the person arriving at your door is an apprentice, ask who will be supervising them."
  },
  {
    question: "Does the TSBPE search show if a plumber has been sued?",
    answer:
      "It does not show civil lawsuits, but it does list disciplinary actions taken by the board. For legal disputes, you may need to check public court records separately."
  },
  {
    question: "Is a Texas plumber's license verified through TDLR or TSBPE?",
    answer:
      "TSBPE. The Texas Department of Licensing and Regulation (TDLR) oversees many other Texas trades and occupations, but plumbing is regulated separately by the Texas State Board of Plumbing Examiners (TSBPE). If you search \"TDLR plumbing license lookup,\" you won't find plumber records there - use the TSBPE search tool linked above instead."
  },
  {
    question: "How do I look up a Master Plumber or Journeyman plumber's license specifically?",
    answer:
      "Use the same TSBPE Public License Search tool linked above - the rank (Master Plumber, Journeyman Plumber, Tradesman Plumber-Limited, or Apprentice) is shown directly in the search results, so there's no separate search for each rank. If you already have a license number, searching by number is the fastest way to confirm both the rank and current status in a single step."
  },
  {
    question: "I only have a plumber's license number, not their name - can I still search?",
    answer:
      "Yes. Select \"Search by License Number\" instead of \"Search by Name\" on the TSBPE portal - the TSBPE recommends this option because it's more precise and avoids mix-ups when multiple plumbers share a similar name."
  },
  {
    question: "How do I renew a Texas plumbing license?",
    answer:
      "Renewal is handled directly through the TSBPE, not through this site - plumbers renew online through the same TSBPE portal used for license search, and must meet the board's continuing education requirements before their license expires. If you're checking a plumber's status rather than renewing your own license, the fastest way is to search their name or license number and look at the expiration date shown in the results."
  },
  {
    question: "How do I get a plumbing license in Texas?",
    answer:
      "Texas plumbing licensing follows a tiered path set by the TSBPE: Apprentice, then Tradesman Plumber-Limited or Journeyman Plumber after required hours and exams, then Master Plumber. Each tier has its own experience, exam, and continuing education requirements set by the board - the TSBPE website (tsbpe.texas.gov) has the current requirements and application steps, since this site is a plumbing directory and referral service, not the licensing authority."
  },
  {
    question: "What should I ask for before work starts, beyond the license check?",
    answer:
      "A written scope naming the work included and excluded, who pulls any required permit, how change orders are priced if hidden damage appears, and the license number on the invoice. Screenshot the search result and keep it with the invoice; if a dispute arises later, that pairing of record and paperwork is what the board or a court will ask for first."
  },
  {
    question: "Does a clean license search result guarantee good work?",
    answer:
      "No. It confirms the person holds a current credential at a stated rank, with insurance information on file and no board discipline shown; it does not rate workmanship, communication or pricing. Use it as the entry ticket, then judge the written scope, references and how clearly the provider explains options before you authorise anything."
  }
];

export default function LicenseVerificationPage() {
  return (
    <main className="page-shell">
      <JsonLd data={[
        webPageSchema(path, title, description),
        breadcrumbSchema([
          { name: "Guides", path: "/blog" },
          { name: title, path }
        ]),
        faqSchema(faqs, path)
      ]} />
      <JsonLd data={articleSchema(path, title, description)} />
      <Breadcrumbs items={[
        { label: "Guides", href: "/blog" },
        { label: "Verify a Texas Plumber's License", href: path }
      ]} />
      <h1 className="display-title mt-6 text-4xl font-bold leading-tight text-ink">{title}</h1>
      <Byline path={path} />
      <div className="photo-frame relative mt-6 h-64 w-full overflow-hidden sm:h-80">
        <Image
          src={getArticleImage(undefined, 160)}
          alt="Homeowner verifying a Texas plumber's license and paperwork before a job"
          fill
          sizes="(min-width: 1024px) 56rem, 100vw"
          className="object-cover"
          priority
        />
      </div>
      <DirectAnswer>
        <p>
          To verify a Texas plumber&apos;s license, use the free TSBPE public license search in four steps:
        </p>
          <ol className="list-decimal ml-6 mt-2 space-y-1">
            <li>Go to the TSBPE Public License Search: <a href="https://vo.licensing.hpc.texas.gov/datamart/selSearchType.do" target="_blank" rel="noopener noreferrer">vo.licensing.hpc.texas.gov/datamart/selSearchType.do</a> (or visit <a href="https://tsbpe.texas.gov" target="_blank" rel="noopener noreferrer">tsbpe.texas.gov</a> and click &quot;Find a license/registration&quot;).</li>
            <li>Choose <strong>&quot;Search by Name&quot;</strong> or <strong>&quot;Search by License Number&quot;</strong> - License Number is more precise.</li>
            <li>Select <strong>&quot;Texas State Board of Plumbing Examiners&quot;</strong> from the Board dropdown, then <strong>&quot;Plumbing - Licensed or Registered&quot;</strong>.</li>
            <li>Review the results: active status, expiration date, insurance (COI), endorsements, and any disciplinary history.</li>
          </ol>
      </DirectAnswer>

      <section className="content-section">
        <h2 className="text-2xl font-bold text-ink">Step-by-Step Search Process</h2>
        <div className="mt-4 space-y-4">
          <div>
            <h3 className="font-semibold">1. Open the search portal</h3>
            <p>Direct link: <a href="https://vo.licensing.hpc.texas.gov/datamart/selSearchType.do" target="_blank" rel="noopener noreferrer">vo.licensing.hpc.texas.gov/datamart/selSearchType.do</a>. The TSBPE homepage (<a href="https://tsbpe.texas.gov" target="_blank" rel="noopener noreferrer">tsbpe.texas.gov</a>) also has a prominent &quot;Find a license/registration&quot; link.</p>
          </div>
          <div>
            <h3 className="font-semibold">2. Choose your search type</h3>
            <p>You have two options:</p>
            <ul className="list-disc ml-6 space-y-1">
              <li><strong>Search by Name</strong> - Enter last name and first name (or partial). Useful if you don&apos;t have the license number handy.</li>
              <li><strong>Search by License Number</strong> - The TSBPE recommends this for the most precise match.</li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold">3. Select the correct Board and License Type</h3>
            <p>In the &quot;Board&quot; dropdown, choose <strong>&quot;Texas State Board of Plumbing Examiners&quot;</strong>. Then select <strong>&quot;Plumbing - Licensed or Registered&quot;</strong> from the license type dropdown.</p>
          </div>
          <div>
            <h3 className="font-semibold">4. Review the results</h3>
            <p>A table will appear listing all matching records. Click on a name to view the full license details.</p>
          </div>
        </div>
      </section>

      <section className="content-section">
        <h2 className="text-2xl font-bold text-ink">What the Results Mean</h2>
        <div className="mt-4 space-y-3">
          <div>
            <h3 className="font-semibold">License Status</h3>
            <p>Look for <strong>&quot;Active&quot;</strong>. If &quot;Expired&quot;, &quot;Inactive&quot;, or &quot;Suspended&quot;, the plumber is not currently authorized to practice.</p>
          </div>
          <div>
            <h3 className="font-semibold">Expiration Date</h3>
            <p>The date shown is the license&apos;s current expiry. <strong>Always check this date</strong> - if it has passed, the license is invalid, regardless of how recently the plumber may claim to have renewed.</p>
          </div>
          <div>
            <h3 className="font-semibold">Certificate of Insurance (COI)</h3>
            <p>Shows whether the plumber carries liability insurance and when it expires. A valid COI is critical for coverage in case of property damage or injury.</p>
          </div>
          <div>
            <h3 className="font-semibold">Rank / License Type</h3>
            <p>Texas plumbing licenses are ranked:</p>
            <ul className="list-disc ml-6 space-y-1">
              <li><strong>Master Plumber</strong> - Highest level; can perform any plumbing work and supervise others.</li>
              <li><strong>Journeyman Plumber</strong> - Works under a Master Plumber; can perform most plumbing tasks independently.</li>
              <li><strong>Tradesman Plumber-Limited</strong> - Specialized scope (e.g., limited to repair work).</li>
              <li><strong>Apprentice</strong> - Trainee working under a licensed plumber; must be supervised.</li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold">Effective Rank Date</h3>
            <p>When the current rank was earned.</p>
          </div>
          <div>
            <h3 className="font-semibold">Endorsements</h3>
            <p>Additional certifications (e.g., medical gas, fire sprinkler).</p>
          </div>
          <div>
            <h3 className="font-semibold">Disciplinary History</h3>
            <p>Any past complaints, fines, or enforcement actions are listed here. You can download the full disciplinary documents if available.</p>
          </div>
          <div>
            <h3 className="font-semibold">Continuing Education (CE) History</h3>
            <p>Shows whether the plumber has met Texas&apos;s required CE hours.</p>
          </div>
        </div>
      </section>

      <section className="content-section">
        <h2 className="text-2xl font-bold text-ink">Homeowner Exemption (Texas Occupations Code)</h2>
        <p className="mt-2">You may see plumbers advertise that they can do work without a license under a &quot;homeowner exemption&quot;. However, the Texas Occupations Code allows <strong>unlicensed DIY work only on your own occupied primary residence</strong>. This exemption does <strong>not</strong> apply to rental properties, commercial buildings, or homes you do not personally occupy. If you hire someone claiming exemption for a non-eligible property, you could be held liable for code violations or unsafe work.</p>
      </section>

      <section className="content-section">
        <h2 className="text-2xl font-bold text-ink">Red Flags to Watch For</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div className="p-4 border border-rule rounded-card bg-paper">
            <div className="flex items-start gap-3">
              <AlertTriangle className="h-5 w-5 text-accent mt-0.5" />
              <div>
                <h3 className="font-semibold text-ink">No license or &quot;Inactive&quot;</h3>
                <p className="text-sm text-ink-2">Do not hire. Unlicensed work may void insurance claims and lead to fines.</p>
              </div>
            </div>
          </div>
          <div className="p-4 border border-rule rounded-card bg-paper">
            <div className="flex items-start gap-3">
              <Info className="h-5 w-5 text-accent mt-0.5" />
              <div>
                <h3 className="font-semibold text-ink">No active COI</h3>
                <p className="text-sm text-accent">If the plumber can&apos;t provide proof of liability insurance, you assume all financial risk.</p>
              </div>
            </div>
          </div>
          <div className="p-4 border border-rule rounded-card bg-paper">
            <div className="flex items-start gap-3">
              <XCircle className="h-5 w-5 text-accent mt-0.5" />
              <div>
                <h3 className="font-semibold text-ink">Disciplinary history</h3>
                <p className="text-sm text-ink-2">Multiple complaints or unresolved actions are a serious warning.</p>
              </div>
            </div>
          </div>
          <div className="p-4 border border-rule rounded-card bg-paper">
            <div className="flex items-start gap-3">
              <Shield className="h-5 w-5 text-accent mt-0.5" />
              <div>
                <h3 className="font-semibold text-ink">Unusual payment demands</h3>
                <p className="text-sm text-ink-2">Requests for 100% upfront payment are a common red flag.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="content-section">
        <h2 className="text-2xl font-bold text-ink">Frequently Asked Questions</h2>
        <div className="mt-4 space-y-6">
          <div>
            <h3 className="font-semibold">Is it illegal to hire an unlicensed plumber in Texas?</h3>
            <p className="mt-1">Yes - with one narrow exception: the Texas Occupations Code allows a homeowner to perform their <strong>own</strong> plumbing work on their <strong>own occupied primary residence</strong> (DIY). That exemption <strong>does not</strong> extend to hiring someone else to do the work for you. If you hire an unlicensed individual to perform plumbing work - even on your own home - you are not covered by the homeowner exemption, and that person is operating illegally. In addition, hiring an unlicensed plumber for any rental property, commercial building, or gas/utility work is explicitly forbidden and can result in fines and liability.</p>
          </div>
          <div>
            <h3 className="font-semibold">What happens if a plumber doesn&apos;t have insurance?</h3>
            <p className="mt-1">Without liability insurance, you are personally responsible for any property damage, injuries, or code violations that occur during the work. That could cost you far more than the original repair.</p>
          </div>
          <div>
            <h3 className="font-semibold">How often do plumber licenses expire?</h3>
            <p className="mt-1">Texas plumber licenses have a fixed expiration date printed on the license and shown in the TSBPE search results. Renewal periods are established by the Texas State Board of Plumbing Examiners. To be certain, always check the license&apos;s expiration date directly in the search result - that is the authoritative source.</p>
          </div>
          <div>
            <h3 className="font-semibold">Can I verify a plumber&apos;s license by phone?</h3>
            <p className="mt-1">Yes. The TSBPE provides a phone number for license verification: (512) 936-5200. However, the online search is faster and gives you immediate access to all details.</p>
          </div>
          <div>
            <h3 className="font-semibold">What does &quot;Apprentice&quot; mean?</h3>
            <p className="mt-1">An apprentice is a trainee working under a licensed plumber. They may not work independently; a Master or Journeyman plumber must supervise them. If the person arriving at your door is an apprentice, ask who will be supervising them.</p>
          </div>
          <div>
            <h3 className="font-semibold">Does the TSBPE search show if a plumber has been sued?</h3>
            <p className="mt-1">It does not show civil lawsuits, but it does list <strong>disciplinary actions</strong> taken by the board. For legal disputes, you may need to check public court records separately.</p>
          </div>
          <div>
            <h3 className="font-semibold">Is a Texas plumber&apos;s license verified through TDLR or TSBPE?</h3>
            <p className="mt-1"><strong>TSBPE.</strong> The Texas Department of Licensing and Regulation (TDLR) oversees many other Texas trades and occupations, but plumbing is regulated separately by the Texas State Board of Plumbing Examiners (TSBPE). If you search &quot;TDLR plumbing license lookup,&quot; you won&apos;t find plumber records there - use the TSBPE search tool linked above instead.</p>
          </div>
          <div>
            <h3 className="font-semibold">How do I look up a Master Plumber or Journeyman plumber&apos;s license specifically?</h3>
            <p className="mt-1">Use the same TSBPE Public License Search tool linked above - the rank (<strong>Master Plumber</strong>, <strong>Journeyman Plumber</strong>, <strong>Tradesman Plumber-Limited</strong>, or <strong>Apprentice</strong>) is shown directly in the search results, so there&apos;s no separate search for each rank. If you already have a license number, searching by number is the fastest way to confirm both the rank and current status in a single step.</p>
          </div>
          <div>
            <h3 className="font-semibold">I only have a plumber&apos;s license number, not their name - can I still search?</h3>
            <p className="mt-1">Yes. Select <strong>&quot;Search by License Number&quot;</strong> instead of &quot;Search by Name&quot; on the TSBPE portal - the TSBPE recommends this option because it&apos;s more precise and avoids mix-ups when multiple plumbers share a similar name.</p>
          </div>
          <div>
            <h3 className="font-semibold">How do I renew a Texas plumbing license?</h3>
            <p className="mt-1">Renewal is handled directly through the TSBPE, not through this site - plumbers renew online through the same TSBPE portal used for license search, and must meet the board&apos;s continuing education requirements before their license expires. If you&apos;re checking a plumber&apos;s status rather than renewing your own license, the fastest way is to search their name or license number and look at the expiration date shown in the results.</p>
          </div>
          <div>
            <h3 className="font-semibold">What should I ask for before work starts, beyond the license check?</h3>
            <p className="mt-1">A written scope naming the work included and excluded, who pulls any required permit, how change orders are priced if hidden damage appears, and the license number on the invoice. Screenshot the search result and keep it with the invoice; if a dispute arises later, that pairing of record and paperwork is what the board or a court will ask for first.</p>
          </div>
          <div>
            <h3 className="font-semibold">Does a clean license search result guarantee good work?</h3>
            <p className="mt-1">No. It confirms the person holds a current credential at a stated rank, with insurance information on file and no board discipline shown; it does not rate workmanship, communication or pricing. Use it as the entry ticket, then judge the written scope, references and how clearly the provider explains options before you authorise anything.</p>
          </div>
          <div>
            <h3 className="font-semibold">How do I get a plumbing license in Texas?</h3>
            <p className="mt-1">Texas plumbing licensing follows a tiered path set by the TSBPE: <strong>Apprentice</strong>, then <strong>Tradesman Plumber-Limited</strong> or <strong>Journeyman Plumber</strong> after required hours and exams, then <strong>Master Plumber</strong>. Each tier has its own experience, exam, and continuing education requirements set by the board - the TSBPE website (tsbpe.texas.gov) has the current requirements and application steps, since this site is a plumbing directory and referral service, not the licensing authority.</p>
          </div>
        </div>
      </section>

      <section className="content-section">
        <h2 className="text-2xl font-bold text-ink">Next Steps for Hiring</h2>
        <ul className="list-disc ml-6 mt-2 space-y-1">
          <li>Always verify the plumber&apos;s license and COI before signing any contract.</li>
          <li>Get at least two written estimates for major work.</li>
          <li>Ask for references and check online reviews (but keep in mind that the TSBPE record is the authoritative source of professional standing).</li>
        </ul>
        <div className="mt-4">
          <CallButton location="blog-license-verification-bottom" label="Call a Licensed Emergency Plumber" pagePath={path} pageType="blog" service="emergency-plumber" city={siteConfig.marketName} />
        </div>
      </section>

      <OfficialSources
        title={sourcesHeading(title)}
        intro="These official sources back up the guidance above. Use them to check a plumber's Texas license, see what a typical Texas home policy covers, or read more on the problem before you approve work."
        links={getTopicSources(`${title} license`)}
      />
      <LowRankDepth path="/blog/how-to-verify-a-texas-plumbers-license" />
      <ContextualInterlinks path="/blog/how-to-verify-a-texas-plumbers-license" />
      <InternalLinks extra={[
        { label: "24-Hour Emergency Plumber", href: "/services/24-hour-emergency-plumber" },
        { label: "Emergency Plumber Dallas", href: "/cities/dallas/24-hour-emergency-plumber" },
        { label: "Emergency Plumber Fort Worth", href: "/cities/fort-worth/24-hour-emergency-plumber" },
        { label: "Emergency Plumber Plano", href: "/cities/plano/24-hour-emergency-plumber" },
        { label: "Free DFW Data Badges (Embeddable)", href: "/tools/dfw-data-badges" },
      ]} />
    </main>
  );
}
