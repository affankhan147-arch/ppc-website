import Link from "next/link";
import { OfficialSources } from "@/components/PageSections";
import { sources } from "@/data/externalSources";
import { buildMetadata, truncateForMeta } from "@/lib/seo";
import { JsonLd, breadcrumbSchema, webPageSchema } from "@/lib/schema";

export const metadata = buildMetadata({
  title: "Privacy policy",
  description: truncateForMeta("Privacy policy for the Dallas-Fort Worth emergency plumbing website, covering what information is collected and how it is used."),
  path: "/privacy"
});

const h2 = "text-2xl font-bold text-ink";
const link = "font-bold text-accent underline hover:text-ink";

export default function PrivacyPage() {
  return (
    <main className="page-shell max-w-4xl">
      <JsonLd
        data={[
          webPageSchema("/privacy", "Privacy policy", "How this website handles information from your calls."),
          breadcrumbSchema([{ name: "Privacy", path: "/privacy" }])
        ]}
      />
      <section className="content-section">
        <h1 className="display-title font-bold text-ink">Privacy policy</h1>
        <p className="lead mt-4 text-ink-2">
          This privacy policy explains what information Plumbing Hands collects when you use this website or call the phone
          number shown on it, how that information is used, and the choices you have. Plumbing Hands connects Dallas-Fort Worth
          homeowners with independent plumbing providers. How that connection works is explained on our{" "}
          <Link href="/disclosure" className={link}>provider connection disclosure</Link> page.
        </p>
      </section>
      <div className="content-section space-y-4 leading-7 text-ink-2">
        <h2 className={h2}>Information we collect</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong className="text-ink">Details you share when you call:</strong> name, phone number, city or ZIP code,
            the service you need, and how urgent it is.
          </li>
          <li>
            <strong className="text-ink">Page details sent with a call:</strong> the page you were on, the page that sent
            you here, and campaign (UTM) tags, so we know which pages help people find service.
          </li>
          <li>
            <strong className="text-ink">Call details:</strong> calls to the number on this site go through a call routing
            service so they can reach an available provider. That service can log your phone number, the time and length of the
            call, and the page that showed the number. Calls may be recorded for quality and billing purposes.
          </li>
          <li>
            <strong className="text-ink">Analytics data:</strong> only if you accept analytics cookies (see below).
          </li>
        </ul>
        <p>Do not share sensitive account credentials, payment details, medical information, or private documents when you call.</p>

        <h2 className={h2}>How we use information</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li>To connect your call with an independent plumbing provider that serves your area.</li>
          <li>To confirm that calls were delivered, and to settle referral fees with providers and call partners.</li>
          <li>To learn which pages, guides and calculators are useful so we can improve them.</li>
          <li>To block spam, fraud and abuse of the phone line.</li>
        </ul>

        <h2 className={h2}>Who receives your information</h2>
        <p>
          The provider or call partner that handles your call receives the details needed to contact you and discuss the job.
          Companies that host this website, route calls and run analytics process data for us. We may also share information when
          the law requires it. Once a provider has your details, its own privacy practices apply to how it uses them.
        </p>

        <h2 className={h2}>How long we keep information</h2>
        <p>
          Call records are kept only as long as they are needed to route calls, confirm delivery, settle
          referral fees, answer questions about a past call and meet legal or tax obligations. After that they are deleted
          or stripped of details that identify you. Analytics data is kept under Google Analytics retention settings.
        </p>

        <h2 className={h2}>Children&apos;s privacy</h2>
        <p>
          This site is meant for adult homeowners, renters and property managers. It is not directed to children under 13,
          and we do not knowingly collect information from them. If you believe a child has sent us details, contact us and
          we will delete them.
        </p>

        <h2 className={h2}>Cookies and analytics</h2>
        <p>When you first visit this site (outside Europe, the UK and Switzerland), a banner asks whether you want to allow analytics cookies. Visitors in Europe, the UK and Switzerland see Google&apos;s consent message instead — see &lsquo;Advertising cookies&rsquo; below. If you choose &ldquo;Accept,&rdquo; we load Google Analytics to understand how visitors use the site (pages viewed, general location, device type) so we can improve it. If you choose &ldquo;Decline,&rdquo; Google Analytics is not loaded and no analytics cookies are set. Advertising cookies are covered in the section below.</p>
        <p>You can change your choice at any time using the &ldquo;Cookie preferences&rdquo; link in the footer of any page, which re-opens the banner.</p>

        <h2 className={h2}>Advertising cookies</h2>
        <p>
          Third-party vendors, including Google, use cookies to serve ads based on a user&apos;s prior visits to this website
          or other websites. Google&apos;s use of advertising cookies enables it and its partners to serve ads to you based
          on your visit to this site and/or other sites on the Internet. You may opt out of personalised advertising by
          visiting{" "}
          <a href="https://www.google.com/settings/ads" className={link} target="_blank" rel="noopener noreferrer">
            Google Ads Settings
          </a>
          .
        </p>
        <p>
          This site shows ads from Google AdSense. The AdSense script loads on our pages (except error pages), so advertising
          cookies may be set even if you decline analytics cookies — the two are separate. The cookie banner mentions
          advertising cookies for this reason; declining analytics only stops Google Analytics.
        </p>
        <p>
          <strong className="text-ink">Consent for visitors in Europe, the UK and Switzerland.</strong> If you visit this
          site from the European Economic Area, the United Kingdom or Switzerland, you will see a consent message from Google
          (Funding Choices) asking whether you consent to personalised advertising. That message is Google&apos;s certified
          consent tool: your choice there controls whether Google and its advertising partners may use cookies for personalised
          ads. You can change that choice at any time using the &ldquo;Cookie preferences&rdquo; link in the footer, which
          re-opens Google&apos;s consent message. Visitors elsewhere see our own cookie banner instead, as described in
          &ldquo;Cookies and analytics&rdquo; above.
        </p>

        <h2 className={h2}>Your choices</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li>Decline analytics cookies, or change your choice later from the footer link.</li>
          <li>Install the Google Analytics opt-out add-on listed below to stop analytics on every site you visit.</li>
          <li>Opt out of personalised advertising through Google Ads Settings (linked above).</li>
          <li>
            Ask what information we hold about your call, or ask us to delete it, through the{" "}
            <Link href="/contact" className={link}>contact page</Link>.
          </li>
          <li>
            Read our <Link href="/terms" className={link}>terms of use</Link> for how the site and its tools may be used, and
            the <Link href="/faq" className={link}>plumbing FAQ</Link> for common questions about requesting service.
          </li>
        </ul>
      </div>

      <OfficialSources
        title="Official resources about analytics and your privacy"
        intro="This site uses Google Analytics only after you accept cookies. These pages from Google explain what it collects and how to switch it off everywhere."
        links={[sources.googlePartnerSites, sources.gaOptOut]}
      />
    </main>
  );
}
