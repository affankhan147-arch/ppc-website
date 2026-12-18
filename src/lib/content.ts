import { blogPosts, getLiveBlogPosts } from "@/data/blogPosts";
import { cities, priorityCityServiceCombos } from "@/data/cities";
import { costGuides } from "@/data/costGuides";
import { problems } from "@/data/problems";
import { services } from "@/data/services";
import { siteConfig } from "@/data/site";

export type PageKind =
  | "home"
  | "service"
  | "service-index"
  | "city-index"
  | "city"
  | "city-service"
  | "problem"
  | "cost-guide"
  | "guide"
  | "blog"
  | "legal"
  | "faq";

export type InventoryPage = {
  kind: PageKind;
  title: string;
  path: string;
  h1: string;
  description: string;
};

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}

export function getCity(slug: string) {
  return cities.find((city) => city.slug === slug);
}

export function getProblem(slug: string) {
  return problems.find((problem) => problem.slug === slug);
}

export function getCostGuide(slug: string) {
  return costGuides.find((guide) => guide.slug === slug);
}

export function getBlogPost(slug: string) {
  return blogPosts.find((post) => post.slug === slug);
}

export function cityServicePath(citySlug: string, serviceSlug: string) {
  return `/cities/${citySlug}/${serviceSlug}`;
}

