import Link from "next/link";
import { ToolServiceCta } from "@/components/ToolServiceCta";
import Image from "next/image";
import { buildMetadata, truncateForMeta } from "@/lib/seo";
import { JsonLd, breadcrumbSchema, faqSchema, webApplicationSchema, webPageSchema } from "@/lib/schema";
import { ContextualInterlinks, InternalLinks, LowRankDepth, OfficialSources } from "@/components/PageSections";
import { sources, sourcesHeading } from "@/data/externalSources";
import WaterHeaterAgeLookup from "@/components/WaterHeaterAgeLookup";
import { getArticleImage } from "@/lib/articleImages";
import { siteConfig } from "@/data/site";
import { CallButton } from "@/components/CallButton";

const PATH = "/tools/water-heater-age-lookup";
const TITLE = "Water Heater Age Lookup: Find Your Water Heater's Age by Serial Number";
const DESCRIPTION =
  "Free tool: enter your water heater's brand and the first 4 digits of its serial number to see its approximate manufacture date and age, using published manufacturer date-code formats.";

export const metadata = buildMetadata({
  title: TITLE,
  description: truncateForMeta(DESCRIPTION),
  path: PATH
});

const faqs = [
  {
    question: "Where do I find my water heater's serial number?",
    answer:
      "It's on the rating plate - a metal or paper label on the side of the tank, usually near the top, listing the model number and serial number together. The serial number (not the model number) is what encodes the manufacture date."
  },
  {
    question: "Why don't manufacturers just print the age directly?",
    answer:
      "Most water heaters don't print an install or manufacture date in plain language - only the serial number, which was originally meant for the factory's own production tracking. Homeowners and even many plumbers have to decode it the same way this tool does."
  },
  {
    question: "How accurate is this estimate?",
    answer:
      "It's built from the two most common, well-documented serial-number date-code formats (Rheem-family month+year, and A.O. Smith-family year+week), which cover the large majority of residential tank water heaters sold in the U.S. It won't be exact to the day, and a handful of older or unusual serial formats (noted in the tool) fall outside these two patterns - the rating plate itself is always the most reliable source if it also prints a date."
  },
  {
    question: "My water heater is close to or past the expected lifespan - now what?",
    answer:
      "Tank units are typically expected to last 8-12 years and tankless units 15-20, per manufacturer guidance. Once you know your unit's age from this tool, our water heater repair-or-replace calculator weighs that age against a specific repair quote using the same 50% rule manufacturers recommend."
  },
  {
    question: "Does the serial number show the install date or the manufacture date?",
    answer:
      "The manufacture date. A tank can sit in a warehouse or on a builder's lot for months before installation, so the age this tool returns is the oldest the unit can be. If you have a permit record, closing disclosure or installer sticker with an install date, that date is the better basis for warranty questions; the serial decode is the fallback when no paperwork survives."
  },
  {
    question: "What if my water heater brand is not listed in the tool?",
    answer:
      "Most residential tanks sold in the U.S. come from the Rheem or A.O. Smith families, including brands they manufacture for others, so try the parent family first. If the first four serial digits do not decode to a plausible month and year, check the rating plate again for a printed manufacture date, and photograph the plate before calling anyone - that photo lets an independent provider identify the unit without a visit."
  },
  {
    question: "Should I replace a working water heater just because of its age?",
    answer:
      "Not on age alone. A dry, quiet tank with no rust at the base and a working expansion tank can keep serving while you collect written quotes at a calm pace. Age plus warning signs - pooling water, rumbling sediment, rusty hot water, or a dripping relief valve - is the combination that justifies moving replacement up the list, especially for attic or upstairs installations where a leak does the most damage."
  }
];

