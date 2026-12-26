import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CallButton } from "@/components/CallButton";
import { buildMetadata, truncateForMeta } from "@/lib/seo";
import { JsonLd, breadcrumbSchema, webPageSchema } from "@/lib/schema";

export const metadata = buildMetadata({
  title: "Plumbing Guides for Dallas-Fort Worth Homeowners",
  description: truncateForMeta(
    "Research-backed plumbing guides for Dallas-Fort Worth: emergency costs, burst pipes, slab leaks, sewer lines, gas safety, water heaters, freeze history, and more."
  ),
  path: "/guides",
});

const guides = [
  {
    slug: "dfw-emergency-plumbing-costs",
    title: "Emergency Plumber Cost in DFW (2026): Rates & Call-Out Fees",
    description:
      "What an emergency plumber costs in Dallas-Fort Worth: call-out fees, after-hours rates, and price ranges for common jobs.",
  },
  {
    slug: "dfw-burst-pipes",
    title: "Burst Pipes in DFW: Causes, Costs & First Steps",
    description:
      "Why burst pipes are common in Dallas-Fort Worth, what Winter Storm Uri showed, and the first steps to take.",
  },
  {
    slug: "dfw-water-shutoff-freeze-checklist",
    title: "DFW Water Shutoff & Freeze Checklist for Homeowners",
    description:
      "Find, test, and photograph your main water shutoff before a freeze: Dallas and Fort Worth valve patterns, fixture valves, hose bibs, attic pipes, condo and landlord steps, and a printable one-page checklist.",
  },
  {
    slug: "dfw-slab-leaks",
    title: "Slab Leaks in DFW – What Homeowners Need to Know",
    description:
      "Why slab leaks are uniquely common in Dallas-Fort Worth, how they are diagnosed, and what repair involves.",
  },
  {
    slug: "dfw-sewer-root-intrusion",
    title: "Sewer Line Maintenance & Root Intrusion in DFW",
    description:
      "Why DFW sewer lines are prone to root intrusion, how it is diagnosed, and how it is cleared.",
  },
  {
    slug: "dfw-freeze-history",
    title: "How Often Does DFW Actually Freeze? NWS Climate Data",
    description:
      "National Weather Service data on how many days per year Dallas-Fort Worth actually freezes, and what that means for your pipes.",
  },
  {
    slug: "dfw-gas-line-safety",
    title: "Gas Line Safety in DFW: What to Know",
    description:
      "Gas line capacity, safety steps, and what homeowners should know before adding outdoor gas appliances.",
  },
  {
    slug: "dfw-water-heater-lifespan",
    title: "DFW Water Heater Lifespan: How Long They Last",
    description:
      "How long tank and tankless water heaters last, why DFW hard water shortens that lifespan, and when to replace.",
  },
  {
    slug: "dfw-polybutylene-pipe-replacement",
    title: "Polybutylene Pipe Replacement in DFW: Signs, Risks and Cost",
    description:
      "How to spot polybutylene pipe in a Dallas-Fort Worth home, why insurers flag it, and what replacement involves.",
  },
  {
    slug: "texas-insurance-plumbing-claims",
    title: "Texas Homeowners Insurance & Plumbing Claims",
    description:
      "What Texas homeowners insurance covers (and does not cover) when a plumbing leak damages your home.",
  },
  {
    slug: "dfw-plumbing-data",
    title: "DFW Plumbing Emergency Data Report",
    description:
      "A sourced data report on Dallas-Fort Worth water hardness by city, winter freeze frequency, and population.",
  },
  {
    slug: "how-to-verify-a-texas-plumber-license",
    title: "How to Verify a Texas Plumber License (TSBPE Lookup)",
    description:
      "Check a Texas plumber's licence claim by claim: TSBPE lookup fields, licence types, insurance, and the questions to ask before work begins. PlumbingHands is a referral service; homeowners verify the provider directly.",
  },
  {
    slug: "dfw-housing-age-by-city",
    title: "DFW Housing Age by City: What It Means for Your Pipes",
    description:
      "U.S. Census data on when homes were built in DFW cities, and what that age means for galvanized steel and polybutylene pipe.",
  },
];

export default function GuidesPage() {
  const path = "/guides";

  return (
    <main className="page-shell">
      <JsonLd
        data={[
          webPageSchema(
            path,
            "Plumbing guides for Dallas-Fort Worth homeowners",
            "Research-backed plumbing guides for Dallas-Fort Worth: emergency costs, burst pipes, slab leaks, sewer lines, gas safety, water heaters, freeze history, and more."
          ),
          breadcrumbSchema([{ name: "Guides", path }]),
        ]}
      />
      <Breadcrumbs items={[{ label: "Guides", href: path }]} />

      <section className="content-section">
        <h1 className="display-title font-bold text-ink">
          Plumbing guides for Dallas-Fort Worth homeowners
        </h1>
        <p className="lead mt-6">
          Research-backed guides on the plumbing problems DFW homeowners actually
          face — costs, causes, first steps, and when to call for help.
        </p>
        <div className="mt-6">
          <CallButton location="guides-hub" />
        </div>
      </section>

      <section className="content-section">
        <ul className="grid gap-4">
          {guides.map((guide) => (
            <li
              key={guide.slug}
              className="rounded-card border border-rule bg-paper p-5"
            >
              <Link
                href={`/guides/${guide.slug}`}
                className="text-lg font-bold text-ink"
              >
                {guide.title}
              </Link>
              <p className="mt-2 text-base text-ink-2">{guide.description}</p>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
