import Image from "next/image";
import Link from "next/link";
import {
  AlertTriangle,
  CheckCircle2,
  Clock3,
  Droplets,
  MapPin,
  SearchCheck,
  Wrench
} from "lucide-react";
import { CallButton } from "@/components/CallButton";
import { FAQBlock, InternalLinks, OfficialSources } from "@/components/PageSections";
import { sources } from "@/data/externalSources";
import { cities } from "@/data/cities";
import { costGuides } from "@/data/costGuides";
import { emergencyFaqs, universalFaqs } from "@/data/faqs";
import { problems } from "@/data/problems";
import { services } from "@/data/services";
import { siteConfig } from "@/data/site";
import { getGridImage, getPhotoAlt, getPoolImage } from "@/lib/articleImages";
import { titleCase } from "@/lib/format";
import { buildMetadata, truncateForMeta } from "@/lib/seo";
import { JsonLd, faqSchema, webPageSchema } from "@/lib/schema";


// Homepage image fix 29 Dec 2026: verified-by-eye remaps. Pool spare segment
// (282 wrench work, 283 wrench, 286/287 tools, 288 bathtub check, 290 toilet
// cleaning, 291 toilet tank) + unused local photography (drain camera, sewer
// inspection, toilet repair, water-heater inspection, provider crew). No
// repeats: each override used once, none assigned to another page. Cards not
// listed keep their unique pool photo; remaining mismatches are a pool gap
// (see staging board), not filled with repeats or invented images.
const serviceImageOverrides: Record<string, string> = {
  "hydro-jetting": "/images/photography/drain-cleaning.webp",
  "sewer-line-repair": "/images/photography/sewer-inspection.webp",
  "tankless-water-heater-repair": "/images/photography/water-heater-inspection.webp",
  "toilet-leak-repair": "/images/photography/toilet-repair.webp",
  "whole-house-repiping": getPoolImage(286),
  "gutter-services": "/images/photography/provider-crew.webp",
};
const costImageOverrides: Record<string, string> = {
  "drain-cleaning-cost-dfw": getPoolImage(287),
  "sewer-line-clog-cost-guide": getPoolImage(283),
};
const problemImageOverrides: Record<string, string> = {
  "water-backing-up-in-shower-and-toilet": getPoolImage(291),
  "sewer-smell-in-bathroom": getPoolImage(290),
  "bathtub-drain-backing-up": getPoolImage(288),
};

const processImages: string[] = [
  "/images/process/process-step1-call-for-help.jpg",
  "/images/process/process-step2-team-dispatched.jpg",
  "/images/process/process-step3-technician-consult.jpg",
];

const urgentCards = [
  { title: "Water is actively leaking", text: "Find the nearest safe shutoff and protect electrical areas.", icon: Droplets, href: "/services/burst-pipe-emergency" },
  { title: "Drains are backing up", text: "Stop adding water and note which fixtures react together.", icon: AlertTriangle, href: "/services/emergency-drain-cleaning" },
  { title: "The toilet will not stop", text: "Close the supply valve if it turns normally and do not flush again.", icon: Clock3, href: "/services/toilet-overflow-emergency" },
  { title: "Sewer symptoms are appearing", text: "Multiple fixtures, odor, or cleanout overflow need prompt attention.", icon: Wrench, href: "/services/main-sewer-line-clog" }
];