export function getAllInventoryPages(): InventoryPage[] {
  const guidePages: InventoryPage[] = [
    { kind: "guide", title: "Texas Homeowners Insurance & Plumbing Claims Guide", path: "/guides/texas-insurance-plumbing-claims", h1: "Texas Homeowners Insurance guide", description: "A research-backed guide explaining what Texas homeowners insurance covers (and doesn't cover) when a plumbing leak occurs, with real TDI sources." },
    { kind: "guide", title: "DFW Plumbing Emergency Data Report", path: "/guides/dfw-plumbing-data", h1: "DFW Plumbing Emergency Data", description: "An original, sourced data report on Dallas-Fort Worth water hardness by city, winter freeze-event frequency, and the population growth driving local plumbing demand." },
    { kind: "guide", title: "Free DFW Plumbing Tools & Embeddable Widgets", path: "/tools", h1: "Free DFW Plumbing Tools & Embeddable Widgets", description: "Free tools and embeddable data widgets for Dallas-Fort Worth homeowners, real estate agents, and local site owners." },
    { kind: "guide", title: "DFW Water Leak Cost Calculator (Dallas & Fort Worth Rates)", path: "/tools/dfw-leak-cost-calculator", h1: "DFW Water Leak Cost Calculator (Dallas & Fort Worth Rates)", description: "Free calculator: see what a dripping faucet, running toilet, or hidden leak really adds to your Dallas or Fort Worth water and sewer bill, using each city's own published rates." },
    { kind: "guide", title: "Water Heater Repair or Replace Calculator (DFW)", path: "/tools/water-heater-repair-or-replace-calculator", h1: "Water Heater Repair or Replace Calculator (DFW)", description: "Free calculator: enter your water heater's age, type, and the repair it needs to see whether repairing or replacing makes more financial sense, using real 2026 cost data and the 50% replacement rule." },
    { kind: "guide", title: "Water Heater Age Lookup: Find Your Water Heater's Age by Serial Number", path: "/tools/water-heater-age-lookup", h1: "Water Heater Age Lookup: Find Your Water Heater's Age by Serial Number", description: "Free tool: enter your water heater's brand and the first 4 digits of its serial number to see its approximate manufacture date and age, using published manufacturer date-code formats." },
    { kind: "guide", title: "Sewer Line Repair Quote in DFW: Free Calculator", path: "/tools/sewer-line-repair-cost-calculator", h1: "Sewer Line Repair Quote in DFW: Free Calculator", description: "Get a sewer line repair quote in Dallas-Fort Worth: enter your line length for a free 2026 cost range — trenchless lining, pipe bursting or traditional dig." },
    { kind: "guide", title: "Whole-House Repipe Cost Calculator: PEX vs. Copper", path: "/tools/repipe-cost-calculator", h1: "Whole-House Repipe Cost Calculator: PEX vs. Copper", description: "Free calculator: enter your home's square footage and pick PEX or copper to see a real modeled cost range for a full whole-house repipe, sourced from 2026 HomeAdvisor and Angi data." },
    { kind: "guide", title: "Slab Leak Repair Cost Calculator: Relining vs. Reroute", path: "/tools/slab-leak-repair-cost-calculator", h1: "Slab Leak Repair Cost Calculator: Relining vs. Reroute", description: "Free calculator: see real 2026 cost ranges for trenchless pipe relining versus rerouting a damaged slab leak pipe, plus what leak detection costs before repair, sourced from 2026 HomeAdvisor data." },
    { kind: "guide", title: "Water Softener Cost & Sizing Calculator for DFW", path: "/tools/water-softener-cost-calculator", h1: "Water Softener Cost & Sizing Calculator for DFW", description: "Free calculator: pick your DFW city and household size to see the grain capacity you need and a real 2025/2026 installed cost range, using this site's own cited water hardness data." },
    { kind: "guide", title: "Water Filtration System Selector & Cost Calculator for DFW", path: "/tools/water-filtration-system-selector", h1: "Water Filtration System Selector & Cost Calculator for DFW", description: "Free tool: pick your DFW city and main water concern (chlorine taste, sediment, drinking-water purity) to see the right filtration system type and a real 2025/2026 installed cost range." },
    { kind: "guide", title: "Garbage Disposal Repair or Replace Cost Calculator for DFW", path: "/tools/garbage-disposal-cost-calculator", h1: "Garbage Disposal Repair or Replace Cost Calculator for DFW", description: "Free calculator: tell us what's wrong and your disposal's age to see whether repair or replacement makes more sense, plus a real 2026 HomeAdvisor-sourced cost range sized to your household." },
    { kind: "guide", title: "Water Service Line Replacement Cost Calculator (Plus Who Pays)", path: "/tools/water-service-line-cost-calculator", h1: "Water Service Line Replacement Cost Calculator (Plus Who Pays)", description: "Free calculator: enter the distance from your street or meter to your house to see a real 2026 cost range for replacing your water service line - plus who's actually responsible for it, you or the city." },
    { kind: "guide", title: "Water Pressure Regulator (PRV) Replacement Cost Calculator", path: "/tools/water-pressure-regulator-cost-calculator", h1: "Water Pressure Regulator (PRV) Replacement Cost Calculator", description: "Free calculator: pick your line size to see a real 2026 cost range for replacing a failed water pressure regulator (PRV) - plus the signs it has failed open (high pressure) or closed (low pressure)." },
    { kind: "guide", title: "Toilet Installation & Replacement Cost Calculator for DFW", path: "/tools/toilet-installation-cost-calculator", h1: "Toilet Installation & Replacement Cost Calculator for DFW", description: "Free calculator: pick your toilet type and whether you're replacing an existing one or installing where none existed, to see a real 2026 cost range from two independently checked cost guides." },
    { kind: "guide", title: "Free DFW Water Hardness Widget", path: "/tools/water-hardness-widget", h1: "Free DFW Water Hardness Widget", description: "A free, embeddable water hardness badge for DFW-area cities, sourced from real municipal water utility data." },
    { kind: "guide", title: "Free DFW Plumbing Data Badges", path: "/tools/dfw-data-badges", h1: "Free DFW Plumbing Data Badges", description: "Free, embeddable badges for DFW winter freeze risk, population growth, and water heater lifespan - sourced from real, cited data." },
    { kind: "guide", title: "Free DFW Freeze Watch Widget", path: "/tools/freeze-watch-widget", h1: "Free DFW Freeze Watch Widget", description: "A free, live-updating freeze-risk badge for Dallas-Fort Worth, sourced directly from the National Weather Service forecast." },
    { kind: "guide", title: "Free DFW Cost Guide Checklist Badges", path: "/tools/cost-guide-checklists", h1: "Free DFW Cost Guide Checklist Badges", description: "Free, embeddable badges showing how many key questions to ask before you approve emergency plumbing work in DFW, by issue type." },
    { kind: "guide", title: "DFW Emergency Plumbing Cost Guides", path: "/cost-guides", h1: "DFW Emergency Plumbing Cost Guides", description: "Six plain-language cost guides covering what affects emergency plumbing pricing in Dallas-Fort Worth and what to ask before you approve work." },
    { kind: "guide", title: "DFW Homeowner Plumbing Problem Guides", path: "/problems", h1: "DFW Homeowner Plumbing Problem Guides", description: "Plain-language guides for common DFW plumbing emergencies - warning signs, first steps, what not to do, and when it becomes urgent." },
    { kind: "guide", title: "Free DFW Emergency Warning-Sign Checklist Badges", path: "/tools/problem-checklists", h1: "Free DFW Emergency Warning-Sign Checklist Badges", description: "Free, embeddable badges highlighting the warning signs for common DFW plumbing emergencies - burst pipes, sewer backups, water heater leaks, and more." },
    { kind: "guide", title: "Burst Pipes in DFW - Why They Happen, What They Cost, What To Do First", path: "/guides/dfw-burst-pipes", h1: "Burst Pipes in DFW", description: "A research-backed guide explaining why burst pipes are so common in Dallas-Fort Worth, what Winter Storm Uri showed about the real risk, insurance coverage, and the first steps that limit damage." },
    { kind: "guide", title: "Slab Leaks in DFW - What Homeowners Need to Know", path: "/guides/dfw-slab-leaks", h1: "Slab Leaks in DFW", description: "A research-backed guide explaining why slab leaks are uniquely common in Dallas-Fort Worth, how they're diagnosed, and what homeowners can do." },
    { kind: "guide", title: "Polybutylene Pipe in DFW - Identification, Insurance, Replacement", path: "/guides/dfw-polybutylene-pipe-replacement", h1: "Polybutylene Pipe in DFW", description: "A research-backed guide to polybutylene (PB) pipe: how to identify it, why DFW homes are at added risk, insurance implications, and real replacement costs." },
    { kind: "guide", title: "Sewer Line Maintenance & Root Intrusion in DFW", path: "/guides/dfw-sewer-root-intrusion", h1: "Sewer Line Maintenance & Root Intrusion in DFW", description: "A research-backed guide explaining why DFW sewer lines are uniquely prone to root intrusion, how it's diagnosed, and what homeowners can do." },
    { kind: "guide", title: "Gas Line Safety & Capacity in DFW - What Homeowners Need to Know", path: "/guides/dfw-gas-line-safety", h1: "Gas Line Safety & Capacity in DFW", description: "A research-backed guide explaining gas line capacity, safety steps, and what homeowners should know before adding outdoor kitchens or pool heaters in DFW." },
    { kind: "guide", title: "Emergency Plumber Cost in DFW (2026): Rates & Call-Out Fees", path: "/guides/dfw-emergency-plumbing-costs", h1: "Emergency Plumber Cost in Dallas-Fort Worth", description: "What an emergency plumber costs in Dallas-Fort Worth: call-out fees, after-hours rates (1.5x-3x), and price ranges for drains, burst pipes and water heaters." },
    { kind: "guide", title: "Water Heater Lifespan & Maintenance in DFW - How Long They Really Last", path: "/guides/dfw-water-heater-lifespan", h1: "Water Heater Lifespan in DFW", description: "A research-backed guide to how long tank and tankless water heaters last, why DFW's hard water shortens that lifespan, and the maintenance that actually extends it." },
    { kind: "guide", title: "How Often Does DFW Actually Freeze? NWS Climate Data", path: "/guides/dfw-freeze-history", h1: "How Often Does DFW Actually Freeze?", description: "Official National Weather Service data on how many days per year Dallas-Fort Worth actually freezes, average first/last freeze dates, and what that means for your pipes." },
    { kind: "guide", title: "DFW Housing Age by City: What It Means for Your Pipes", path: "/guides/dfw-housing-age-by-city", h1: "DFW Housing Age by City", description: "Real U.S. Census data on the median construction year for 7 DFW cities, and what each city's typical housing age means for galvanized, polybutylene, and copper/PEX pipe risk." },
    { kind: "guide", title: "DFW Water Shutoff & Freeze Checklist for Homeowners", path: "/guides/dfw-water-shutoff-freeze-checklist", h1: "DFW Water Shutoff & Freeze Checklist", description: "Find, test, and photograph your main water shutoff before a Dallas-Fort Worth freeze: private cut-off locations, fixture valves, hose bibs, attic pipes, condo and landlord steps, and a printable checklist." }
  ];

  const legalPages: InventoryPage[] = [
    { kind: "service-index", title: "24/7 Emergency Plumbing Services in Dallas-Fort Worth", path: "/services", h1: "24/7 Emergency Plumbing Services in Dallas-Fort Worth", description: "Browse every 24/7 emergency plumbing, drain cleaning, and sewer line service available across Dallas-Fort Worth." },
    { kind: "legal", title: "Partner with PlumbingHands", path: "/partners", h1: "Partner with PlumbingHands", description: "Become a referral partner with PlumbingHands. Free referral service connecting DFW homeowners with independent local plumbing providers. Partners gain visibility and mutual referrals." },
    { kind: "home", title: `${siteConfig.brandName} | Emergency Plumbing Connections`, path: "/", h1: "Emergency plumbing help across Dallas-Fort Worth", description: "Connect with local emergency plumbing and drain cleaning providers across Dallas-Fort Worth." },
    { kind: "city-index", title: "Texas Plumbing Service Areas", path: "/cities", h1: "Emergency plumbing help by Texas location", description: "Browse Dallas-Fort Worth, Houston, Austin, San Antonio, and San Marcos service-area pages for emergency plumbing, drain, sewer, leak, toilet, and water-heater help." },
    { kind: "blog", title: "Emergency Plumbing Guides", path: "/blog", h1: "Emergency plumbing guides", description: "Helpful emergency plumbing, drain, sewer, cost, and decision guides for Dallas-Fort Worth homeowners." },
    { kind: "faq", title: "Emergency Plumbing FAQ", path: "/faq", h1: "Emergency plumbing and drain cleaning FAQ", description: "Clear answers for urgent plumbing, drain, and sewer questions." },
    { kind: "legal", title: "Contact", path: "/contact", h1: "Request a plumbing provider connection", description: "Share your city, service need, and urgency to request a local provider connection." },
    { kind: "legal", title: "Partner With Us", path: "/partner-with-us", h1: "Provider partner inquiries", description: "Partner inquiry page for real plumbing providers and service partners." },
    { kind: "legal", title: "Privacy Policy", path: "/privacy", h1: "Privacy policy", description: "How this website handles submitted service request information." },
    { kind: "legal", title: "Terms", path: "/terms", h1: "Terms of use", description: "Terms for using this provider connection website." },
    { kind: "legal", title: "Disclosure", path: "/disclosure", h1: "Provider connection disclosure", description: "Honest disclosure for this service request website." },
    { kind: "legal", title: "About Plumbing Hands", path: "/about", h1: "About Plumbing Hands", description: "How Plumbing Hands connects Dallas-Fort Worth homeowners with independent emergency plumbers, what it costs, and where we serve." }
  ];

  const servicePages = services.map((service) => ({
    kind: "service" as const,
    title: `${service.name} in ${siteConfig.marketName}`,
    path: `/services/${service.slug}`,
    h1: `${service.name} in ${siteConfig.marketName}`,
    description: service.shortAnswer
  }));

  const cityPages = cities.map((city) => ({
    kind: "city" as const,
    title: `Emergency plumbing help in ${city.name}, TX`,
    path: `/cities/${city.slug}`,
    h1: `Emergency plumbing help in ${city.name}`,
    description: `Connect with local emergency plumbing and drain cleaning providers serving ${city.name} and nearby ${siteConfig.marketName} areas.`
  }));

  const cityServicePages = priorityCityServiceCombos.flatMap((combo) => {
    const city = cities.find((item) => item.slug === combo.citySlug);
    const service = services.find((item) => item.slug === combo.serviceSlug);
    if (!city || !service) return [];
    return [{
      kind: "city-service" as const,
      title: `${service.name} in ${city.name}, TX`,
      path: cityServicePath(city.slug, service.slug),
      h1: `${service.name} in ${city.name}, TX`,
      description: `${service.shortAnswer} This ${city.name} page uses transparent service-area wording and provider availability guidance.`
    }];
  });

  const problemPages = problems.map((problem) => ({
    kind: "problem" as const,
    title: `${problem.title} | Dallas-Fort Worth plumbing help`,
    path: `/problems/${problem.slug}`,
    h1: problem.title,
    description: problem.directAnswer
  }));

  const costPages = costGuides.map((guide) => ({
    kind: "cost-guide" as const,
    title: guide.title,
    path: `/cost-guides/${guide.slug}`,
    h1: guide.title,
    description: guide.directAnswer
  }));

  const blogPages = getLiveBlogPosts().map((post) => ({
    kind: "blog" as const,
    title: post.title,
    path: `/blog/${post.slug}`,
    h1: post.title,
    description: post.directAnswer
  }));

  return [...legalPages, ...guidePages, ...servicePages, ...cityPages, ...cityServicePages, ...problemPages, ...costPages, ...blogPages];
}