export default function WaterHeaterAgeLookupPage() {
  const embed = `<a href="${siteConfig.baseUrl}${PATH}" target="_blank" rel="noopener">Water Heater Age Lookup</a> by Plumbing Hands`;

  return (
    <>
      <JsonLd
        data={[
          webPageSchema(PATH, TITLE, DESCRIPTION),
          webApplicationSchema(PATH, TITLE, DESCRIPTION),
          faqSchema(faqs, PATH),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Tools", path: "/tools" },
            { name: "Water Heater Age Lookup", path: PATH }
          ])
        ]}
      />

      <main className="page-shell">
        <div className="max-w-4xl mx-auto">
          <h1 className="display-title font-bold">{TITLE}</h1>
          <p className="lead mt-4 mb-6">
            Most homeowners have no idea how old their water heater actually is - there&apos;s rarely an install
            date written anywhere. But the serial number on the rating plate already encodes it. Pick your
            brand, enter the first 4 digits of the serial number, and see the approximate manufacture date.
          </p>

          <div className="mb-6">
            <CallButton location="tool-water-heater-age-lookup-top" />
          </div>

          <div className="photo-frame relative mt-2 mb-8 h-56 w-full sm:h-72">
            <Image
              src={getArticleImage(undefined, 172)}
              alt={`${TITLE} - Water heater rating plate showing the model and serial number used to determine its age`}
              fill
              sizes="(min-width: 1024px) 56rem, 100vw"
              className="object-cover"
              priority
            />
          </div>

          <WaterHeaterAgeLookup />
          <ToolServiceCta
            links={[
              { label: "Water heater emergency", href: "/services/water-heater-emergency" }
            ]}
          />

          <section className="content-section">
            <h2 className="text-2xl font-bold text-ink mb-3">Why the serial number, not the model number</h2>
            <p className="text-ink-2 mb-4">
              A water heater&apos;s model number identifies which product it is - capacity, fuel type, features.
              The serial number is what the factory stamped at the moment of production, and on most major
              brands its first several digits are a date code rather than a random tracking number. Rheem,
              Ruud, Richmond, and Rheem-made GE units encode month-then-year; A.O. Smith and the brands it
              manufactures (State, American, Reliance, and current Whirlpool-branded units) encode
              year-then-week. Once you know which family your brand belongs to, the same 4 digits that look
              like a random string decode into an actual date.
            </p>
            <p className="text-ink-2">
              Already know your unit is getting old and just want the repair-vs-replace math? Our{" "}
              <Link href="/tools/water-heater-repair-or-replace-calculator" className="text-accent underline">
                water heater repair-or-replace calculator
              </Link>{" "}
              takes the age this tool gives you and weighs it against a specific repair quote.
            </p>
          </section>

          <section className="content-section">
            <h2 className="text-2xl font-bold text-ink mb-3">Why DFW homeowners check this so often</h2>
            <p className="text-ink-2">
              DFW&apos;s hard water shortens water heater lifespan compared to the national average - see our{" "}
              <Link href="/guides/dfw-water-heater-lifespan" className="text-accent underline">
                DFW water heater lifespan guide
              </Link>{" "}
              for the city-by-city hardness data behind that. Knowing your unit&apos;s real age (not a guess
              based on when you moved in) is the first input into deciding whether a repair is still worth it.
            </p>
          </section>

          <section className="content-section">
            <h2 className="text-2xl font-bold text-ink mb-3">Sources</h2>
            <ul className="list-disc pl-5 text-ink-2 space-y-1">
              <li>
                <a href="https://www.waterheaterhub.com/water-heater-age-lookup/" className="underline" target="_blank" rel="noopener noreferrer">
                  Water Heater Hub: Water Heater Age Lookup
                </a>{" "}
                (Rheem-family and A.O. Smith-family serial date-code formats)
              </li>
              <li>
                <a href="https://fastwaterheater.com/blog/find-your-water-tank-age-based-on-the-brand/" className="underline" target="_blank" rel="noopener noreferrer">
                  Fast Water Heater Co.: Find Your Water Tank Age Based on the Brand
                </a>{" "}
                (independent confirmation of the same two date-code formats)
              </li>
            </ul>
          </section>

          <section className="content-section">
            <h2 className="text-2xl font-bold text-ink mb-3">Questions</h2>
            <div className="space-y-4">
              {faqs.map((f) => (
                <div key={f.question}>
                  <h3 className="text-ink font-semibold">{f.question}</h3>
                  <p className="text-ink-2">{f.answer}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="content-section">
            <h2 className="text-2xl font-bold text-ink mb-3">Share this tool</h2>
            <p className="text-ink-2 mb-3">
              Free for home inspectors, real estate agents, property managers, and local bloggers. Copy this link:
            </p>
            <pre className="bg-paper text-ink-2 text-xs p-3 overflow-x-auto"><code>{embed}</code></pre>
          </section>

          <OfficialSources
            title={sourcesHeading(TITLE, "Official resources for")}
            intro="Calculators give estimates. These official sources help with the decisions around them: confirming that the plumber who quotes the job holds a current Texas license, and checking what a typical home policy covers before you approve work."
            links={[sources.rheemWaterHeater, sources.tsbpeLookup]}
          />

          <div className="mt-10">
            <LowRankDepth path="/tools/water-heater-age-lookup" />
            <ContextualInterlinks path="/tools/water-heater-age-lookup" />
            <InternalLinks
              extra={[
                { label: "Water Heater Repair or Replace Calculator", href: "/tools/water-heater-repair-or-replace-calculator" },
                { label: "DFW water heater lifespan guide", href: "/guides/dfw-water-heater-lifespan" },
                { label: "Water heater making a popping noise? Here's why", href: "/blog/water-heater-making-popping-noise-dallas" },
                { label: "Free DFW plumbing tools", href: "/tools" },
                { label: "Water heater emergency service", href: "/services/water-heater-emergency" },
                // B3-PH-5 (2026-12-07): the license blog is the site's #2
                // click-getter (45 clicks, pos 10.2) -- link it from this
                // converting tool so its one-push-to-page-1 gets link support.
                { label: "How to verify a Texas plumber's license", href: "/guides/how-to-verify-a-texas-plumber-license" }
              ]}
            />
          </div>
        </div>
      </main>
    </>
  );
}