const homeGuides = [
  { title: "Burst Pipes in DFW", href: "/guides/dfw-burst-pipes", description: "Why burst pipes are common in DFW, what Winter Storm Uri showed, and the first steps that limit damage." },
  { title: "DFW Plumbing Emergency Data Report", href: "/guides/dfw-plumbing-data", description: "Original, sourced data on DFW water hardness, winter freeze frequency, and the population growth driving demand." },
  { title: "Water Heater Lifespan in DFW", href: "/guides/dfw-water-heater-lifespan", description: "How long tank and tankless water heaters last, why DFW hard water shortens that, and how to extend it." },
  { title: "DFW Emergency Plumbing Cost Guide", href: "/guides/dfw-emergency-plumbing-costs", description: "Realistic cost ranges for common emergency plumbing services across Dallas-Fort Worth." },
  { title: "Slab Leaks in DFW", href: "/guides/dfw-slab-leaks", description: "Why slab leaks are common in DFW, how they are diagnosed, and what homeowners can do about them." },
  { title: "Texas Homeowners Insurance & Plumbing Claims", href: "/guides/texas-insurance-plumbing-claims", description: "What Texas homeowners insurance covers, and does not cover, for a plumbing leak, with real TDI sources." },
  { title: "Polybutylene Pipe in DFW", href: "/guides/dfw-polybutylene-pipe-replacement", description: "How to identify polybutylene pipe, why DFW homes are at risk, and real replacement costs." },
  { title: "Gas Line Safety & Capacity in DFW", href: "/guides/dfw-gas-line-safety", description: "Gas line capacity and safety steps to know before adding an outdoor kitchen or pool heater." },
  { title: "Sewer Line Maintenance & Root Intrusion", href: "/guides/dfw-sewer-root-intrusion", description: "Why DFW sewer lines are prone to root intrusion, how it is diagnosed, and what homeowners can do." }
];

const cityEmergencyLinks = [
  { title: "Dallas Emergency Plumber", description: "24/7 emergency plumbing service in Dallas, TX.", href: "/cities/dallas/24-hour-emergency-plumber" },
  { title: "Plano Emergency Plumber", description: "Fast response for emergency plumbing in Plano.", href: "/cities/plano/24-hour-emergency-plumber" },
  { title: "McKinney Emergency Plumber", description: "Reliable emergency plumbers serving McKinney.", href: "/cities/mckinney/24-hour-emergency-plumber" },
  { title: "Frisco Emergency Plumber", description: "Emergency plumbing services in Frisco, TX.", href: "/cities/frisco/24-hour-emergency-plumber" },
  { title: "Arlington Emergency Plumber", description: "24-hour plumbing help for Arlington residents.", href: "/cities/arlington/24-hour-emergency-plumber" },
  { title: "Fort Worth Emergency Plumber", description: "Emergency plumbers ready in Fort Worth, TX.", href: "/cities/fort-worth/24-hour-emergency-plumber" }
,
  { title: "Carrollton Emergency Plumber", description: "24/7 emergency plumbing service in Carrollton, TX.", href: "/cities/carrollton/24-hour-emergency-plumber" },
  { title: "Mansfield Emergency Drain Cleaning", description: "Fast emergency drain cleaning service in Mansfield, TX.", href: "/cities/mansfield/emergency-drain-cleaning" },
  { title: "Houston Emergency Plumber", description: "24/7 emergency plumbing service in Houston, TX.", href: "/cities/houston/24-hour-emergency-plumber" },
  { title: "Austin Emergency Plumber", description: "24/7 emergency plumbing service in Austin, TX.", href: "/cities/austin/24-hour-emergency-plumber" },
  { title: "San Antonio Emergency Plumber", description: "24/7 emergency plumbing service in San Antonio, TX.", href: "/cities/san-antonio/24-hour-emergency-plumber" }
];

export const metadata = buildMetadata({
  // Batch #1 (7 Dec 2026): homepage de-optimised for the head terms -- the
  // 24-hour service page owns "24 hour plumber" / "emergency plumber".
  // Homepage keeps brand + broad DFW positioning; it passes equity to the
  // service page through the services grid instead of competing with it.
  title: "Plumbing Hands: Plumbing Help Across Dallas-Fort Worth",
  description: truncateForMeta("Call 1-844-397-8298 — Plumbing Hands connects you with a local plumbing company for plumbing services across Dallas-Fort Worth, day or night."),
  path: "/"
});

export default function HomePage() {
  const faqs = [
    { question: "Can I request emergency plumbing service across Dallas-Fort Worth?", answer: siteConfig.serviceStatement },
    { question: "Do you connect homeowners with 24 hour plumbers or a 24/7 plumber?", answer: "Yes. Plumbing Hands connects Dallas-Fort Worth homeowners with 24 hour plumbers and 24/7 plumber support, including same day plumber service for problems that can't wait until regular business hours." },
    { question: "What plumbing problems can I call about?", answer: "Call about active leaks, drain backups, sewer symptoms, toilet overflows, burst pipes, failed shutoff valves, and urgent water-heater problems." },
    ...emergencyFaqs,
    ...universalFaqs
  ].slice(0, 9);

  return (
    <main>
      <JsonLd data={[
        // PH-S-F01: referral wording — Plumbing Hands connects the caller with
        // a local provider; it is not itself the plumber doing the work.
        webPageSchema("/", "Plumbing Help Across Dallas-Fort Worth", "Call Plumbing Hands to request plumbing help across Dallas-Fort Worth — we connect you with a local provider for drain, sewer, pipe, toilet, leak, and water-heater problems, day or night."),
        // PH-S-F09: no single-item home breadcrumb.
        faqSchema(faqs, "/")
      ]} />

      <section className="hero-field flex min-h-[620px] items-center text-ink lg:min-h-[min(calc(100svh-110px),800px)]">
        <div className="hero-photo">
          <Image src="/images/hero/hero-emergency-plumber-repair.jpg" alt="Plumber in a red shirt tightening a white plastic drain trap under a sink" fill sizes="100vw" className="object-cover object-center" priority fetchPriority="high" />
        </div>
        <div className="page-shell relative py-8 pb-24 lg:py-16 lg:pb-24">
          <article className="max-w-3xl">
            <h1 className="display-title font-bold">
              Plumbing Help Across Dallas-Fort Worth
            </h1>
            <p className="lead mt-6">
              Need a plumber in Dallas-Fort Worth? Call Plumbing Hands for active leaks and drain backups, plus sewer, toilet, burst-pipe, and water-heater problems.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <CallButton location="home-hero" label={`Call ${siteConfig.phoneDisplay}`} pagePath="/" pageType="homepage" service="Emergency plumbing" city={siteConfig.marketName} />
              <Link href="#urgent-help" className="inline-flex min-h-12 items-center justify-center rounded-pill border border-rule px-6 py-3 font-black text-ink transition-colors hover:border-accent hover:text-accent">
                Find your plumbing service
              </Link>
            </div>
            <p className="mt-8 border-t border-rule pt-5 text-sm font-bold text-ink sm:pt-6">
              <span className="whitespace-nowrap">24/7 emergency phone line,</span> <span className="whitespace-nowrap">{cities.length} Texas service areas,</span> <span className="whitespace-nowrap">{services.length} urgent plumbing services</span>
            </p>
          </article>
        </div>
      </section>

      <div className="page-shell">
        <section className="content-section" aria-label="About Plumbing Hands">
          <p className="text-sm font-black uppercase tracking-wide text-accent">What Plumbing Hands does</p>
          <h2 className="display-title mt-2 text-3xl font-bold text-ink sm:text-4xl">
            One call connects you with a local plumber.
          </h2>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-ink-2">
            Plumbing Hands is a free referral service centred on Dallas-Fort Worth, with service-area pages for Houston, Austin, San Antonio and San Marcos too. We do not
            do plumbing work. We connect you with a local plumbing company who can --
            see all <Link className="font-bold text-accent underline" href="/services">plumbing services</Link> and
            residential plumbing services we can route.
            Call day or night. Tell us the problem and your city. We help you reach
            the right provider fast.
          </p>
          <p className="mt-3 max-w-3xl leading-7 text-ink-2">
            Homeowners call about <Link className="font-bold text-accent underline" href="/services/burst-pipe-emergency">burst pipes</Link>,{" "}
            <Link className="font-bold text-accent underline" href="/services/emergency-drain-cleaning">blocked drains</Link>,{" "}
            <Link className="font-bold text-accent underline" href="/services/sewer-backup-help">sewer backups</Link>,{" "}
            <Link className="font-bold text-accent underline" href="/services/toilet-leak-repair">toilet leaks</Link> and{" "}
            <Link className="font-bold text-accent underline" href="/services/water-heater-emergency">plumber for water heater repair</Link>.
            We cover Dallas, Fort Worth, Arlington, Plano, Irving, Garland and Mesquite,
            plus the wider DFW area. Need help now? See{" "}
            <Link className="font-bold text-accent underline" href="/services/24-hour-emergency-plumber">emergency plumber and 24 hour plumber help in Dallas-Fort Worth</Link>, or a <Link className="font-bold text-accent underline" href="/services/same-day-plumber-connection">same day plumber</Link> for urgent problems that can wait until daylight.
          </p>
        </section>

        <section id="urgent-help" className="content-section">
          <h2 className="display-title text-3xl font-bold text-ink sm:text-4xl">What Needs Attention Right Now?</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {urgentCards.map(({ title, text, icon: Icon, href }) => (
              <Link key={title} href={href} className="premium-card p-5">
                <div className="flex items-center gap-3">
                  <span className="grid h-12 w-12 flex-none place-items-center rounded-xl bg-paper text-call"><Icon className="h-6 w-6" aria-hidden="true" /></span>
                  <h3 className="text-lg font-black leading-tight text-ink">{title}</h3>
                </div>
                <p className="mt-3 text-sm leading-6 text-ink-2">{text}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-black text-accent">See safe next steps</span>
              </Link>
            ))}
          </div>
        </section>

        <section className="content-section overflow-hidden p-0">
          <div className="grid lg:grid-cols-[.88fr_1.12fr]">
            <div className="media-cover diagnostic-photo" role="img" aria-label="Plumber carrying a tool bag from a white service van parked outside a brick home" />
            <div className="p-7 sm:p-10 lg:p-12">
              <h2 className="display-title text-4xl font-bold leading-tight text-ink">The Right Details Help Service Start Faster.</h2>
              <p className="mt-5 text-lg leading-8 text-ink-2">A clear description helps identify whether the problem involves one fixture, a wider drain or sewer line, a supply pipe, or a water heater.</p>
              <div className="mt-6 grid gap-3">
                {["Which fixture changed first", "Whether water is clean or contaminated", "What shutoff or cleanout is safely accessible", "Whether another fixture reacts at the same time"].map((item) => (
                  <div key={item} className="flex items-center gap-3 rounded-card border border-rule bg-paper px-4 py-3 font-bold text-ink-2"><SearchCheck className="h-5 w-5 flex-none text-accent" aria-hidden="true" />{item}</div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="services" className="content-section">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div><h2 className="display-title text-4xl font-bold text-ink">Help Organized Around Your Plumbing Problem.</h2></div>
            <Link href="/services" className="inline-flex items-center gap-2 font-black text-accent">Browse all plumbing services</Link>
          </div>
          <div className="mt-7 grid gap-4 md:grid-cols-2">
            {/* PH-G-S5: show all services, not the first 6. services.ts has
                live service pages and the site claims them — the old
                featuredServices slice(0, 6) showed only 6 cards, so the claim
                and the grid disagreed. There is no documented "featured"
                criterion, so all are carded. */}
            {services.map((service, index) => {
              const image = serviceImageOverrides[service.slug] ?? getGridImage(index);
              return (
              <article key={service.slug} className="premium-card overflow-hidden">
                <div className="relative h-48 w-full overflow-hidden">
                  <Image
                    src={image}
                    alt={`${titleCase(service.name)} in Dallas-Fort Worth`}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover object-top"
                  />
                </div>
                <div className="p-5">
                  <h3 className="text-xl font-black leading-tight text-ink">
                    <Link href={`/services/${service.slug}`}>{titleCase(service.name)}</Link>
                  </h3>
                  <p className="mt-2 line-clamp-3 leading-7 text-ink-2">{service.shortAnswer}</p>
                  <Link href={`/services/${service.slug}`} className="mt-4 inline-flex items-center gap-2 text-sm font-black text-call">Explore this service</Link>
                </div>
              </article>
              );
            })}
          </div>
        </section>

<section className="content-section">
  <h2 className="text-2xl font-black text-ink">Freeze season in Dallas-Fort Worth: protect your pipes</h2>
  <p className="lead mt-3 text-ink-2">Across Dallas-Fort Worth the average first freeze comes around November 22 and the last around March 12 (National Weather Service).</p>
  <ul className="mt-4 space-y-2 text-ink-2">
    <li className="leading-7">Pipes in exterior walls, attics, garages and crawl spaces freeze first.</li>
    <li className="leading-7">If one splits, shut off the main water valve before anything else, then call.</li>
  </ul>
  <ul className="mt-4 space-y-2">
    <li><Link className="font-bold text-accent underline" href="/services/burst-pipe-emergency">Burst pipe emergency help</Link></li>
    <li><Link className="font-bold text-accent underline" href="/blog/frozen-pipes-dallas-fort-worth-prevention-before-the-next-freeze">How to keep pipes from freezing in DFW</Link></li>
    <li><Link className="font-bold text-accent underline" href="/guides/dfw-freeze-history">How often DFW freezes (NWS data)</Link></li>
    <li><Link className="font-bold text-accent underline" href="/tools/freeze-watch-widget">Live DFW freeze watch</Link></li>
  </ul>
</section>

<section className="content-section">
  <h2 className="display-title text-4xl font-bold text-ink">Find an Emergency Plumber in Dallas-Fort Worth Near You.</h2>
  <div className="mt-7 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
    {cityEmergencyLinks.map((link) => (
      <Link key={link.href} href={link.href} className="premium-card p-5">
        <div className="flex items-center gap-3">
          <span className="grid h-12 w-12 flex-none place-items-center rounded-xl bg-paper text-call"><MapPin className="h-6 w-6" aria-hidden="true" /></span>
          <h3 className="text-lg font-black leading-tight text-ink">{link.title}</h3>
        </div>
        <p className="mt-3 text-sm leading-6 text-ink-2">{link.description}</p>
        <span className="mt-4 inline-flex items-center gap-1 text-sm font-black text-accent">View this city</span>
      </Link>
    ))}
  </div>
</section>


<section className="content-section">
  <p className="text-sm font-black uppercase tracking-wide text-accent">Popular help in Dallas and Fort Worth</p>
  <h2 className="mt-2 text-2xl font-black text-ink">Drain, sewer, burst pipe and water heater help by city</h2>
  <ul className="mt-4 grid gap-2 sm:grid-cols-2">
    <li><Link className="font-bold text-accent underline" href="/cities/dallas/emergency-drain-cleaning">Emergency drain cleaning in Dallas</Link></li>
    <li><Link className="font-bold text-accent underline" href="/cities/fort-worth/emergency-drain-cleaning">Emergency drain cleaning in Fort Worth</Link></li>
    <li><Link className="font-bold text-accent underline" href="/cities/dallas/water-heater-emergency">Water heater emergency help in Dallas</Link></li>
    <li><Link className="font-bold text-accent underline" href="/cities/fort-worth/water-heater-emergency">Water heater emergency help in Fort Worth</Link></li>
    <li><Link className="font-bold text-accent underline" href="/cities/dallas/burst-pipe-emergency">Burst pipe help in Dallas</Link></li>
    <li><Link className="font-bold text-accent underline" href="/cities/fort-worth/burst-pipe-emergency">Burst pipe help in Fort Worth</Link></li>
    <li><Link className="font-bold text-accent underline" href="/cities/dallas/sewer-backup-help">Sewer backup help in Dallas</Link></li>
    <li><Link className="font-bold text-accent underline" href="/cities/fort-worth/sewer-backup-help">Sewer backup help in Fort Worth</Link></li>
  </ul>
</section>

        <section className="content-section">
          <div className="mx-auto max-w-5xl text-center">
            <h2 className="display-title text-4xl font-bold leading-tight text-ink sm:text-5xl">Tell Us What Happened. Get Your Plumbing Service Moving.</h2>
            <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-ink-2">Share the problem, your DFW location, and the urgency by phone so the right plumbing service can be identified — there is no form to fill in.</p>
          </div>
          <ol className="mx-auto mt-9 max-w-5xl divide-y divide-rule border-y border-rule">
            {["Describe the affected fixture and urgency", "Share the DFW city or ZIP", "Discuss the right service and next step"].map((step, index) => (
              <li key={step} className="flex items-baseline gap-5 py-5 text-left"><span className="font-display text-2xl font-bold text-accent">{index + 1}</span><p className="font-bold leading-7 text-ink">{step}</p></li>
            ))}
          </ol>
        </section>

        <section className="content-section">
          <div className="text-center">
            <h2 className="display-title mx-auto max-w-4xl text-4xl font-bold leading-tight text-ink">Professional Plumbing Help Starts With One Clear Call.</h2>
            <p className="mx-auto mt-4 max-w-3xl text-lg leading-8 text-ink-2">From the first safety step to choosing the right service, PlumbingHands is a free referral service: we connect you with independent local plumbing providers offering 24 hour and same day service across Dallas-Fort Worth. We do not perform plumbing work ourselves.</p>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {["Emergency-ready guidance", "Service organized by problem", "Coverage across Dallas-Fort Worth"].map((item) => (
              <div key={item} className="premium-card flex items-center gap-4 p-6"><CheckCircle2 className="h-8 w-8 flex-none text-accent" aria-hidden="true" /><h3 className="text-xl font-black text-ink">{item}</h3></div>
            ))}
          </div>
        </section>

        <section className="content-section">
          <div className="text-center">
            <h2 className="display-title mx-auto max-w-3xl text-4xl font-bold leading-tight text-ink">Three Steps From Call To Confirmed Help.</h2>
          </div>
          <div className="mt-8 divide-y divide-rule border-y border-rule">
            {["Explain what is happening", "Share your DFW location", "Confirm the next step"].map((title, index) => (
              <article key={title} className="flex items-center gap-5 py-6 sm:gap-8">
                <div className="photo-frame relative h-24 w-36 flex-none overflow-hidden sm:h-28 sm:w-48">
                  <Image
                    src={processImages[index] ?? processImages[0]}
                    alt={["Homeowner calling PlumbingHands for a free plumbing referral","Local plumbing provider travelling to a Texas home","Plumber discussing the repair scope with a homeowner"][index] ?? getPhotoAlt(processImages[0])}
                    fill
                    sizes="(min-width: 640px) 192px, 144px"
                    className="object-cover object-top"
                  />
                </div>
                <div className="flex items-baseline gap-4">
                  <span className="font-display text-2xl font-bold text-accent">{index + 1}</span>
                  <h3 className="text-xl font-black text-ink">{title}</h3>
                </div>
              </article>
            ))}
          </div>
        </section>


        <section className="content-section">
          <div className="grid gap-8 lg:grid-cols-[.85fr_1.15fr]">
            <div>
              <h2 className="display-title text-4xl font-bold text-ink">Emergency Plumbing Service Across DFW.</h2>
              <p className="mt-4 text-lg leading-8 text-ink-2">Choose your city to find emergency plumbing service for leaks, drains, sewers, toilets, pipes, and water heaters.</p>
              <div className="mt-6 grid grid-cols-2 gap-3">
                <div className="rounded-card border border-rule bg-paper-2 p-5"><p className="text-4xl font-black text-ink">{cities.length}</p><p className="mt-1 text-sm font-bold text-muted">Texas service areas</p></div>
                <div className="rounded-card border border-rule bg-paper-2 p-5"><p className="text-4xl font-black text-ink">{services.length}</p><p className="mt-1 text-sm font-bold text-muted">urgent plumbing services</p></div>
              </div>
              <Link href="/cities" className="mt-6 inline-flex items-center gap-2 font-black text-accent">Find service in your city</Link>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {cities.slice(0, 12).map((city) => <Link key={city.slug} href={`/cities/${city.slug}`} className="premium-card flex items-center gap-3 p-4 font-black text-ink"><MapPin className="h-5 w-5 text-call" aria-hidden="true" />{city.name}</Link>)}
            </div>
          </div>
        </section>

        <section className="content-section">
          <h2 className="display-title text-4xl font-bold text-ink">Know What Can Change The Scope.</h2>
          <div className="mt-7 grid gap-4 md:grid-cols-2">
            {costGuides.map((guide, index) => (
              <Link key={guide.slug} href={`/cost-guides/${guide.slug}`} className="premium-card overflow-hidden">
                <div className="relative h-48 w-full overflow-hidden">
                  {/* Offset 161 -> pool 272-279 (spare segment): old +22 repeated service-card photos 133-137. */}
                  <Image
                    src={costImageOverrides[guide.slug] ?? getGridImage(index + 161)}
                    alt={guide.title}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover object-top"
                  />
                </div>
                <div className="p-6">
                  {/* B3-PH-2 (2026-12-07): the burst-pipe cost-guide card carries
                      the DFW-qualified anchor so the head "burst pipe repair"
                      anchor flows to the service page, not the guide. */}
                  <h3 className="text-xl font-black text-ink">{guide.slug === "burst-pipe-emergency-cost-guide" ? "Burst pipe repair cost in DFW" : guide.title}</h3>
                  <p className="mt-3 leading-7 text-ink-2">{guide.directAnswer}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section className="content-section">
          <h2 className="display-title text-4xl font-bold text-ink">Answers For The Moment Something Changes.</h2>
          <div className="mt-7 grid gap-4 md:grid-cols-2">
            {problems.slice(0, 6).map((problem, index) => (
              <Link key={problem.slug} href={`/problems/${problem.slug}`} className="premium-card overflow-hidden">
                <div className="relative h-48 w-full overflow-hidden">
                  <Image
                    src={problemImageOverrides[problem.slug] ?? getGridImage(index + 30)}
                    alt={problem.title}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover object-top"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-black text-ink">{problem.title}</h3>
                  <p className="mt-3 leading-7 text-ink-2">{problem.directAnswer}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section className="content-section">
          <h2 className="display-title text-4xl font-bold text-ink">DFW Plumbing Guides &amp; Local Data.</h2>
          <p className="mt-4 text-lg leading-8 text-ink-2">Sourced, in-depth guides on the plumbing issues that hit Dallas-Fort Worth homes hardest: from burst pipes and slab leaks to insurance coverage and water heater lifespan.</p>
          <div className="mt-7 grid gap-4 md:grid-cols-2">
            {homeGuides.map((guide) => (
              <Link key={guide.href} href={guide.href} className="premium-card p-6">
                <h3 className="text-xl font-black leading-tight text-ink">{guide.title}</h3>
                <p className="mt-3 leading-7 text-ink-2">{guide.description}</p>
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-black text-call">Read the guide</span>
              </Link>
            ))}
          </div>
        </section>

        <OfficialSources
          title="Official resources before you call an emergency plumber in Dallas"
          intro="Two minutes with these official sources can save money and stress: check the plumber's Texas license, know what your home policy usually covers, and know who to call when the break is on the city side of the meter."
          links={[sources.tsbpeLookup, sources.tdiBurstPipes, sources.dallasWater, sources.fortWorthWater]}
        />

        {/* M-16 (Batch C-ML, 2026-12-02): referral-truth wording (Day 4-6 audit, 27 Dec 2026): homeowner verifies
            provider licence/insurance directly; no vetting claim. */}
        <section className="content-section">
          <h2 className="display-title text-4xl font-bold text-ink">Confirm The Provider Before Work Begins.</h2>
          <p className="mt-4 text-lg leading-8 text-ink-2">PlumbingHands connects you with independent local providers. Confirm the provider's Texas licence, insurance, scope, written price and arrival directly before work begins. A referral connection is not a licence check.</p>
          <div className="mt-7 grid gap-4 md:grid-cols-3">
            {["Check the Texas licence on the TSBPE search", "Confirm insurance and scope in writing", "Confirm written price and arrival"].map((item) => (
              <div key={item} className="premium-card flex items-center gap-4 p-6"><CheckCircle2 className="h-8 w-8 flex-none text-accent" aria-hidden="true" /><h3 className="text-xl font-black text-ink">{item}</h3></div>
            ))}
          </div>
          <p className="mt-6 text-lg leading-8 text-ink-2">Ask for real business details, the responsible master plumber's name and licence number, service area, availability and capacity for urgent work, and verify each claim before you agree to work. <Link href="/about" className="font-bold text-accent underline">How vetting works</Link></p>
        </section>

        <FAQBlock faqs={faqs} title="Emergency plumber questions DFW homeowners ask" />
        <InternalLinks />

        <section className="content-section text-center">
          <h2 className="display-title mx-auto max-w-3xl text-4xl font-bold text-ink sm:text-5xl">Call Plumbing Hands And Get The Next Step Started.</h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-ink-2">Tell us the plumbing problem and your Dallas-Fort Worth location. The emergency line is ready for active leaks, backups, toilet, pipe, sewer, and water-heater service needs.</p>
          <div className="mt-7"><CallButton location="home-closing" label={`Call ${siteConfig.phoneDisplay}`} pagePath="/" pageType="homepage" city={siteConfig.marketName} /></div>
        </section>
      </div>
    </main>
  );
}


