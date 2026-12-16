export type Service = {
  slug: string;
  name: string;
  categorySlug: string;
  shortAnswer: string;
  urgency: string;
  symptoms: string[];
  steps: string[];
  callPrep: string[];
  commonCauses: string[];
  mistakesToAvoid: string[];
  costDiscussion: string;
  costFactors: string[];
  faqSeed: string[];
  image?: string;
  /** Search title for /services/[slug], matched to real GSC queries (layout template appends the brand). */
  seoTitle?: string;
  /** Visible H1 for /services/[slug]. Falls back to "{Name} in Dallas-Fort Worth". */
  seoH1?: string;
  /** Title + H1 for /cities/[city]/[slug]. "{city}" is replaced with the city name. */
  cityHeading?: string;
  seoDescription?: string;
  /** Opening lead paragraph for /services/[slug], aligned to the page target query (title = H1 = opening). Falls back to the generic lead. */
  seoIntro?: string;
};

export const services: Service[] = [
  {
    slug: "24-hour-emergency-plumber",
    name: "24-hour emergency plumber",
    categorySlug: "emergency-plumbing",
    shortAnswer: "24 hour plumbing services, around the clock in Dallas-Fort Worth -- if water is leaking, a drain is backing up, or a fixture cannot be used safely after hours, shut off the closest valve and request a 24 hour plumber, nights, weekends, and holidays included.",
    // Task208: "DFW" instead of "Dallas-Fort Worth" - after Task197 this metro-wide page started
    // outranking the Dallas city hub for "emergency plumber dallas" (13.7 vs 37.8). City intent
    // belongs to /cities/dallas; this page keeps the generic 24-hour intent.
    // Keyword overhaul (2026-11-15): GSC 3 months to 2026-11-11 - the
    // local-intent "emergency plumber" query: 3,937 impressions at
    // position 7.5 with 0 clicks, and the title never said "emergency plumber". Still "DFW", not Dallas (Task208).
    seoTitle: "24 Hour Plumber in DFW: Emergency Help",
    // Oct 2026 GSC: 3,933 impressions for the local-intent "emergency plumber" query at position ~7, 0 clicks.
    // The old snippet ("If water is leaking ... --...") never said emergency, DFW, or the number.
    // Ahrefs 14 Dec 2026: emergency plumber 124K/KD9, emergency plumbing
    // 77K/KD6, emergency plumbing services 51K/KD0, 24 hour plumber 23K/KD0.
    // Title/H1 already carry the exact "24 Hour Plumber" phrase; meta, intro
    // and FAQ strengthened with the other three exact phrases.
    seoDescription:
      "Emergency plumber in Dallas-Fort Worth, day or night: Plumbing Hands connects you with a 24 7 plumber for emergency plumbing services. Call {phone}.",
    seoH1: "24 Hour Plumber in DFW: Emergency Help",
    seoIntro: "Looking for an emergency plumber in Dallas-Fort Worth? Plumbing Hands is a free referral service -- we do not do plumbing work, we connect you with a local provider for emergency plumbing, day or night. Emergency plumbing services through a 24 hour plumber -- a 24 7 plumber for nights, weekends and holidays -- cover water leaking across a slab floor, a drain backing up into a tub, a burst pipe in an attic wall, or the only toilet in the house failing after hours -- shut off the closest valve first, then request help, nights, weekends, and holidays included.",
    cityHeading: "24 Hour Plumber in {city}, TX: Nights & Weekends",
    urgency: "High",
    symptoms: ["active leak", "water near electrical fixtures", "overflowing toilet", "no usable bathroom", "after-hours plumbing failure"],
    steps: ["Shut off the nearest valve if safe.", "Move items away from water.", "Avoid using backed-up fixtures.", "Call for a provider connection.", "Tell the plumber the problem, the fixture, your address, and whether water is spreading."],
    callPrep: ["Your city and nearest cross streets.", "Which fixture or pipe is affected.", "Whether water is still running.", "Photos are helpful if safe to take."],
    commonCauses: ["failed supply line", "fixture blockage", "broken shutoff valve", "frozen or stressed pipe", "main drain backup"],
    mistakesToAvoid: ["Do not keep running water to test the problem.", "Do not stand in water near electrical fixtures.", "Do not accept guaranteed pricing before diagnosis.", "Do not delay if damage is spreading."],
    costDiscussion: "Emergency plumbing cost in Dallas-Fort Worth depends on timing, diagnosis, access, parts, and whether property damage is active. Confirm dispatch, diagnostic, and repair pricing directly with the matched provider before work starts.",
    costFactors: ["time of day", "severity", "access", "parts needed", "service distance"],
    faqSeed: ["What counts as a plumbing emergency?", "Should I shut off the main water valve?", "Can I wait until morning?", "What counts as a 24-hour plumbing emergency?", "Do 24-hour plumbers charge more at night?", "What emergency plumbing services are available in DFW?", "How do I reach an emergency plumber at night in Dallas-Fort Worth?", "Is emergency plumbing available on weekends and holidays in DFW?", "How do I reach a 24 7 plumber in Dallas-Fort Worth?"]
  },
  {
    slug: "emergency-drain-cleaning",
    name: "emergency drain cleaning",
    categorySlug: "drain-cleaning",
    shortAnswer: "Emergency drain cleaning in Dallas-Fort Worth is for water backing up into a sink, tub, toilet, or floor drain, sewage coming up anywhere, or a drain that has stopped completely in a home with one usable bathroom. A single slow drain can usually wait for a same-day slot; sewage, pooling water, or every fixture affected at once cannot.",
    seoTitle: "Emergency Drain Cleaning in DFW: 24/7 Drain Service",
    seoH1: "Emergency Drain Cleaning in Dallas-Fort Worth: 24/7 Drain Service",
    seoIntro: "Emergency drain cleaning in Dallas-Fort Worth is for water backing up into a sink, tub, toilet, or floor drain, sewage coming up anywhere, or a drain that has stopped completely in a home with one usable bathroom.",
    seoDescription:
      "Emergency drain cleaning in Dallas-Fort Worth: water backing up, sewage, or a drain stopped completely. Call {phone} -- nights and weekends included.",
    cityHeading: "Drain Cleaning in {city}, TX: 24/7 Emergency Service",
    urgency: "High",
    symptoms: ["multiple slow drains", "standing water", "sewage odor", "gurgling fixtures", "overflowing cleanout", "water pooling on the floor", "backup getting worse while you watch"],
    steps: ["Stop running water into the clogged line -- if water is overflowing, use the fixture shutoff under the sink or behind the toilet, or the main shutoff if you cannot find it.", "Do not add chemical drain cleaner after backup starts -- it rarely reaches a main line blockage, can corrode pipes, and makes the job hazardous for whoever works on it next.", "Remove standing water with towels, a mop, or a wet/dry vacuum so it does not soak into flooring, drywall, or cabinets; wear gloves if sewage is involved.", "Check the other drains -- if several react at once, the problem is in the main line, and that changes what the provider brings.", "Take photos of where the water is and how high it got -- useful for the plumber and for insurance.", "Request same-day drain help and describe which fixtures are affected, whether sewage is involved, and how long it has been going on."],
    callPrep: ["Which drains are slow or backing up.", "Whether toilets, tubs, sinks, or floor drains are involved.", "Any sewer odor or outdoor cleanout overflow.", "Whether chemicals were already used.", "How long it has been going on and whether it is getting worse.", "Whether the same drain has blocked before."],
    commonCauses: ["grease buildup -- the most common kitchen drain cause in DFW, worse in winter when cold pipes harden grease faster", "hair and soap sludge in bathroom drains", "tree roots from live oaks and pecans growing into a sewer line joint", "clay soil shifting a buried pipe into a belly that collects solids", "foreign object or flushable wipes that do not break down like toilet paper", "a heavy DFW thunderstorm overwhelming a partially blocked drain", "main sewer restriction"],
    mistakesToAvoid: ["Do not pour chemicals into standing water.", "Do not run laundry or dishwasher during a backup.", "Do not keep plunging if another fixture rises.", "Do not ignore recurring slow drains.", "Do not walk through sewage water -- keep children and pets away from it.", "Do not keep running water to test whether the drain cleared."],
    costDiscussion: "Emergency drain cleaning cost in Dallas-Fort Worth depends on the method, the access, the time of day, and whether a camera inspection is included. An after-hours call usually costs more than a daytime one -- if the problem can safely wait until morning, it costs less booked that way. A straightforward clog cleared with a snake is usually under an hour; hydro jetting takes longer, typically one to two hours, because the line is cleaned in sections and tested. Ask the price first, get it in writing, and do not agree to a repair you have not been quoted. The drain cleaning cost guide carries the pricing detail.",
    costFactors: ["line location", "clog depth", "equipment needed", "after-hours timing", "repeat blockage history", "whether a camera inspection is included", "method -- snaking or hydro jetting"],
    faqSeed: ["When is a clogged drain an emergency?", "Is chemical drain cleaner safe?", "What does same-day drain cleaning include?", "Is emergency drain service available nights and weekends in DFW?", "Do you handle storm drain cleaning and kitchen drain cleaning in DFW?"]
  },
  {
    slug: "main-sewer-line-clog",
    name: "main sewer line clog",
    categorySlug: "sewer-help",
    shortAnswer: "A sewer line plumber handles main-line clogs -- several fixtures slow at once, toilet-and-tub backup, outdoor cleanout overflow, or sewer odor. Stop using water, avoid flushing toilets, and request urgent sewer line help.",
    seoTitle: "Sewer Line Plumber in DFW: Clogs & Backups",
    seoH1: "Sewer Line Plumber in Dallas-Fort Worth: Clogs & Backups",
    seoIntro: "A sewer line plumber in Dallas-Fort Worth handles main-line clogs -- several fixtures slow at once, toilet-and-tub backup, outdoor cleanout overflow, or sewer odor. Stop using water, avoid flushing toilets, and request urgent sewer line help.",
    seoDescription:
      "Several fixtures backing up at once? Call {phone} -- a main sewer line clog needs a camera check, not another plunger. Nights and weekends included.",
    cityHeading: "Main Sewer Line Clog in {city}, TX",
    urgency: "High",
    symptoms: ["toilet and tub backup", "floor drain overflow", "sewage smell", "multiple fixtures affected", "cleanout overflow"],
    steps: ["Stop using sinks, tubs, and toilets.", "Keep people away from contaminated water.", "Check the outdoor cleanout -- sewage visible there means the main line is blocked; stop using water inside.", "Call for sewer backup help."],
    callPrep: ["Which fixtures are backing up.", "Whether water rises in tubs or showers after flushing.", "Whether an outdoor cleanout is overflowing.", "How long the symptoms have been happening."],
    commonCauses: ["root intrusion", "collapsed or bellied pipe", "grease and sludge buildup", "foreign object", "heavy rain inflow"],
    mistakesToAvoid: ["Do not keep flushing toilets.", "Do not use every fixture to locate the clog.", "Do not touch contaminated water without protection.", "Do not assume it is only one fixture if multiple drains react."],
    costDiscussion: "Main sewer line clog cost can vary widely because clearing, camera inspection, access, and cleanup are separate considerations. Ask the provider what is included before authorizing work.",
    costFactors: ["main line access", "camera inspection need", "root intrusion", "line depth", "cleanup complexity"],
    faqSeed: ["How do I know it is the main sewer line?", "Is a sewer backup dangerous?", "Will drain cleaning fix a main line clog?"]
  },
  {
    slug: "toilet-overflow-emergency",
    name: "toilet overflow emergency",
    categorySlug: "emergency-plumbing",
    shortAnswer: "For an overflowing toilet, turn the toilet supply valve clockwise, avoid repeated flushing, and call if water keeps rising or other drains are backing up.",
    seoTitle: "Toilet Overflow Emergency in DFW",
    seoH1: "Toilet Overflow Emergency in Dallas-Fort Worth",
    seoDescription:
      "Toilet overflowing in Dallas-Fort Worth? Turn the supply valve clockwise, do not flush again -- call {phone} if water keeps rising or other drains back up.",
    seoIntro: "A toilet overflow emergency in Dallas-Fort Worth means water rising in the bowl or onto the floor -- turn the toilet supply valve clockwise, avoid repeated flushing, and call if water keeps rising or other drains are backing up.",
    urgency: "High",
    symptoms: ["bowl keeps filling", "water on floor", "toilet backs into tub", "repeated overflow", "sewage odor"],
    steps: ["Turn off the toilet supply valve.", "Lift the tank float if needed.", "Do not flush again.", "Call if backup continues."],
    callPrep: ["Whether the toilet supply valve works.", "Whether a tub or shower backs up too.", "Whether the water is clean or dirty.", "How many toilets are affected."],
    commonCauses: ["fixture clog", "blocked toilet trap", "main line restriction", "failed fill valve", "foreign object"],
    mistakesToAvoid: ["Do not flush repeatedly.", "Do not keep plunging if dirty water rises elsewhere.", "Do not mix chemicals with toilet water.", "Do not ignore sewage odor."],
    costDiscussion: "Toilet overflow cost depends on whether the issue is isolated to the toilet or tied to a deeper drain or sewer line problem. Cleanup and fixture repair may be separate from clearing the blockage.",
    costFactors: ["clog depth", "fixture condition", "floor cleanup", "main line involvement", "time of service"],
    faqSeed: ["How do I stop a toilet from overflowing?", "When is toilet overflow a sewer issue?", "Should I use a plunger?"]
  },
  {
    slug: "burst-pipe-emergency",
    name: "burst pipe emergency",
    categorySlug: "emergency-plumbing",
    shortAnswer: "For a burst pipe in DFW, call a burst pipe plumber fast -- shut off the main water valve first if safe, keep people away from wet electrical areas, and request an emergency burst-pipe connection as soon as possible.",
    // Keyword overhaul (2026-11-15): GSC 3 months - "burst pipe repair" 1,530 impressions (pos 35.6), "burst pipe
    // plumber" 1,013 (48.1), "emergency pipe repair" 636 (35.7). Lead with the biggest query. Semrush "frozen pipe
    // repair" 1.9K/mo, KD 9 stays in the snippet (Task245).
    seoTitle: "Burst Pipe Repair in DFW: 24/7 Burst Pipe Plumber",
    seoDescription:
      "Burst or frozen pipe in Dallas-Fort Worth? Shut off the main water valve, then call {phone} for 24/7 burst pipe and emergency pipe repair.",
    seoH1: "Burst Pipe Repair in Dallas-Fort Worth: 24/7 Emergency Plumber",
    seoIntro: "Burst pipe repair in Dallas-Fort Worth starts with the main water valve: shut it off first if safe, keep people away from wet electrical areas, and request an emergency burst-pipe connection as soon as possible.",
    cityHeading: "Burst Pipe Repair in {city}, TX: Emergency Plumber",
    urgency: "High",
    symptoms: ["water spraying", "ceiling leak", "wall swelling", "sudden pressure loss", "water meter spinning"],
    steps: ["Shut off the main water valve if you can reach it safely.", "Turn off electricity near standing water if safe.", "Open a low faucet to drain pressure.", "Call for urgent pipe help."],
    callPrep: ["Where water is appearing.", "Whether the main shutoff is closed.", "Pipe material if known.", "Whether ceiling, wall, or slab access may be involved."],
    commonCauses: ["freeze stress", "corrosion", "high pressure", "failed fitting", "accidental damage"],
    mistakesToAvoid: ["Do not leave the main water on.", "Do not touch wet switches or outlets.", "Do not patch over active pressure.", "Do not wait if ceilings or walls are swelling."],
    costDiscussion: "Burst pipe repair cost depends on where the pipe broke, how hard it is to reach, the pipe material, and whether walls, ceilings, or a slab have to be opened. Water mitigation is usually billed separately from the plumbing repair itself.",
    costFactors: ["pipe location", "wall or slab access", "material type", "water damage", "after-hours timing"],
    faqSeed: ["Where is my main shutoff valve?", "Is a burst pipe an emergency?", "What should I do before help arrives?", "When should I call a burst pipe plumber instead of waiting?"]
  },
  {
    slug: "water-heater-emergency",
    name: "water heater emergency",
    categorySlug: "emergency-plumbing",
    shortAnswer: "A plumber for water heater repair in DFW handles a leaking water heater, no hot water, or an unsafe unit -- shut off water and power or gas if safe, then request help for inspection or repair.",
    // Task245 (2026-11-14): Semrush "emergency hot water heater repair" 3.6K/mo, KD 6; PH ranked ~16.
    seoTitle: "Plumber for Water Heater Repair in DFW",
    seoH1: "Plumber for Water Heater Repair in Dallas-Fort Worth",
    seoIntro: "Need a plumber for water heater repair in Dallas-Fort Worth? Plumbing Hands is a free referral service -- we do not do plumbing work. We connect you with a local provider for a leaking water heater, no hot water, or an unsafe unit. Shut off water and power or gas if safe, then call {phone}. Emergency water heater repair help is available day or night, whether yours is a 40 gallon water heater or a 50 gallon water heater -- share the size from the label when you call. Size is the decision most homeowners get wrong under pressure, so it helps to understand the two common tank sizes before an emergency forces the choice. A 40 gallon water heater suits many smaller households, while a 50 gallon water heater gives more stored hot water for larger families, soaking tubs, and back-to-back showers with laundry running. What matters is not just gallons but first-hour rating: how much hot water the unit can deliver in the first hour, combining stored water and recovery speed. Gas models generally recover faster than electric models of the same size, which is why a 40 gallon gas unit can serve a household that would run a 40 gallon electric unit cold. A 50 gallon electric water heater is a common step up where electrical supply limits options, and a 40 gallon electric water heater remains fine for one or two bathrooms with modest simultaneous use. DFW conditions shorten tank life in predictable ways: hard water drops sediment on the tank floor, making popping and rumbling noises and insulating the burner or element from the water; anode rods sacrifice themselves to corrosion and, once consumed, the tank itself rusts; and high household water pressure stresses valves and fittings. Signs a tank is near the end include rusty hot water, water pooling at the base, a leaking temperature-and-pressure relief valve, and age beyond the warranty period. A leak from a fitting or valve can often be repaired, while a leak from the tank body itself means replacement, because the steel shell has corroded through. Safety steps stay the same whatever the size: shut off water to the heater, switch off the breaker or close the gas valve if you can do so safely, keep clear of standing water near electrical parts, and never relight a gas unit if you smell gas. Prevention includes flushing sediment, checking the anode rod, keeping the area around the heater clear, and knowing where the shutoff valves are before you need them. Planning the replacement before failure saves the worst decisions. Note the current size, fuel, venting type and location, measure access through doors and attic hatches, and check whether a larger tank physically fits where the old one sits. Garage and attic installations in DFW need attention to drain pans, discharge piping and clearance, and code requirements may have changed since the original unit went in, which is why a like-for-like swap is not always the whole job. If hot water runs out daily, the answer may be a larger tank, a faster-recovery model, or fixing a failed element or dip tube rather than assuming the tank is finished. Conversely, a household that has shrunk may not need to replace 50 gallons with 50 gallons. Ask the provider to explain first-hour rating against your actual morning peak: showers, laundry, dishwasher and baths in the same hour. That conversation, held before authorising, is how you avoid buying the wrong size twice.",
    seoDescription:
      "Need a plumber for water heater repair in Dallas-Fort Worth? Plumbing Hands is a free referral service connecting you with a local provider for leaking, no-hot-water and unsafe units. Call {phone}.",
    cityHeading: "Emergency Water Heater Repair in {city}, TX",
    urgency: "Medium",
    symptoms: ["tank leaking", "no hot water", "rusty water", "popping sounds", "water near heater"],
    steps: ["Turn off water to the heater.", "Turn off power or gas if safe.", "Avoid standing water near electrical parts.", "Call for water heater help."],
    callPrep: ["Tank or tankless type.", "Approximate age and size.", "Whether water is actively leaking.", "Whether gas, breaker, or shutoff is accessible."],
    commonCauses: ["tank corrosion", "failed valve", "heating element issue", "sediment buildup", "supply connector leak"],
    mistakesToAvoid: ["Do not touch electrical components near water.", "Do not relight gas if you smell gas.", "Do not assume a tank leak can always be repaired.", "Do not ignore rusty or expanding leaks."],
    costDiscussion: "Water heater emergency cost depends on repair versus replacement, tank size, access, parts, and code requirements. Confirm whether the provider can explain options before work begins. The written quote should state tank size and fuel type, whether expansion tank, drain pan, venting or code upgrades are included, permit and disposal of the old unit, and warranty terms for tank and labour. Comparing a repair price against a replacement price only makes sense with the unit age and leak source stated, so ask for both options where repair is genuinely possible. Plumbing Hands is a referral service; the matched provider confirms the final price before work begins.",
    costFactors: ["tank age", "leak location", "repair versus replacement", "capacity", "code requirements"],
    faqSeed: ["Should I replace a 40 gallon water heater or a 50 gallon water heater?", "Is a leaking water heater an emergency?", "Should I turn off the breaker?", "Can a water heater leak be repaired?", "Do you repair hot water heaters or only replace them?", "What should I do first if my water heater stops making hot water?", "What first-hour rating do I need from a 50 gallon water heater?", "How long does a 40 gallon water heater last in DFW hard water?", "Can a leaking water heater tank be repaired or must it be replaced?", "Why does my water heater pop and rumble when heating?"]
  },
  {
    slug: "sewer-backup-help",
    name: "sewer backup help",
    categorySlug: "sewer-help",
    shortAnswer: "A sewer backup can expose people to contaminated water and often points to a blocked or broken sewer line. Stop using plumbing fixtures, keep the area clear, and request urgent sewer repair guidance.",
    seoTitle: "Sewer Backup Plumber in DFW: Backed-Up Toilets & Drains",
    seoH1: "Sewer Backup Plumber in Dallas-Fort Worth",
    seoDescription:
      "Sewer backup in Dallas-Fort Worth? Stop using fixtures, keep clear of contaminated water -- call {phone} for urgent sewer repair guidance.",
    seoIntro: "Sewer backup help in Dallas-Fort Worth is for sewage backing into tubs, toilets, or floor drains -- stop using plumbing fixtures, keep the area clear of contaminated water, and request urgent sewer repair guidance.",
    cityHeading: "Sewer Backup Plumber in {city}, TX",
    urgency: "High",
    symptoms: ["sewage in tub", "floor drain backup", "strong odor", "slow drains throughout home", "gurgling toilets"],
    steps: ["Stop all water use.", "Keep children and pets away.", "Avoid DIY cleanup of contaminated water.", "Call for sewer help."],
    callPrep: ["Where sewage or dirty water appears.", "Whether multiple fixtures are affected.", "Any outdoor cleanout overflow.", "Photos of affected areas if safe."],
    commonCauses: ["main sewer blockage", "root intrusion", "city line surcharge", "broken lateral", "heavy rain inflow"],
    mistakesToAvoid: ["Do not keep using water.", "Do not let people walk through contaminated water.", "Do not pour chemicals into backed-up drains.", "Do not delay if backup spreads."],
    costDiscussion: "Sewer backup costs may include clearing the line, diagnosing the cause, and cleanup. Those services can be priced separately, so confirm scope with the provider.",
    costFactors: ["backup severity", "line blockage", "cleanup needs", "camera inspection", "access"],
    faqSeed: ["What should I do during a sewer backup?", "Who handles sewer backup cleanup?", "Can rain cause sewer backup?", "How much does it cost to fix a sewer backup in DFW?"]
  },
  {
    slug: "commercial-emergency-plumbing",
    name: "commercial emergency plumbing",
    categorySlug: "emergency-plumbing",
    shortAnswer: "A commercial plumber in DFW helps businesses when plumbing stops operations -- drain backups, restrooms out of service, water-heater failure, and leaks that stop work. A commercial plumbing contractor covers the fixtures and equipment a business depends on, and businesses should call quickly when plumbing affects customers or risks property damage, since downtime and code compliance matter.",
    // Ahrefs 14 Dec 2026: commercial plumbing 15K/KD0, commercial plumbing
    // services 14K/KD0, commercial plumber 6.3K/KD0.
    seoTitle: "Commercial Plumbing Services in DFW: 24/7 Help",
    seoH1: "Commercial Plumbing in Dallas-Fort Worth: 24/7 Help",
    seoDescription:
      "Commercial plumbing services in Dallas-Fort Worth: Plumbing Hands connects you with a commercial plumber for backups, restrooms and leaks. Call {phone}.",
    seoIntro: "Commercial plumbing in Dallas-Fort Worth is for the moment plumbing stops a business working -- a restaurant kitchen drain backing up during service, restrooms out of use in an office or retail unit, a water heater failing, or a leak spreading across a shop floor. Plumbing Hands is a free referral service: we do not do plumbing work, we connect you with a local provider for commercial plumbing services, and a commercial plumber who covers the fixtures, grease lines and equipment your premises depend on. Call quickly when plumbing affects customers, tenants or code compliance.",
    urgency: "High",
    symptoms: ["restroom shutdown", "kitchen drain backup", "water on floor", "tenant complaints", "business interruption"],
    steps: ["Stop affected equipment.", "Block off unsafe areas.", "Document impacted fixtures.", "Request commercial plumbing help."],
    callPrep: ["Business type and open hours.", "Which fixtures or equipment are affected.", "Whether customers or tenants are impacted.", "Access instructions for the provider."],
    commonCauses: ["high fixture use", "grease line buildup", "failed flush valve", "supply line break", "main drain restriction"],
    mistakesToAvoid: ["Do not leave unsafe wet areas open.", "Do not run equipment tied to backed-up drains.", "Do not promise tenants a fixed repair time without confirmation.", "Do not ignore recurring business interruptions."],
    costDiscussion: "Commercial emergency plumbing cost depends on business hours, fixture count, access, equipment, and downtime needs. Ask about after-hours options and what is included in the visit.",
    costFactors: ["business hours", "fixture count", "access", "required equipment", "downtime impact"],
    faqSeed: ["When should a business call an emergency plumber?", "Can work happen after hours?", "What information should a manager provide?", "What commercial plumbing work do you cover?", "Do you handle commercial plumbing maintenance?", "What should a business do first in a drain backup?", "What commercial plumbing services do you cover?", "How do I reach a commercial plumber in Dallas-Fort Worth after hours?"]
  },
  {
    slug: "same-day-plumber-connection",
    name: "same-day plumber connection",
    categorySlug: "emergency-plumbing",
    shortAnswer: "A same-day plumber connection routes urgent non-life-safety plumbing needs to available local providers for issues that need prompt attention.",
    // Ahrefs 14 Dec 2026: same day plumber 16K/KD7 (exact phrase, no hyphen).
    seoTitle: "Same Day Plumber in DFW: Fast Plumbing Help",
    seoH1: "Same Day Plumber in Dallas-Fort Worth",
    seoDescription:
      "Need a same day plumber in Dallas-Fort Worth? Plumbing Hands connects you with a local provider for urgent leaks, drains and water heaters. Call {phone}.",
    seoIntro: "Need a same day plumber in Dallas-Fort Worth? Plumbing Hands is a free referral service -- we do not do plumbing work, we connect you with a local provider the same day where availability allows. A same day plumber fits the problems that cannot wait for a routine booking but are not flooding the house: a toilet that will not flush in a one-bathroom home, a slow drain getting worse before guests arrive, a water heater that has gone cold, or a small leak you have already shut off at the valve. Availability is confirmed with the provider, never guaranteed.",
    cityHeading: "Same-Day Plumber in {city}, TX",
    urgency: "Medium",
    symptoms: ["urgent leak", "no usable fixture", "slow drain worsening", "water heater issue", "fixture failure"],
    steps: ["Identify the affected fixture.", "Describe the urgency clearly.", "Share your city and service need.", "Request a provider connection."],
    callPrep: ["City and service need.", "Preferred timing.", "Whether water damage is active.", "Photos or notes about the issue."],
    commonCauses: ["fixture wear", "minor active leak", "slow clog", "water heater trouble", "shutoff failure"],
    mistakesToAvoid: ["Do not describe an active emergency as routine.", "Do not hide prior chemical use.", "Do not wait if water is spreading.", "Do not assume same-day availability is guaranteed."],
    costDiscussion: "Same-day plumbing cost depends on urgency, availability, distance, and the actual diagnosis. Same-day connection does not guarantee a specific price or arrival time.",
    costFactors: ["availability", "problem type", "service area", "parts", "timing"],
    faqSeed: ["How does a plumber connection work?", "Is same-day service guaranteed?", "What details should I share?", "What problems can a same day plumber usually handle in DFW?"]
  },
  {
    slug: "sink-and-shower-drain-backup",
    name: "sink and shower drain backup",
    categorySlug: "drain-cleaning",
    shortAnswer: "When a sink and shower back up together, the problem may be deeper than one fixture. Stop water use and request drain guidance.",
    seoTitle: "Sink & Shower Drain Backup in DFW: Causes & Help",
    seoH1: "Sink & Shower Drain Backup in Dallas-Fort Worth",
    seoDescription:
      "Sink and shower backing up together in Dallas-Fort Worth? The clog is often deeper than one fixture -- what to check and when to call for drain help.",
    seoIntro: "Sink and shower drain backup in Dallas-Fort Worth means a sink and shower backing up together -- the problem may be deeper than one fixture. Learning how to clean shower drain hair and soap buildup helps one slow shower drain, and how to unclog shower drain traps is a first step, but a sink drain and shower backing up together point deeper: stop water use and request drain guidance. Plumbing Hands is a free referral service -- we connect you with a local provider. A single slow shower drain is usually a surface problem: hair wraps around the drain crossbars, soap and conditioner bind it into a mat, and hard DFW water adds mineral crust that narrows the opening week by week. That is why learning how to clean shower drain buildup properly matters before reaching for chemicals. Start by removing the drain cover, pulling the hair mat out with a plastic drain stick or needle-nose pliers, and flushing with hot water. A bathroom sink drain slows for a different reason: toothpaste, shaving cream, hair and soap collect on the pop-up stopper rod inside the tailpiece, so cleaning that rod often restores flow without touching the trap. Kitchen sink drain lines collect grease that cools and hardens on the pipe wall, which is why a kitchen sink can drain slowly even when bathroom fixtures are fine. The picture changes when fixtures interact. If running the bathroom sink makes the shower drain gurgle or fill, or flushing the toilet raises water in the tub, the blockage sits in the shared branch line or beyond it, past the point a drain stick can reach. In many Dallas-Fort Worth homes built on slab foundations, that shared line runs under concrete, so repeated snaking from above without a camera can waste visits. Warning signs that mean stop and call include dirty water rising in the lowest fixture, a sewage smell, multiple slow drains on the same side of the house, and a clogged shower drain that returns within days of cleaning. Prevention is unglamorous and effective: fit a hair catcher over every shower drain, wipe grease into the trash instead of the kitchen sink, run hot water after greasy washing-up, and clean pop-up stoppers every few months. Avoid caustic drain cleaners in a backed-up line: they sit in standing water, can damage older pipe and seals, and make the line hazardous for whoever opens it next. How a provider works through this is methodical. They confirm which fixtures interact, check the toilet for gurgling, look for an accessible cleanout, and decide whether to cable the branch line, inspect with a camera, or address the main line. That order matters because clearing the wrong section gives a day of relief and the same backup next week. If dirty water has entered the tub or shower, treat it as contaminated: keep children and pets away, do not run laundry or the dishwasher into the same line, and do not try to force the blockage through with more water. Older DFW homes may have galvanised or cast iron branch lines narrowed by decades of scale, while newer slab homes hide the shared line under concrete, so the same symptom can need very different access. Ask what was found and what prevention fits your house, whether that is hair catchers, grease habits, or a camera check of a line that keeps failing. A clear explanation of cause, location and next steps is the difference between a solid fix and a recurring bill.",
    urgency: "Medium",
    symptoms: ["sink backs into tub", "shower fills when sink runs", "bathroom odor", "slow shared drain", "recurring clog"],
    steps: ["Stop running water.", "Check if other fixtures are affected.", "Avoid chemicals after backup.", "Call for drain help."],
    callPrep: ["Which sink and shower are affected.", "Whether toilets gurgle.", "Whether water is dirty or clean.", "How often the backup returns."],
    commonCauses: ["shared branch clog", "hair buildup", "soap sludge", "venting issue", "main line restriction"],
    mistakesToAvoid: ["Do not keep running water to force the clog.", "Do not add chemicals to a backed-up shower.", "Do not ignore toilet gurgling.", "Do not assume it is only a surface clog."],
    costDiscussion: "Shared drain backup cost depends on where the blockage sits and whether the main line is involved. Ask whether the provider is clearing a fixture branch or diagnosing a wider line issue. Cost also depends on whether the provider clears one fixture trap or the shared branch, whether a camera inspection is needed to find a deeper restriction, and whether the same line has clogged repeatedly, which can point to scale, a bellied section or root entry that simple clearing will not cure. Ask what was found, where the blockage sat, and what would stop it returning, and get that scope in writing before work starts. Plumbing Hands does not set the price: the matched local provider quotes after diagnosis, and you approve before work begins.",
    costFactors: ["shared line access", "clog depth", "equipment", "repeat issue", "building layout"],
    faqSeed: ["Why do sink and shower drains back up together?", "Is it a main line problem?", "Should I snake it myself?", "How to clean shower drain buildup safely?", "How to unclog shower drain traps without chemicals?", "Why does my shower drain clog again so soon after cleaning?", "Can hard water make sink and shower drains slower in DFW?", "When is a slow shower drain a main line warning sign?", "How often should shower drain covers and hair catchers be cleaned?"]
  },
  {
    slug: "emergency-plumbing-under-200",
    name: "emergency plumbing under 200",
    categorySlug: "emergency-plumbing",
    shortAnswer: "Some emergency plumbing visits can stay under $200 -- a simple diagnosis, a minor clearing, or shutting off water and making a leak safe -- but whether a visit stays under $200 depends on the diagnosis, parts, timing, and access, so confirm the price with the matched provider before work starts.",
    seoTitle: "Emergency Plumbing Under $200 in DFW: What a Visit Can Cover",
    seoH1: "Emergency Plumbing Under $200 in Dallas-Fort Worth",
    seoDescription:
      "Some emergency plumbing visits in Dallas-Fort Worth can stay under $200 -- a simple diagnosis, a minor clearing, or making a leak safe. Confirm the price with your provider first.",
    seoIntro: "Emergency plumbing under $200 in Dallas-Fort Worth is possible for a simple diagnosis, a minor clearing, or shutting off water and making a leak safe -- whether a visit stays under $200 depends on the diagnosis, parts, timing, and access, so confirm the price with the matched provider before work starts.",
    urgency: "Medium",
    symptoms: ["urgent leak", "no hot water", "slow drain worsening", "fixture failure", "water heater issue"],
    steps: ["Shut off the nearest valve if safe.", "Describe the problem and your budget clearly.", "Ask what the visit includes.", "Request a provider connection."],
    callPrep: ["City and service need.", "What the problem is and when it started.", "Whether water damage is active.", "Photos or notes about the issue."],
    commonCauses: ["fixture wear", "minor active leak", "slow clog", "water heater trouble", "shutoff failure"],
    mistakesToAvoid: ["Do not accept guaranteed pricing before diagnosis.", "Do not hide prior chemical use.", "Do not wait if water is spreading.", "Do not assume a price cap covers parts or after-hours work."],
    costDiscussion: "Whether an emergency plumbing visit stays under $200 depends on timing, diagnosis, access, parts, and whether property damage is active. Costs vary and must be confirmed directly with the matched provider before work starts -- a price mentioned online is not a quote for your home.",
    costFactors: ["time of day", "diagnosis", "parts needed", "access", "service distance"],
    faqSeed: ["Can emergency plumbing stay under $200?", "What does an emergency visit include?", "How do I keep the cost down?"]
  },
  {
    slug: "toilet-backup",
    name: "toilet backup",
    categorySlug: "emergency-plumbing",
    shortAnswer: "A toilet backing up means water or waste comes back into the bowl. It does not flush away. The cause is usually a clog in the toilet trap. It may be a blocked branch line. It may be a main sewer restriction. The pattern tells you which. One toilet alone points to the fixture. Several fixtures together point to the main line. Stop flushing. Avoid using other fixtures. Request help if water keeps rising. Request help if other drains back up too.",
    // M-18 (Batch C-ML, 2026-12-02): differentiated from toilet-overflow-emergency
    // (active overflow, call-now intent) -- this page is the diagnostic angle:
    // why it keeps backing up, and whether the cause is the fixture or the main line.
    seoTitle: "Toilet Backing Up in DFW: Causes & When It's the Main Line",
    seoH1: "Toilet Backing Up in Dallas-Fort Worth: Causes & When It's the Main Line",
    seoIntro: "Toilet backing up in Dallas-Fort Worth usually means a clog in the toilet trap, a blocked branch line, or a main sewer restriction -- one toilet alone points to the fixture, several fixtures together points to the main line. Stop flushing, avoid using other fixtures, and request help if water keeps rising.",
    seoDescription:
      "Toilet backing up? Work out whether it is the toilet trap, a branch line or the main sewer -- and what to check before you call a plumber.",
    urgency: "High",
    symptoms: ["toilet backs up after flushing", "water rises in bowl", "sewage odor", "tub or shower backs up too", "gurgling fixtures"],
    steps: ["Stop flushing the toilet.", "Turn off the toilet supply valve if water keeps rising.", "Do not use other fixtures until the cause is known.", "Call for toilet backup help."],
    callPrep: ["Whether the toilet supply valve works.", "Whether a tub or shower backs up too.", "Whether the water is clean or dirty.", "How many toilets are affected."],
    commonCauses: ["fixture clog", "blocked toilet trap", "main line restriction", "foreign object", "failed fill valve"],
    mistakesToAvoid: ["Do not flush repeatedly.", "Do not keep plunging if dirty water rises elsewhere.", "Do not mix chemicals with toilet water.", "Do not ignore sewage odor."],
    costDiscussion: "Toilet backup cost depends on whether the issue is isolated to the toilet or tied to a deeper drain or sewer line problem. Cleanup and fixture repair may be separate from clearing the blockage, so confirm scope with the provider before work starts.",
    costFactors: ["clog depth", "fixture condition", "floor cleanup", "main line involvement", "time of service"],
    faqSeed: ["Why is my toilet backing up?", "When is toilet backup a sewer issue?", "Should I use a plunger?"]
  },
  {
    slug: "water-heater-not-heating",
    name: "water heater not heating",
    categorySlug: "emergency-plumbing",
    shortAnswer: "A water heater that is not heating usually has a short list of causes. The heating element may have failed. The thermostat may have tripped. The pilot light may not stay lit. There may be a gas supply problem, or heavy sediment. Run the safe first checks. Check the breaker, the gas supply, and the pilot light. Then describe what you found when you request water heater help. The provider then arrives knowing what to look for.",
    // M-18 (Batch C-ML, 2026-12-02): differentiated from water-heater-emergency
    // (leak / no-hot-water emergency, call-now intent) -- this page is the
    // troubleshooting angle: diagnose the cause first, then decide repair vs replace.
    seoTitle: "Water Heater Not Heating in DFW: Causes & First Checks",
    seoH1: "Water Heater Not Heating in Dallas-Fort Worth: Causes & First Checks",
    seoIntro: "Water heater not heating in Dallas-Fort Worth usually comes down to a failed heating element, a tripped thermostat, a pilot light that will not stay lit, a gas supply problem, or heavy sediment. Run the safe first checks -- breaker, gas supply, pilot light -- then describe what you found.",
    seoDescription:
      "Water heater not heating? The usual causes -- failed element, thermostat, pilot light or sediment -- and the safe first checks before you call.",
    urgency: "Medium",
    symptoms: ["no hot water", "lukewarm water only", "pilot light will not stay lit", "popping sounds", "water near heater"],
    steps: ["Check whether the breaker is tripped or the gas supply is on.", "Do not relight gas if you smell gas.", "Avoid standing water near electrical parts.", "Call for water heater help."],
    callPrep: ["Tank or tankless type.", "Approximate age and size.", "Whether water is actively leaking.", "Whether gas, breaker, or shutoff is accessible."],
    commonCauses: ["failed heating element", "thermostat failure", "pilot light issue", "sediment buildup", "gas supply problem"],
    mistakesToAvoid: ["Do not touch electrical components near water.", "Do not relight gas if you smell gas.", "Do not assume a tank leak can always be repaired.", "Do not ignore rusty or expanding leaks."],
    costDiscussion: "Water heater repair cost depends on repair versus replacement, tank size, access, parts, and code requirements. Costs vary and must be confirmed directly with the matched provider -- ask whether the provider can explain options before work begins.",
    costFactors: ["tank age", "repair versus replacement", "parts needed", "capacity", "code requirements"],
    faqSeed: ["Why is my water heater not heating?", "Is a water heater that stopped heating an emergency?", "Can a water heater be repaired?"]
  },
  {
    slug: "burst-pipe-what-to-do",
    name: "burst pipe what to do",
    categorySlug: "emergency-plumbing",
    shortAnswer: "When a pipe bursts, the first ten minutes matter more than the repair itself: shut off the main water valve first, keep people away from wet electrical areas, open a low faucet to drain pressure, and get an emergency plumber out for pipe repair as soon as possible.",
    // M-18 (Batch C-ML, 2026-12-02): differentiated from burst-pipe-emergency
    // (the emergency service page, call-now intent) -- this page is the
    // first-steps guide: what to do in the first ten minutes before help arrives.
    seoTitle: "Burst Pipe: What to Do First in DFW (Shutoff Steps)",
    seoH1: "Burst Pipe: What to Do First in Dallas-Fort Worth (Shutoff Steps)",
    seoIntro: "Burst pipe: what to do first in Dallas-Fort Worth -- shut off the main water valve first, keep people away from wet electrical areas, open a low faucet to drain pressure, and get an emergency plumber out for pipe repair as soon as possible.",
    seoDescription:
      "A pipe burst? Shut off the main water valve first, open a low faucet to drain pressure, keep clear of wet electrics -- then call for a burst pipe plumber.",
    urgency: "High",
    symptoms: ["water spraying", "ceiling leak", "wall swelling", "sudden pressure loss", "water meter spinning"],
    steps: ["Shut off the main water valve.", "Turn off electricity near standing water if safe.", "Open a low faucet to drain pressure.", "Call for urgent pipe help."],
    callPrep: ["Where water is appearing.", "Whether the main shutoff is closed.", "Pipe material if known.", "Whether ceiling, wall, or slab access may be involved."],
    commonCauses: ["freeze stress", "corrosion", "high pressure", "failed fitting", "accidental damage"],
    mistakesToAvoid: ["Do not leave the main water on.", "Do not touch wet switches or outlets.", "Do not patch over active pressure.", "Do not wait if ceilings or walls are swelling."],
    costDiscussion: "Burst pipe repair cost depends on where the pipe broke, how hard it is to reach, the pipe material, and whether walls, ceilings, or a slab have to be opened. Costs vary and must be confirmed directly with the matched provider -- water mitigation is usually billed separately from the plumbing repair itself.",
    costFactors: ["pipe location", "wall or slab access", "material type", "water damage", "after-hours timing"],
    faqSeed: ["What do I do first when a pipe bursts?", "Where is my main shutoff valve?", "Is a burst pipe an emergency?", "How do I fix a burst pipe?"]
  },
  // M-13 (Batch C-ML, 2026-12-02): dedicated service hubs for the four topics
  // the audit found living only as guides/blog posts while competitors rank
  // service pages (cluster.md F-CL-B). Keyword values from the task brief:
  // sewer line repair 90,500/mo KD 12%; slab leak detection 6,600/mo KD 14%;
  // hydro jetting services 6,600/mo KD 14%; gas leak plumber 3,600/mo KD 8%.
  // Each hub is a transactional service page (booking intent), distinct from
  // its guide/blog sibling (informational intent) -- see serviceEnhancementsBatchCML.ts.
  // No city combos exist for these slugs (the 10x34 grid is unchanged); the
  // hubs link to their guide, tool, cost guide, blog articles and city overviews.
  {
    slug: "slab-leak-repair",
    name: "slab leak repair",
    categorySlug: "emergency-plumbing",
    shortAnswer: "A slab leak is a water line leaking under your concrete foundation. It is one of the most common DFW plumbing problems. Expansive clay soil shifts the slab every wet-dry cycle. Copper lines from the 1960s to 1980s sit buried under it. They develop pinhole leaks. Run the free meter test first. Then request slab leak detection. A provider pinpoints the leak before any concrete is opened. The tools are acoustic listening, thermal imaging, or tracer gas.",
    seoTitle: "Slab Leak Repair in DFW: Detection, Costs & Repair",
    seoH1: "Slab Leak Repair & Detection in Dallas-Fort Worth",
    seoIntro: "Slab leak repair in Dallas-Fort Worth starts with the free meter test: a water line leaking under your concrete foundation is one of the most common DFW plumbing problems, because expansive clay soil shifts the slab every wet-dry cycle.",
    seoDescription:
      "Slab leak? Check the water meter first, then call {phone} -- detection, reroute or lining options, and what to ask before any concrete is opened.",
    urgency: "High",
    symptoms: ["warm patch on tile or concrete floor", "water meter spinning with every tap off", "sound of running water late at night", "damp carpet, warped flooring or loose tiles", "water bill jumping for no reason"],
    steps: ["Turn off every tap, the washing machine, the dishwasher and any automatic irrigation.", "Read the water meter, including the small leak indicator dial.", "Wait 15 to 30 minutes and read the meter again -- if it moved, water is escaping.", "Note warm patches, sounds and damp spots, then call for slab leak detection."],
    callPrep: ["Whether the meter moved during the test.", "Whether the warm patch is on a hot or cold line.", "Flooring type over the suspected leak.", "Home age and pipe material, if known."],
    commonCauses: ["expansive clay soil shifting the slab", "ageing copper supply lines under the slab", "hard-water corrosion and scale inside copper pipe", "poor pipe bedding under the foundation", "slab settlement over decades"],
    mistakesToAvoid: ["Do not let anyone jackhammer concrete on a single test.", "Do not ignore a meter that keeps turning.", "Do not pay in full up front.", "Do not skip the two-method confirmation before the floor is opened."],
    costDiscussion: "Slab leak repair cost depends on detection, access and method -- rerouting through the attic and walls, lining from inside, or a spot repair through the floor. Detection is billed separately from the repair; confirm both prices, and what flooring restoration is included, before work starts.",
    costFactors: ["detection method", "repair method -- reroute, lining or spot repair", "floor access and restoration", "line depth", "after-hours timing"],
    faqSeed: ["How do I know if I have a slab leak?", "Can a slab leak be fixed without breaking the floor?", "How much does slab leak detection cost?", "Will homeowners insurance cover a slab leak?", "What causes slab leaks in DFW?", "How do I know if I have a plumbing leak under my slab?"]
  },
  {
    slug: "gas-leak-detection",
    name: "gas leak detection",
    categorySlug: "emergency-plumbing",
    shortAnswer: "If you smell gas, leave the house immediately. Call 911 and Atmos Energy at 1-866-322-8667 from a safe distance. Do not touch switches, phones, or appliances inside. A plumber comes after the emergency response, not before. Once the site is confirmed safe, a licensed plumber finds the leak. The checks are a gas detector survey and a meter test. Leak detection fluid and a pressure test finish the job.",
    seoTitle: "Gas Leak Plumber in DFW: Detection & What to Do First",
    seoH1: "Gas Leak Plumber in Dallas-Fort Worth",
    seoIntro: "Gas leak detection in Dallas-Fort Worth starts with leaving the house: if you smell gas, leave immediately and call 911 and Atmos Energy at 1-866-322-8667 from a safe distance. A plumber comes after the emergency response, not before.",
    seoDescription:
      "Smell gas? Leave now, then call 911 and Atmos Energy at 1-866-322-8667 from a safe distance. Detection comes after the site is confirmed safe.",
    urgency: "High",
    symptoms: ["rotten-egg smell near an appliance or line", "hissing sound near gas piping", "dead vegetation above a buried gas line", "gas bill climbing with no change in use", "feeling unwell near a gas appliance"],
    steps: ["Leave the area immediately -- people and pets, no stopping for belongings.", "Do not touch light switches, phones, appliances or the garage door opener.", "From a safe distance, call 911 and Atmos Energy at 1-866-322-8667.", "Do not go back inside until emergency responders or Atmos Energy confirm it is safe.", "Call a plumber only after the site is confirmed safe."],
    callPrep: ["Where the smell is strongest.", "Which appliances use gas.", "Whether the gas meter is accessible.", "Whether anyone feels unwell."],
    commonCauses: ["loose appliance connectors", "ageing black iron pipe in pre-1980s homes", "buried lines damaged by digging", "failed regulator or fittings", "freeze damage to exposed lines"],
    mistakesToAvoid: ["Do not search for the leak yourself.", "Do not turn appliances on or off.", "Do not use a phone inside the house.", "Do not shut off your gas during a severe-weather evacuation -- Atmos Energy guidance says a shut-off system cannot be safely restored without an inspection.", "Do not call a plumber before 911 and Atmos Energy."],
    costDiscussion: "Gas leak detection cost depends on the size of the system, how many appliances are connected, and whether a pressure test is needed. Detection and repair are separate charges -- ask for both prices before work starts, and never approve a repair before the site is confirmed safe.",
    costFactors: ["system size", "appliance count", "pressure test need", "access", "after-hours timing"],
    faqSeed: ["What should I do if I smell gas in my house?", "How does a plumber find a gas leak?", "What does gas leak detection cost?", "Who do I call if a gas line is damaged by digging?", "Can I turn my gas back on myself?"]
  },
  {
    slug: "hydro-jetting",
    name: "hydro jetting",
    categorySlug: "drain-cleaning",
    shortAnswer: "Hydro jetting uses high-pressure water. The pressure is roughly 1,500 to 4,000 PSI, matched to the pipe. It scours grease, scale, and tree roots off the pipe wall. It cleans the full inside of a drain or sewer line. It is the right call when the same drain keeps clogging after snaking. It also fits when several fixtures slow at once. A camera inspection comes first. Jetting a collapsed or badly bellied line makes it worse, not better.",
    // Ahrefs 14 Dec 2026: hydrojet plumbing 28K/KD3 (exact one-word phrase).
    seoTitle: "Hydrojet Plumbing in DFW: Costs & When to Jet",
    seoH1: "Hydrojet Plumbing in Dallas-Fort Worth: Costs & When to Jet",
    seoIntro: "Hydrojet drain cleaning -- hydrojet plumbing in Dallas-Fort Worth -- uses high-pressure water -- roughly 1,500 to 4,000 PSI, matched to the pipe -- to scour grease, scale and tree roots off the full inside wall of a drain or sewer line, where a snake only punches a hole through the blockage. Plumbing Hands is a free referral service: we do not do plumbing work, we connect you with a local provider, and a plumbing camera inspection should come first so a collapsed or bellied line is never jetted. Hydrojet drain cleaning works because a snake and a jetter solve different problems. A cable auger bores a hole through grease or roots so water can pass, but it leaves most of the buildup coating the pipe wall, so the hole closes again as more grease, scale and debris collect. A jetter nozzle sends water backwards at high pressure, scouring the full circumference of the pipe and flushing the loosened material downstream, which restores the pipe closer to its original diameter. In Dallas-Fort Worth, three local conditions make that difference matter. First, kitchen grease lines in restaurants and busy family homes coat quickly, especially where garbage disposals push fats into cooler pipe runs. Second, live oaks and pecans send fine roots into sewer joints; roots cut by a cable regrow into the same opening, while jetting clears the root mass and the sludge feeding it. Third, hard water leaves mineral scale inside older cast iron and galvanised drain pipe, narrowing the bore until normal flow cannot carry solids. Jetting is not right for every line. A camera inspection should come first to check for collapsed pipe, severe bellies where water ponds, offset joints and fragile old clay or Orangeburg pipe, because high pressure in a broken line can force water into surrounding soil. The provider should match pressure and nozzle type to pipe material and diameter, work from a proper cleanout where possible, and show before-and-after camera footage. After jetting, prevention decides how long the result lasts: keep grease out of kitchen drains, fit strainers, avoid flushing wipes even when labelled flushable, and ask whether root treatment or a maintenance interval fits a line with known root entry. If several fixtures slow together, the lowest drain backs up, or the same line needs snaking every few weeks, those are the signs to ask about hydrojet drain cleaning rather than another temporary clearing. A typical visit follows a set order. The provider locates the cleanout, runs a camera to confirm pipe condition and blockage type, selects nozzle and pressure for the pipe, jets from downstream back toward the house so debris flushes out, then cameras again to prove the wall is clean. If there is no cleanout, ask about installing one, because repeated access through a toilet flange or roof vent is slower and riskier. Commercial kitchens, rental properties and homes with mature trees often benefit from a planned maintenance interval rather than emergency callouts, since grease and roots rebuild on a predictable cycle. Keep records of each visit: date, footage findings, root locations and pipe material. Those records turn the next slow drain from a guess into a decision, and they help you judge whether jetting, lining or replacement is the honest next step. If a provider will not show footage or explain why jetting fits your pipe, get another opinion before approving.",
    seoDescription:
      "Hydrojet plumbing in Dallas-Fort Worth scours grease, scale and roots off the pipe wall. Plumbing Hands connects you with a local provider. Call {phone}.",
    urgency: "Medium",
    symptoms: ["same drain clogging within weeks of being snaked", "several drains slow at the same time", "water backing up into the lowest fixture", "recurring grease or root blockages", "slow drains that keep returning"],
    steps: ["Stop running water into the affected line.", "Note which fixtures are affected and how often it has been snaked.", "Ask for a camera inspection before any jetting.", "Ask to see the camera footage before and after.", "Get the price in writing, with camera, root cutting and access broken out."],
    callPrep: ["How often the line has been snaked.", "Pipe material and age, if known.", "Whether a cleanout is accessible.", "Whether roots were found before."],
    commonCauses: ["grease buildup -- the most common kitchen drain cause in DFW", "live oak roots growing into sewer line joints", "hard-water mineral scale inside drain pipe", "sludge and sediment collecting in a bellied section", "a main line that has only ever been snaked, never cleaned"],
    mistakesToAvoid: ["Do not jet a line that has never had a camera inspection.", "Do not jet a collapsed or badly bellied line.", "Do not rent a hydro jetter and do it yourself -- the pressure can cut skin and a hose in a damaged line can break the pipe.", "Do not pay in full up front.", "Do not accept jetting as a fix for a broken pipe."],
    costDiscussion: "Hydro jetting cost depends on line length, access, root severity and whether a camera inspection is included. Published national ranges put a standard residential visit at roughly $350 to $600 -- heavy roots, long main lines, commercial grease lines and jobs with no cleanout cost more. Confirm the camera, root cutting and access are broken out in the quote. The quote should separate camera inspection, jetting, root cutting, cleanout installation if access is poor, and any follow-up footage, because those items explain most of the difference between two prices for the same house. Ask how long the line is, what diameter and material it is, and whether the price covers the full run to the city main or only part of it. Plumbing Hands is a referral service and does not set or guarantee the price; the local provider confirms scope and cost before work starts.",
    costFactors: ["line length", "root severity", "cleanout access", "camera inspection included", "commercial vs residential"],
    faqSeed: ["How much does hydro jetting cost?", "Is hydro jetting safe for old pipes?", "How is hydro jetting different from snaking?", "Can I rent a hydro jetter and do it myself?", "When should a drain be jetted instead of snaked?", "What is hydrojet plumbing, and when is it the right service?", "What is hydrojet drain cleaning and when does a drain need it?", "How long do hydrojet drain cleaning results usually last?", "Can hydro jetting damage clay or cast iron sewer pipe?", "Should a camera inspection always come before hydro jetting?", "What causes grease and root blockages to return after snaking?"]
  },
  {
    slug: "sewer-line-repair",
    name: "sewer line repair",
    categorySlug: "sewer-help",
    shortAnswer: "Sewer line repair in Dallas-Fort Worth starts with a camera inspection. Several drains slow at once is one sign. Gurgling toilets are another. Sewage backing into a tub is a third. Those signs usually mean the main line, not one drain. The fix may be a spot repair or trenchless lining. It may be pipe bursting or open-trench replacement. The right choice depends on what the camera finds. Check the plumber's Texas license. Ask which method the footage supports.",
    seoTitle: "Sewer Line Repair in DFW: Trenchless vs Dig",
    seoH1: "Sewer Line Repair in Dallas-Fort Worth: Trenchless vs Dig",
    seoIntro: "Sewer line repair in Dallas-Fort Worth starts with a camera inspection: several drains slow at once, toilets gurgling, or sewage backing into a tub usually means the main line, not one drain. Where the pipe allows it, trenchless sewer line replacement can renew the line with far less digging -- the camera footage decides. Plumbing Hands is a free referral service connecting you with a local provider. Trenchless sewer line replacement renews a failing lateral without digging a trench along its whole length, and in Dallas-Fort Worth that matters because many laterals run under driveways, patios, mature live oaks and expensive landscaping. The two main trenchless methods work differently. Pipe lining inserts a resin-soaked liner into the cleaned host pipe and cures it in place, creating a new pipe inside the old one; it needs the existing pipe to still hold its shape and loses a small amount of internal diameter. Pipe bursting pulls a bursting head through the old line, fracturing it outward while drawing new pipe in behind, which can keep or increase diameter but needs entry and exit pits and enough clearance from other buried utilities. Neither method fixes a line that has collapsed flat, a severe belly where solids settle, or a route that needs changing, which is why the camera inspection decides the method rather than the sales pitch. DFW clay soil expands and contracts with moisture, shifting shallow laterals, opening joints, and creating the gaps roots exploit; older clay and cast iron pipe in established neighbourhoods is especially prone to root entry and scale. Before agreeing to any method, ask to see the camera footage, the measured length and depth, where cleanouts will sit, how branch connections are reinstated after lining, and what restoration is included. Warning signs that the main line, not a single drain, is failing include several fixtures slowing together, gurgling toilets, sewage at the lowest fixture or outdoor cleanout, and a suspiciously green or soggy strip in the yard. Prevention cannot stop soil movement, but keeping trees away from the lateral route, avoiding flushing wipes and grease, and clearing roots before they form a full blockage all extend the time between interventions. Homeowners in DFW generally own the lateral to the city main, so confirm responsibility and permit requirements with the provider and city before work starts. After repair, the line still needs sensible care. Keep a record of the method used, materials, length replaced or lined, cleanout locations and final camera footage, because that file helps every future plumber and any buyer of the home. Avoid planting trees over the lateral route, keep grease and wipes out of drains, and act on early signs such as one slow drain becoming several, rather than waiting for sewage in the tub. Where roots were the cause, ask whether periodic clearing or treatment fits the pipe material and local rules, and where soil movement caused a belly, ask how the repair addresses grade rather than only the pipe wall. Restoration deserves the same clarity as the plumbing: who replaces sod, irrigation, concrete and fencing, and to what standard. A solid sewer job is judged by flow, footage and finish together, not by how quickly the crew leaves.",
    seoDescription:
      "Sewer line repair starts with a camera inspection. Call {phone} -- spot repair, trenchless lining, pipe bursting or open trench, compared line by line.",
    urgency: "High",
    symptoms: ["several drains slow at once", "toilets gurgling", "sewage backing up into the lowest fixture", "wet or suspiciously green patch in the yard", "sewage smell near the cleanout"],
    steps: ["Stop using sinks, tubs and toilets.", "Keep people away from contaminated water.", "Get a camera inspection before agreeing to any repair.", "Get several written quotes and compare them line by line.", "Check the plumber's Texas license before you approve work."],
    callPrep: ["Which fixtures are affected.", "Whether the outdoor cleanout is overflowing.", "How long the symptoms have been happening.", "Whether a camera inspection was already done."],
    commonCauses: ["root intrusion from live oaks and pecans", "collapsed or bellied pipe in shifting clay soil", "grease and sludge buildup", "ageing cast iron or clay pipe", "heavy rain inflow overwhelming a damaged line"],
    mistakesToAvoid: ["Do not agree to a full replacement without a camera in the ground.", "Do not accept a single-number quote with no breakdown.", "Do not pay in full up front.", "Do not ignore restoration and permits in the quote.", "Do not assume the city owns the lateral -- in DFW the homeowner generally owns it to the city main."],
    costDiscussion: "Sewer line repair cost depends on method, length and depth: a typical DFW residential lateral is 40 to 60 feet from the house to the city main. Published Texas ranges put full replacement at $3,800 to $13,500 at $60 to $180 per foot, with a camera inspection at roughly $150 to $400. Compare quotes line by line -- inspection, cleaning, access, repair, reconnections, restoration, permits and a final camera check. Compare quotes line by line: camera inspection, cleaning and root removal before lining, access pits, the lining or bursting itself, reconnection of branches, cleanout installation, permits, restoration of yard or concrete, and a final camera check. A cheaper quote that excludes restoration or reconnections is not the same job. Plumbing Hands does not perform the work or set the price; the local provider quotes after inspection and you approve the scope first.",
    costFactors: ["repair method -- spot, lining, bursting or trench", "line length and depth", "access and cleanout", "restoration of yard, driveway or patio", "permits"],
    faqSeed: ["How do I know if it is the sewer line or just a clogged drain?", "Can a sewer line be repaired without digging up my yard?", "What should a sewer line repair quote include?", "How long does sewer line repair take?", "Who owns the sewer line -- me or the city?", "How much does sewer line repair cost in DFW?", "Do I need a sewer camera inspection before a sewer line repair?", "When does trenchless sewer line replacement make sense?", "What is the difference between pipe lining and pipe bursting?", "Can trenchless replacement fix a collapsed sewer line?", "How long does a lined sewer pipe last?", "Who owns the sewer lateral in Dallas-Fort Worth?"]
  },

  // Week 1 (2026-12-03): tankless-only transactional hub. No city combos exist
  // for this slug yet (the 10x34 grid is unchanged).
{
  slug: "tankless-water-heater-repair",
  name: "tankless water heater repair",
  categorySlug: "emergency-plumbing",
  shortAnswer: "A tankless water heater may give you lukewarm water. It may show an error code. It may give no hot water at all. In Dallas-Fort Worth, the cause is usually on a short list. Scale may build up in the heat exchanger. The flow sensor may be tired. The igniter or flame sensor may have given up. There may be a venting fault. Most of these problems are repairable. First, work out which one you have. Do that before anyone quotes a replacement.",
  // Week 1 (2026-12-03): tankless-only transactional hub, commercial intent.
  // "tankless water heater repair" 18,100/mo, KD 12%. Differentiated from
  // water-heater-emergency (leak / no-hot-water emergency, call-now intent)
  // and water-heater-not-heating (troubleshooting angle) -- this page is the
  // repair-vs-replace decision for tankless units, with the DFW scale story.
  // Informational sibling: /blog/tankless-water-heater-repair-dallas-fort-worth.
  seoTitle: "Tankless Water Heater Repair in DFW",
  seoH1: "Tankless Water Heater Repair in Dallas-Fort Worth",
  seoIntro: "Tankless water heater repair in Dallas-Fort Worth is for a tankless hot water heater giving lukewarm water, an error code, or no hot water at all -- usually scale in the heat exchanger, a tired flow sensor, an igniter or flame sensor that has given up, or a venting fault. Choosing or repairing a tankless hot water heater in Dallas-Fort Worth starts with water quality. DFW water is hard, and a tankless unit heats water through a compact heat exchanger with narrow passages, so mineral scale builds exactly where heat transfer happens. A scaled exchanger makes the unit work harder, deliver lukewarm or fluctuating water, make rumbling or whistling noises, and eventually lock out on an error code. Regular flushing and descaling, at the interval the manufacturer specifies for local hardness, is the single biggest factor in whether a unit lasts. When people ask about the best tankless water heater, the honest answer depends on household demand rather than a badge: count bathrooms, simultaneous showers, laundry and dishwasher use, then match flow rate at the temperature rise needed in winter, when incoming water is colder and the same unit delivers fewer gallons per minute. Gas models generally deliver higher flow than electric models, but need correct gas line sizing and venting; electric models need electrical capacity that many older DFW homes do not have spare. Sizing too small shows up as hot-then-cold showers when a second tap opens, while oversizing wastes money without improving comfort. Common repair causes include a fouled flow sensor that cannot tell water is moving, igniter or flame sensor failure, a blocked condensate drain on condensing models, venting restrictions, and scale. Write down the exact error code before resetting, because the code narrows diagnosis and stops repeated lockouts masking the cause. Prevention includes flushing on schedule, keeping the inlet filter clean, checking vent terminations are clear of nests and debris, and considering water treatment where hardness is severe. Repair usually makes sense when the heat exchanger is sound and parts are available; replacement enters the conversation when the exchanger leaks, parts are discontinued, or the unit was undersized from the start. Day to day, a healthy tankless unit should deliver steady temperature within its flow limit and recover instantly once demand drops. Trouble patterns tell a story: lukewarm water at every tap suggests scale, gas supply or a failing sensor; one cold shower only when laundry runs suggests sizing or flow limits; error codes after heavy use suggest overheating from scale; and no ignition at all points to gas, venting or igniter faults. Note when the problem happens, which fixtures are running, and the exact code, because that pattern saves diagnostic time. Water treatment deserves a straight conversation in hard-water areas: softening protects the exchanger but adds equipment and maintenance, while scheduled flushing alone may be enough where hardness is moderate. Either way, skipping descaling is the false economy that turns a serviceable unit into a replacement quote. Keep the manual, model and serial numbers, and flush records together, and share them when you call so the provider arrives with the right parts and fittings.",
  seoDescription:
    "Tankless water heater repair cost in DFW depends on flush, part or heat exchanger. Plumbing Hands connects you with a local provider; confirm diagnosis and price first. Call {phone}.",
  cityHeading: "Tankless Water Heater Repair in {city}, TX",
  urgency: "Medium",
  symptoms: ["no hot water", "lukewarm water", "error code on display", "hot then cold water", "water leaking from unit"],
  steps: ["Write down the error code exactly as shown on the display.", "Check the breaker is on and the gas valve is open.", "Check the shutoff valves to the unit are fully open.", "Call for tankless water heater help and share the code."],
  callPrep: ["Make and model from the unit label.", "Error code on the display.", "Gas or electric, and unit age.", "When the unit was last flushed or descaled.", "Whether every tap is affected or just one."],
  commonCauses: ["scale buildup in the heat exchanger", "failed flow sensor", "failed igniter or flame sensor", "error-code lockout", "venting trouble"],
  mistakesToAvoid: ["Do not keep resetting a unit that locks out repeatedly.", "Do not ignore an error code and hope it clears.", "Do not relight gas if you smell gas.", "Do not assume a scaled-up unit needs replacing."],
  costDiscussion: "Tankless water heater repair cost depends on whether the fix is a flush, a part, or the heat exchanger -- and on repair versus replacement. Published national ranges put most repairs at $150 to $600; confirm the price with the matched provider before work starts, and ask whether diagnosis is included. Ask whether the quote includes descaling, the failed part, labour, and a test of hot water delivery at several fixtures afterwards, and whether a flush alone could restore performance before parts are replaced. If replacement is proposed, ask for the sizing calculation, gas or electrical requirements, and venting changes in writing, because installation scope drives cost more than the unit alone. Plumbing Hands connects you with a local provider and does not set the price.",
  costFactors: ["repair versus replacement", "heat exchanger condition", "parts needed", "unit age", "access and venting"],
  faqSeed: ["What is the best tankless water heater for a DFW home?", "Is a tankless water heater worth repairing?", "Why is my tankless water heater not making hot water?", "What does a tankless error code mean?", "How long does a tankless water heater last in DFW?", "Do you repair tankless water heaters or only replace them?", "How often should a tankless hot water heater be flushed in DFW hard water?", "What size tankless water heater does a family home need?", "Why does my tankless unit go hot then cold in the shower?", "Is gas or electric better for a tankless hot water heater?"]
},

  // Week 1 (2026-12-03): plumber-for-toilet-leak service page. No city combos
  // exist for this slug yet (the 10x34 grid is unchanged).
{
  slug: "toilet-leak-repair",
  name: "plumber for toilet leak",
  categorySlug: "emergency-plumbing",
  shortAnswer: "A plumber for a toilet leak in Dallas-Fort Worth first finds where the water is going. Common causes are a worn flapper, a weeping supply line, or a failed shut-off valve. The tank-to-bowl gasket may have failed. The wax-ring seal at the base may be broken. The tank or bowl may be cracked. The plumber stops the leak before it ruins the floor or runs up the water bill. Shut off the toilet supply valve. Soak up standing water. Call if water is coming from the base. Call if the floor feels soft. Call if water shows through the ceiling below.",
  seoTitle: "Plumber for Toilet Leak in DFW",
  seoDescription:
    "Toilet leaking in Dallas-Fort Worth? A plumber for toilet leak repair finds the source -- flapper, supply line, wax ring or crack -- and stops the waste fast.",
  seoH1: "Plumber for Toilet Leak in Dallas-Fort Worth",
  seoIntro: "A plumber for a toilet leak in Dallas-Fort Worth finds where the water is going -- a worn flapper leaking tank water into the bowl, a weeping supply line or shut-off valve, a failed tank-to-bowl gasket, a broken wax-ring seal at the base, or a cracked tank or bowl.",
  cityHeading: "Plumber for Toilet Leak in {city}, TX",
  urgency: "Medium",
  symptoms: ["toilet refills on its own", "water pooling at the base", "damp floor or soft spot near the toilet", "water stain on the ceiling below a bathroom", "water bill climbing for no reason", "hissing or faint running-water sound"],
  steps: ["Turn the toilet supply valve clockwise to shut the water off.", "Flush once to empty the tank and bowl.", "Soak up standing water and get air moving across the floor.", "Take a photo of where the water appears before you clean up.", "Stop using that toilet if water comes from the base or the floor feels soft.", "Call for toilet leak repair and describe where the water shows."],
  callPrep: ["Where the water appears -- base, back, supply valve, or inside the bowl.", "Whether the toilet refills on its own without being flushed.", "Whether the toilet rocks when you push it gently.", "Toilet age and whether it is the original fixture.", "Whether the ceiling below the bathroom shows a stain.", "Whether other fixtures are leaking too, or only this toilet."],
  commonCauses: ["worn flapper leaking tank water into the bowl", "failed fill valve that never fully shuts off", "braided supply line or shut-off valve weeping at the connection", "wax ring seal broken by a rocking toilet", "corroded flange giving the bolts nothing to hold", "cracked tank or bowl", "hard-water scale and chlorine wearing rubber seals"],
  mistakesToAvoid: ["Do not keep using a toilet that leaks at the base -- every flush pushes more water under the floor.", "Do not caulk around the base to hide the water -- it traps it under the floor instead.", "Do not ignore a toilet that refills on its own -- that is a silent leak running day and night.", "Do not patch a cracked tank or bowl -- porcelain under pressure can fail suddenly.", "Do not overtighten the supply valve or tank bolts -- cracked porcelain and stripped threads follow."],
  costDiscussion: "Toilet leak repair cost depends on which part failed and how much water has already reached the floor. A flapper, fill valve, supply line or wax ring is usually a contained repair; a corroded flange, a cracked fixture, or subfloor damage changes the scope and the price. Ask the provider to name the failed part and to separate the repair price from any flooring or drywall work before authorising anything.",
  costFactors: ["which part failed -- flapper, fill valve, supply line, gasket, wax ring, flange or fixture", "whether the toilet needs resetting or replacing", "floor or ceiling damage already done by the leak", "toilet age and parts availability", "access -- upstairs bathroom versus ground floor", "after-hours timing"],
  faqSeed: ["How much water can a leaking toilet waste?", "Can I still use a toilet that leaks at the base?", "What does a plumber do for a toilet repair?"]
},
  // Batch #2 (2026-12-07): plumber-for-water-leaks service page. Keyword
  // "plumber for water leaks" 8,100/mo, KD 10% (Semrush 27 Nov) -- no
  // dedicated page existed. General leak triage: visible leaks at fixtures
  // and supply lines plus hidden leaks (wall, ceiling, meter). Differentiated
  // from slab-leak-repair (under-slab only), toilet-leak-repair (toilet only),
  // gas-leak-detection (gas, not water) and water-heater-emergency (heater only).
{
  slug: "water-leak-repair",
  name: "plumber for water leaks",
  categorySlug: "emergency-plumbing",
  shortAnswer: "A plumber for water leaks in Dallas-Fort Worth first finds the source. It may be a weeping supply line or shut-off valve. It may be a loose connection under a sink, or a cracked fixture. It may be a pinhole in a copper line behind a wall. Some leaks stay hidden. They show up as a damp ceiling, or a water bill that keeps climbing. The plumber stops the leak before it soaks the floor, the drywall, or the slab below. Shut off the closest valve. Use the main valve if you cannot find the source. Soak up standing water. Call if water is still moving. Call if the ceiling is sagging. Call if the meter keeps spinning with every tap off.",
  // Ahrefs 14 Dec 2026: plumbing leak detection 5.2K/KD0.
  seoTitle: "Plumbing Leak Detection in DFW: Find & Fix Leaks",
  seoH1: "Plumbing Leak Detection in Dallas-Fort Worth",
  seoIntro: "Plumbing leak detection in Dallas-Fort Worth finds where the water is coming from before anyone opens a wall or a floor -- a weeping supply line, a loose connection under a sink, a cracked fixture, a pinhole behind drywall, or a hidden leak under a slab that only shows as a damp ceiling, a warm patch of tile, or a water bill that keeps climbing. Plumbing Hands is a free referral service: we do not do plumbing work, we connect you with a local provider who can pinpoint the leak and stop it before it soaks the floor, the drywall, or the slab below.",
  seoDescription:
    "Plumbing leak detection in Dallas-Fort Worth: Plumbing Hands connects you with a local provider to find hidden leaks and stop the damage. Call {phone}.",
  cityHeading: "Plumber for Water Leaks in {city}, TX",
  urgency: "High",
  symptoms: ["water pooling under a sink, behind a toilet, or beside a water heater", "a damp patch, bubble, or stain on a ceiling or wall", "a floor that feels soft, warped, or warm in one spot", "a water bill that climbs month after month with no change in use", "a hissing or faint running-water sound when every tap is off", "the water meter dial still moving with every tap and appliance off"],
  steps: ["Shut off the closest valve -- under the sink, behind the toilet, or at the water heater.", "If you cannot find the source, shut off the main water valve to the house.", "Soak up standing water and move rugs, boxes, and electronics off the wet floor.", "Take photos of where the water appears before you clean up anything.", "Do not run the dishwasher or washing machine until the leak is found.", "Call for water leak repair and say where the water shows and whether the meter is still moving."],
  callPrep: ["Where the water appears -- under a sink, at a fixture, on a ceiling, or at the base of a wall.", "Whether the leak is steady, dripping, or only shows when a fixture runs.", "Whether the water meter dial moves with every tap off.", "Pipe material if you can see it -- copper, PEX, CPVC, or galvanized.", "House age and whether the home still has its original supply lines.", "Whether other fixtures are affected, or only one spot."],
  commonCauses: ["worn supply lines and shut-off valves weeping at the connection", "loose or corroded fittings under sinks and behind toilets", "hard-water scale and chlorine wearing rubber seals and washers", "pinhole leaks in copper lines, often where water sits or the pipe rubs", "polybutylene supply pipe in homes built from 1978 to 1995", "galvanized steel pipe in older DFW neighborhoods, corroding from the inside", "freeze damage -- a pipe that cracked in a cold snap and only started leaking once it thawed"],
  mistakesToAvoid: ["Do not ignore a small drip under a sink -- a slow leak soaks cabinets and subfloor for weeks before it shows.", "Do not caulk or tape over a leaking joint to hide it -- the water finds another path, usually inside the wall.", "Do not keep running water through a fixture that leaks at its base -- every use pushes more water under the floor.", "Do not open a sagging ceiling yourself -- a waterlogged ceiling can come down, and the water above it may be near wiring.", "Do not wait for a damp patch to dry out on its own -- if the source is still leaking, the patch comes back bigger."],
  costDiscussion: "Water leak repair cost depends on where the leak is and what has to be opened to reach it. A visible supply line or valve is usually a contained repair; a leak behind a wall, under a slab, or inside a ceiling changes the scope, because access, drying, and putting the wall or floor back are separate from the plumbing fix. Ask the provider to name the failed part, to say what access work is included, and to separate the repair price from any drying, drywall, or flooring work before authorising anything.",
  costFactors: ["leak location -- visible fixture, wall cavity, ceiling, or under the slab", "whether a wall, ceiling, or floor has to be opened to reach it", "pipe material and whether a section needs replacing", "water damage already done -- drying, drywall, and flooring are usually separate", "house age and whether original supply lines are involved", "after-hours timing"],
  faqSeed: ["How do I find a hidden water leak in my house?", "Should I shut off the main water valve for a leak?", "Is a small water leak an emergency?", "Who fixes a leak between the water meter and the house?", "What does a plumber do for a water leak?", "What does plumbing leak detection involve in a DFW home?"]
  },
  // B3-PH-6 (2026-12-07): new service page for "home repiping" (2,900/mo,
  // KD 14%), "repiping services" (2,900/mo, KD 13%) and "whole house
  // repiping" (1,900/mo, KD 12%) -- Semrush 27 Nov. No city combos exist
  // for this slug (the 10x34 grid is unchanged), matching the water-leak
  // Batch #2 pattern. Cost figures reuse the published ranges already on
  // the site (repipeCosts.ts / repipe calculator / polybutylene guide).
  {
    slug: "whole-house-repiping",
    name: "whole house repiping",
    categorySlug: "emergency-plumbing",
    shortAnswer: "Whole-house repiping in Dallas-Fort Worth replaces aging supply pipes. The new pipe is usually PEX or copper. A repipe makes sense when the original lines keep failing. Many DFW homes built from 1978 to 1995 still run polybutylene supply pipe. Older neighborhoods often still run galvanized steel. Both fail with age. When leaks keep coming in different places, patching stops working. A full repipe is usually the fix. A repipe is a planned job, not a midnight emergency. But shut the water off first if a failed line is leaking now.",
    seoTitle: "Whole-House Repiping in DFW: Home Repipe Services",
    seoH1: "Whole-House Repiping in Dallas-Fort Worth",
    seoIntro: "Whole-house repiping in Dallas-Fort Worth replaces aging supply pipes -- usually with PEX or copper -- when the original lines keep failing in different places. DFW homes built in the 1978-1995 window often still run polybutylene pipe, and older neighborhoods still run galvanized steel; both fail with age, and a repipe solves the pattern instead of patching one leak at a time.",
    seoDescription:
      "Pipes keep leaking in different places? Call {phone} -- whole-house repiping in DFW replaces failing polybutylene or galvanized lines with PEX or copper.",
    cityHeading: "Whole-House Repiping in {city}, TX",
    urgency: "Medium",
    symptoms: ["repeated leaks in different places, weeks or months apart", "rusty or discolored water from taps, especially after the water sits", "low water pressure at every fixture, not just one", "visible polybutylene (flexible gray pipe) or galvanized steel pipe", "pinhole leaks in copper lines, more than once in a year", "a water bill that climbs with no change in use"],
    steps: ["Note where each leak appeared and when -- the pattern matters more than any single leak.", "Look for flexible gray pipe at the water heater or under sinks (polybutylene) or gray steel pipe (galvanized).", "Shut off water to any actively leaking section, or the main valve if you cannot find the source.", "Ask the plumber to price a partial or whole-house repipe alongside the repair, so you can compare.", "Get several written quotes and compare them line by line -- pipe material, fixture count, access, restoration, permits.", "Check the plumber's Texas license before you approve work."],
    callPrep: ["Home age and approximate square footage.", "Pipe material if you can see it -- polybutylene, galvanized, copper, or PEX.", "How many leaks the home has had, and where.", "Number of bathrooms and fixtures.", "Whether the home is slab, pier-and-beam, or has crawlspace or attic access.", "Whether walls or ceilings will need opening -- and who puts them back."],
    commonCauses: ["polybutylene supply pipe in homes built from 1978 to 1995, failing at fittings", "galvanized steel pipe in older DFW neighborhoods, corroding from the inside", "copper pinhole leaks in 40- to 50-year-old lines, driven by age and hard water", "hard-water mineral scale narrowing older lines and stressing joints", "freeze damage -- a pipe that cracked in a cold snap and only started leaking once it thawed", "fittings and valves at the end of their service life in 1970s-90s homes"],
    mistakesToAvoid: ["Do not keep patching after two or three leaks in a year -- each patch fixes one spot while the rest of the pipe keeps aging.", "Do not pay in full up front -- a repipe is a multi-day job with milestones.", "Do not accept a single-number quote with no breakdown -- pipe material, fixture count, access, and restoration should be separate lines.", "Do not skip the license check -- repiping is major work, and the plumber must hold a Texas license.", "Do not ignore drywall, paint, and flooring restoration in the quote -- opening walls is part of the job."],
    costDiscussion: "Whole-house repipe cost depends on home size, pipe material, and access. HomeAdvisor's published 2026 data puts the average at $4.50 per square foot for new pipe, and Angi's national range runs $1,500 to $15,000 for a full repipe. In DFW, the real-world range already documented in our polybutylene pipe guide is $4,000 to $15,000 -- smaller or limited-scope jobs $4,000 to $8,000, larger homes or harder attic and crawlspace access $12,000 to $15,000. Copper runs roughly 3x-4x PEX per linear foot in materials, which works out to roughly a 60%-90% higher total project cost; most DFW homeowners replacing failed polybutylene or galvanized pipe choose PEX. Our repipe cost calculator models the range from square footage and material. Confirm the quote breaks out pipe, fixtures, access, restoration, and permits before you approve anything.",
    costFactors: ["home size and number of bathrooms and fixtures", "pipe material -- PEX or copper", "access -- attic, crawlspace, slab, or open walls", "drywall, paint, and flooring restoration", "permits and inspections", "whether the job is a full repipe or a partial repipe"],
    faqSeed: ["How much does it cost to repipe a house in DFW?", "Is PEX or copper better for a whole-house repipe?", "What are the signs my DFW home needs a repipe?", "How long does a whole-house repipe take?", "Will a repipe require opening walls?"]
  },
  {
    // Gutter cluster added 16 Dec 2026 (user order): Ahrefs paid US
    // gutter 53,000/KD19, gutter services 13,000/KD0, gutter contractor 7,000/KD4. No gutter owner existed on PH.
    slug: "gutter-services",
    name: "gutter services",
    categorySlug: "drain-cleaning",
    shortAnswer: "Gutter services in Dallas-Fort Worth: installation, repair, cleaning, guards, downspouts and replacement, matched to a local gutter contractor through a free referral. Overflow, sagging runs, leaking seams, or water pooling beside the slab are the signs to act before the next DFW storm.",
    seoTitle: "Gutter Services in DFW: Installation, Repair & Cleaning",
    seoH1: "Gutter Services in Dallas-Fort Worth",
    seoIntro: "Gutter services in Dallas-Fort Worth cover the whole rainwater path off your roof: gutter installation, gutter repair, gutter cleaning, gutter guards, downspouts, and full gutter replacement. Plumbing Hands is a free referral service -- we do not install or repair gutters ourselves, we connect DFW homeowners with a local gutter contractor who does. North Texas storms drop inches of rain in an hour, and a gutter system that overflows, sags, or dumps water beside the slab turns a roof problem into a foundation, fascia, and drainage problem. This page is the hub for the cluster: start here to work out whether you need a cleaning, a repair, guards, or a full replacement, then follow the matching service page.",
    seoDescription: "Gutter Services in DFW in Dallas-Fort Worth: free referral to a local gutter contractor. Call {phone}.",
    cityHeading: "Gutter Services in {city}, TX",
    urgency: "Medium",
    symptoms: ["water spilling over the front edge of the gutter during rain", "staining, streaks, or peeling paint on fascia boards below the gutter", "water pooling beside the foundation or washing out mulch beds after storms", "sagging gutter runs or visible standing water days after rain", "leaks dripping from seams, corners, or end caps", "downspouts discharging right against the slab instead of away from it", "plants or seedlings growing in the gutter channel", "mosquitoes breeding in standing gutter water in summer"],
    steps: ["Watch the gutters during the next rain if it is safe -- note exactly where water overflows, drips, or pools.", "Photograph sagging runs, leaking seams, and downspout discharge points from the ground.", "Check where each downspout sends water: it should discharge several feet from the slab, not against it.", "Do not climb a ladder onto a wet roof or lean one against a gutter -- the gutter is not a support.", "Request a provider connection and describe roof size, storeys, tree cover, and what you observed.", "Ask the contractor to separate cleaning, repair, guard, and replacement pricing in writing before approving work."],
    callPrep: ["Your city, roof size if known, and number of storeys.", "What you see in rain: overflow, dripping seams, sagging, or pooling at the slab.", "Tree cover over the roof -- oaks, pecans, or pines change the debris load.", "Gutter material and age if known: aluminum, steel, copper, or vinyl.", "Whether downspouts connect to underground drains or discharge on the surface.", "Photos taken safely from the ground."],
    commonCauses: ["DFW storm volume overwhelming undersized 5-inch gutters on large or steep roof planes", "oak tassels, pecan debris, and leaf sludge blocking the channel and downspout outlets", "hangers spaced too far apart or screwed into rotten fascia, letting runs sag", "seam sealant failing under Texas heat and thermal movement", "hail and wind damage denting runs and loosening fasteners", "downspouts too small, too few, or discharging against the foundation", "shingle grit washing off an aging roof and settling as heavy sediment"],
    mistakesToAvoid: ["Do not assume overflow means the gutter is clogged -- undersizing and bad pitch overflow too.", "Do not fit gutter guards over a sagging or wrongly pitched gutter and expect overflow to stop.", "Do not let downspouts discharge against the slab -- DFW clay soil movement starts with uneven moisture.", "Do not accept a single lump-sum quote with no split between cleaning, repair, guards, and replacement.", "Do not pressure-wash shingle grit and debris into downspouts connected to underground drains."],
    costDiscussion: "Gutter work cost in Dallas-Fort Worth depends on the linear feet of gutter, the size and material, roof height and pitch, the number of corners and downspouts, and whether fascia repair is needed before anything can be hung. Cleaning is priced by house size and debris load; guards by the linear foot and mesh type; repair by the section; full replacement by the whole system. We do not publish invented prices: ask the matched contractor for an itemised written quote that separates materials, labour, downspouts, guards, and any fascia or soffit work, and confirm what warranty covers seams and hangers before you approve anything.",
    costFactors: ["linear feet of gutter and number of corners", "gutter size (5-inch vs 6-inch) and material -- aluminum, steel, copper, vinyl", "roof height, pitch, and access for ladders or lifts", "number and size of downspouts and discharge extensions", "fascia condition -- rotten fascia must be repaired before hanging", "guard type if fitted: mesh, screen, foam, or brush", "debris load and how long since the last cleaning"],
    faqSeed: ["What gutter services do DFW homes need most?", "How do I know if I need gutter repair or full replacement?", "What size gutters does a Dallas-Fort Worth home need?", "Where should downspouts discharge in DFW clay soil?", "Does Plumbing Hands install gutters?"]
  },
  {
    // Gutter cluster added 16 Dec 2026 (user order): Ahrefs paid US
    // gutter installation 57,000/KD0, seamless gutter installation 8,000/KD0, rain gutter installation 7,500/KD0. No gutter owner existed on PH.
    slug: "gutter-installation",
    name: "gutter installation",
    categorySlug: "drain-cleaning",
    shortAnswer: "Gutter installation in Dallas-Fort Worth: seamless gutter installation and rain gutter installation sized for DFW storm volume, matched to a local contractor. Correct size, pitch, hanger spacing, and downspout placement decide whether the system works in a real downpour.",
    seoTitle: "Gutter Installation in DFW: Seamless Rain Gutters",
    seoH1: "Gutter Installation in Dallas-Fort Worth",
    seoIntro: "Gutter installation in Dallas-Fort Worth means sizing, pitching, and hanging a rain gutter system that can actually handle a North Texas downpour, not just a light rain. Plumbing Hands is a free referral service -- we connect you with a local gutter contractor for seamless gutter installation and rain gutter installation, we do not install gutters ourselves. Most DFW homes take 5-inch or 6-inch K-style aluminum gutters; larger roof planes, steep pitches, and metal roofs usually need the 6-inch size and larger downspouts so storm water does not sheet over the front edge. Seamless gutters are formed on site in one continuous run per side of the house, which removes the joints that leak first on sectional systems.",
    seoDescription: "Gutter Installation in DFW in Dallas-Fort Worth: free referral to a local gutter contractor. Call {phone}.",
    cityHeading: "Gutter Installation in {city}, TX",
    urgency: "Medium",
    symptoms: ["water spilling over the front edge of the gutter during rain", "staining, streaks, or peeling paint on fascia boards below the gutter", "water pooling beside the foundation or washing out mulch beds after storms", "sagging gutter runs or visible standing water days after rain", "leaks dripping from seams, corners, or end caps", "downspouts discharging right against the slab instead of away from it", "plants or seedlings growing in the gutter channel", "mosquitoes breeding in standing gutter water in summer"],
    steps: ["Watch the gutters during the next rain if it is safe -- note exactly where water overflows, drips, or pools.", "Photograph sagging runs, leaking seams, and downspout discharge points from the ground.", "Check where each downspout sends water: it should discharge several feet from the slab, not against it.", "Do not climb a ladder onto a wet roof or lean one against a gutter -- the gutter is not a support.", "Request a provider connection and describe roof size, storeys, tree cover, and what you observed.", "Ask the contractor to separate cleaning, repair, guard, and replacement pricing in writing before approving work."],
    callPrep: ["Your city, roof size if known, and number of storeys.", "What you see in rain: overflow, dripping seams, sagging, or pooling at the slab.", "Tree cover over the roof -- oaks, pecans, or pines change the debris load.", "Gutter material and age if known: aluminum, steel, copper, or vinyl.", "Whether downspouts connect to underground drains or discharge on the surface.", "Photos taken safely from the ground."],
    commonCauses: ["DFW storm volume overwhelming undersized 5-inch gutters on large or steep roof planes", "oak tassels, pecan debris, and leaf sludge blocking the channel and downspout outlets", "hangers spaced too far apart or screwed into rotten fascia, letting runs sag", "seam sealant failing under Texas heat and thermal movement", "hail and wind damage denting runs and loosening fasteners", "downspouts too small, too few, or discharging against the foundation", "shingle grit washing off an aging roof and settling as heavy sediment"],
    mistakesToAvoid: ["Do not assume overflow means the gutter is clogged -- undersizing and bad pitch overflow too.", "Do not fit gutter guards over a sagging or wrongly pitched gutter and expect overflow to stop.", "Do not let downspouts discharge against the slab -- DFW clay soil movement starts with uneven moisture.", "Do not accept a single lump-sum quote with no split between cleaning, repair, guards, and replacement.", "Do not pressure-wash shingle grit and debris into downspouts connected to underground drains."],
    costDiscussion: "Gutter work cost in Dallas-Fort Worth depends on the linear feet of gutter, the size and material, roof height and pitch, the number of corners and downspouts, and whether fascia repair is needed before anything can be hung. Cleaning is priced by house size and debris load; guards by the linear foot and mesh type; repair by the section; full replacement by the whole system. We do not publish invented prices: ask the matched contractor for an itemised written quote that separates materials, labour, downspouts, guards, and any fascia or soffit work, and confirm what warranty covers seams and hangers before you approve anything.",
    costFactors: ["linear feet of gutter and number of corners", "gutter size (5-inch vs 6-inch) and material -- aluminum, steel, copper, vinyl", "roof height, pitch, and access for ladders or lifts", "number and size of downspouts and discharge extensions", "fascia condition -- rotten fascia must be repaired before hanging", "guard type if fitted: mesh, screen, foam, or brush", "debris load and how long since the last cleaning"],
    faqSeed: ["What is seamless gutter installation?", "5-inch or 6-inch gutters for a DFW home?", "How many downspouts does my house need?", "How long does gutter installation take?", "What gutter material lasts longest in Texas heat?"]
  },
  {
    // Gutter cluster added 16 Dec 2026 (user order): Ahrefs paid US
    // gutter guards 73,000/KD6, gutter guard 24,000/KD0, gutter guard installation 12,000/KD1, best gutter guards 6,600/KD2, gutter covers 5,500/KD16. No gutter owner existed on PH.
    slug: "gutter-guards",
    name: "gutter guards",
    categorySlug: "drain-cleaning",
    shortAnswer: "Gutter guards in Dallas-Fort Worth: gutter guard installation matched to a local provider, with honest guidance on mesh, screen, foam, and brush types for DFW oak and pecan debris. Guards cut cleaning frequency but do not fix sagging or bad pitch.",
    seoTitle: "Gutter Guards in DFW: Best Gutter Guard Options",
    seoH1: "Gutter Guards in Dallas-Fort Worth",
    seoIntro: "Gutter guards keep leaves, oak tassels, pecan debris, and shingle grit out of the gutter channel so rainwater keeps moving to the downspouts instead of backing up and spilling over. Plumbing Hands is a free referral service -- we connect DFW homeowners with a local provider for gutter guard installation, we do not fit gutter guards ourselves. The best gutter guards for a Dallas-Fort Worth home depend on the trees over the roof: fine stainless mesh suits small debris and heavy leaf load, while foam and brush inserts are cheaper but clog and degrade faster in Texas heat. Guards reduce cleaning frequency; they do not make a gutter maintenance-free, and a guard fitted over a sagging or wrongly pitched gutter will not fix overflow.",
    seoDescription: "Gutter Guards in DFW in Dallas-Fort Worth: free referral to a local gutter contractor. Call {phone}.",
    cityHeading: "Gutter Guards in {city}, TX",
    urgency: "Medium",
    symptoms: ["water spilling over the front edge of the gutter during rain", "staining, streaks, or peeling paint on fascia boards below the gutter", "water pooling beside the foundation or washing out mulch beds after storms", "sagging gutter runs or visible standing water days after rain", "leaks dripping from seams, corners, or end caps", "downspouts discharging right against the slab instead of away from it", "plants or seedlings growing in the gutter channel", "mosquitoes breeding in standing gutter water in summer"],
    steps: ["Watch the gutters during the next rain if it is safe -- note exactly where water overflows, drips, or pools.", "Photograph sagging runs, leaking seams, and downspout discharge points from the ground.", "Check where each downspout sends water: it should discharge several feet from the slab, not against it.", "Do not climb a ladder onto a wet roof or lean one against a gutter -- the gutter is not a support.", "Request a provider connection and describe roof size, storeys, tree cover, and what you observed.", "Ask the contractor to separate cleaning, repair, guard, and replacement pricing in writing before approving work."],
    callPrep: ["Your city, roof size if known, and number of storeys.", "What you see in rain: overflow, dripping seams, sagging, or pooling at the slab.", "Tree cover over the roof -- oaks, pecans, or pines change the debris load.", "Gutter material and age if known: aluminum, steel, copper, or vinyl.", "Whether downspouts connect to underground drains or discharge on the surface.", "Photos taken safely from the ground."],
    commonCauses: ["DFW storm volume overwhelming undersized 5-inch gutters on large or steep roof planes", "oak tassels, pecan debris, and leaf sludge blocking the channel and downspout outlets", "hangers spaced too far apart or screwed into rotten fascia, letting runs sag", "seam sealant failing under Texas heat and thermal movement", "hail and wind damage denting runs and loosening fasteners", "downspouts too small, too few, or discharging against the foundation", "shingle grit washing off an aging roof and settling as heavy sediment"],
    mistakesToAvoid: ["Do not assume overflow means the gutter is clogged -- undersizing and bad pitch overflow too.", "Do not fit gutter guards over a sagging or wrongly pitched gutter and expect overflow to stop.", "Do not let downspouts discharge against the slab -- DFW clay soil movement starts with uneven moisture.", "Do not accept a single lump-sum quote with no split between cleaning, repair, guards, and replacement.", "Do not pressure-wash shingle grit and debris into downspouts connected to underground drains."],
    costDiscussion: "Gutter work cost in Dallas-Fort Worth depends on the linear feet of gutter, the size and material, roof height and pitch, the number of corners and downspouts, and whether fascia repair is needed before anything can be hung. Cleaning is priced by house size and debris load; guards by the linear foot and mesh type; repair by the section; full replacement by the whole system. We do not publish invented prices: ask the matched contractor for an itemised written quote that separates materials, labour, downspouts, guards, and any fascia or soffit work, and confirm what warranty covers seams and hangers before you approve anything.",
    costFactors: ["linear feet of gutter and number of corners", "gutter size (5-inch vs 6-inch) and material -- aluminum, steel, copper, vinyl", "roof height, pitch, and access for ladders or lifts", "number and size of downspouts and discharge extensions", "fascia condition -- rotten fascia must be repaired before hanging", "guard type if fitted: mesh, screen, foam, or brush", "debris load and how long since the last cleaning"],
    faqSeed: ["What are the best gutter guards for oak trees in DFW?", "Do gutter guards eliminate gutter cleaning?", "Mesh vs foam vs brush gutter guards: which is best?", "Can gutter guards cause overflow in heavy rain?", "How long do gutter guards last?"]
  },
  {
    // Gutter cluster added 16 Dec 2026 (user order): Ahrefs paid US
    // gutter repair 35,000/KD15, gutter replacement 21,000/KD3, gutter downspout 6,600/KD3. No gutter owner existed on PH.
    slug: "gutter-repair",
    name: "gutter repair",
    categorySlug: "drain-cleaning",
    shortAnswer: "Gutter repair in Dallas-Fort Worth: leaking seams, sagging runs, loose hangers, and downspout problems matched to a local gutter contractor, with gutter replacement guidance when repair no longer pays. Standing water and overflow beside the slab are the urgent signs.",
    seoTitle: "Gutter Repair in DFW: Leaks, Sagging & Replacement",
    seoH1: "Gutter Repair in Dallas-Fort Worth",
    seoIntro: "Gutter repair in Dallas-Fort Worth fixes leaking seams and corners, sagging runs that hold standing water, loose hangers, crushed sections, and downspouts that have pulled away from the wall. Plumbing Hands is a free referral service -- we connect you with a local gutter contractor for gutter repair and, where repair no longer makes sense, gutter replacement; we do not do the work ourselves. DFW hail, wind, ladder damage, and years of thermal movement work fasteners loose and open seams, while standing water in a low spot rusts steel gutters and breeds mosquitoes in summer. The honest question on every repair call is whether the section can be resealed and rehung, or whether the metal itself has failed.",
    seoDescription: "Gutter Repair in DFW in Dallas-Fort Worth: free referral to a local gutter contractor. Call {phone}.",
    cityHeading: "Gutter Repair in {city}, TX",
    urgency: "Medium",
    symptoms: ["water spilling over the front edge of the gutter during rain", "staining, streaks, or peeling paint on fascia boards below the gutter", "water pooling beside the foundation or washing out mulch beds after storms", "sagging gutter runs or visible standing water days after rain", "leaks dripping from seams, corners, or end caps", "downspouts discharging right against the slab instead of away from it", "plants or seedlings growing in the gutter channel", "mosquitoes breeding in standing gutter water in summer"],
    steps: ["Watch the gutters during the next rain if it is safe -- note exactly where water overflows, drips, or pools.", "Photograph sagging runs, leaking seams, and downspout discharge points from the ground.", "Check where each downspout sends water: it should discharge several feet from the slab, not against it.", "Do not climb a ladder onto a wet roof or lean one against a gutter -- the gutter is not a support.", "Request a provider connection and describe roof size, storeys, tree cover, and what you observed.", "Ask the contractor to separate cleaning, repair, guard, and replacement pricing in writing before approving work."],
    callPrep: ["Your city, roof size if known, and number of storeys.", "What you see in rain: overflow, dripping seams, sagging, or pooling at the slab.", "Tree cover over the roof -- oaks, pecans, or pines change the debris load.", "Gutter material and age if known: aluminum, steel, copper, or vinyl.", "Whether downspouts connect to underground drains or discharge on the surface.", "Photos taken safely from the ground."],
    commonCauses: ["DFW storm volume overwhelming undersized 5-inch gutters on large or steep roof planes", "oak tassels, pecan debris, and leaf sludge blocking the channel and downspout outlets", "hangers spaced too far apart or screwed into rotten fascia, letting runs sag", "seam sealant failing under Texas heat and thermal movement", "hail and wind damage denting runs and loosening fasteners", "downspouts too small, too few, or discharging against the foundation", "shingle grit washing off an aging roof and settling as heavy sediment"],
    mistakesToAvoid: ["Do not assume overflow means the gutter is clogged -- undersizing and bad pitch overflow too.", "Do not fit gutter guards over a sagging or wrongly pitched gutter and expect overflow to stop.", "Do not let downspouts discharge against the slab -- DFW clay soil movement starts with uneven moisture.", "Do not accept a single lump-sum quote with no split between cleaning, repair, guards, and replacement.", "Do not pressure-wash shingle grit and debris into downspouts connected to underground drains."],
    costDiscussion: "Gutter work cost in Dallas-Fort Worth depends on the linear feet of gutter, the size and material, roof height and pitch, the number of corners and downspouts, and whether fascia repair is needed before anything can be hung. Cleaning is priced by house size and debris load; guards by the linear foot and mesh type; repair by the section; full replacement by the whole system. We do not publish invented prices: ask the matched contractor for an itemised written quote that separates materials, labour, downspouts, guards, and any fascia or soffit work, and confirm what warranty covers seams and hangers before you approve anything.",
    costFactors: ["linear feet of gutter and number of corners", "gutter size (5-inch vs 6-inch) and material -- aluminum, steel, copper, vinyl", "roof height, pitch, and access for ladders or lifts", "number and size of downspouts and discharge extensions", "fascia condition -- rotten fascia must be repaired before hanging", "guard type if fitted: mesh, screen, foam, or brush", "debris load and how long since the last cleaning"],
    faqSeed: ["Can a leaking gutter seam be repaired or must it be replaced?", "Why is my gutter sagging and holding water?", "When is gutter replacement better than repair?", "What causes downspouts to pull away from the wall?", "Does hail damage count as a gutter repair?"]
  },
  {
    // Gutter cluster added 16 Dec 2026 (user order): Ahrefs paid US
    // gutter cleaning service 21,000/KD0, gutter cleaning tools 6,000/KD0. No gutter owner existed on PH.
    slug: "gutter-cleaning-service",
    name: "gutter cleaning service",
    categorySlug: "drain-cleaning",
    shortAnswer: "Gutter cleaning service in Dallas-Fort Worth: clogged gutters and downspouts cleared and flushed, matched to a local provider. Spring oak tassels and autumn leaves are the peak DFW debris seasons, and overflow beside the slab is the damage to prevent.",
    seoTitle: "Gutter Cleaning Service in DFW: Clogged Gutter Help",
    seoH1: "Gutter Cleaning Service in Dallas-Fort Worth",
    seoIntro: "A gutter cleaning service clears leaves, oak tassels, pecan shells, mud, and shingle grit from the gutter channel and flushes the downspouts so storm water has a clear path off the roof. Plumbing Hands is a free referral service -- we connect DFW homeowners with a local provider for gutter cleaning, we do not clean gutters ourselves. In Dallas-Fort Worth the big debris drops are spring oak pollen tassels and autumn leaf fall, and a gutter that looks fine from the ground can be holding two inches of wet sludge that overflows in the first hard rain. Overflow is not cosmetic: water dumped beside the house saturates the soil against the slab, stains brick and fascia, and feeds the foundation movement DFW clay soil is known for.",
    seoDescription: "Gutter Cleaning Service in DFW in Dallas-Fort Worth: free referral to a local gutter contractor. Call {phone}.",
    cityHeading: "Gutter Cleaning Service in {city}, TX",
    urgency: "Medium",
    symptoms: ["water spilling over the front edge of the gutter during rain", "staining, streaks, or peeling paint on fascia boards below the gutter", "water pooling beside the foundation or washing out mulch beds after storms", "sagging gutter runs or visible standing water days after rain", "leaks dripping from seams, corners, or end caps", "downspouts discharging right against the slab instead of away from it", "plants or seedlings growing in the gutter channel", "mosquitoes breeding in standing gutter water in summer"],
    steps: ["Watch the gutters during the next rain if it is safe -- note exactly where water overflows, drips, or pools.", "Photograph sagging runs, leaking seams, and downspout discharge points from the ground.", "Check where each downspout sends water: it should discharge several feet from the slab, not against it.", "Do not climb a ladder onto a wet roof or lean one against a gutter -- the gutter is not a support.", "Request a provider connection and describe roof size, storeys, tree cover, and what you observed.", "Ask the contractor to separate cleaning, repair, guard, and replacement pricing in writing before approving work."],
    callPrep: ["Your city, roof size if known, and number of storeys.", "What you see in rain: overflow, dripping seams, sagging, or pooling at the slab.", "Tree cover over the roof -- oaks, pecans, or pines change the debris load.", "Gutter material and age if known: aluminum, steel, copper, or vinyl.", "Whether downspouts connect to underground drains or discharge on the surface.", "Photos taken safely from the ground."],
    commonCauses: ["DFW storm volume overwhelming undersized 5-inch gutters on large or steep roof planes", "oak tassels, pecan debris, and leaf sludge blocking the channel and downspout outlets", "hangers spaced too far apart or screwed into rotten fascia, letting runs sag", "seam sealant failing under Texas heat and thermal movement", "hail and wind damage denting runs and loosening fasteners", "downspouts too small, too few, or discharging against the foundation", "shingle grit washing off an aging roof and settling as heavy sediment"],
    mistakesToAvoid: ["Do not assume overflow means the gutter is clogged -- undersizing and bad pitch overflow too.", "Do not fit gutter guards over a sagging or wrongly pitched gutter and expect overflow to stop.", "Do not let downspouts discharge against the slab -- DFW clay soil movement starts with uneven moisture.", "Do not accept a single lump-sum quote with no split between cleaning, repair, guards, and replacement.", "Do not pressure-wash shingle grit and debris into downspouts connected to underground drains."],
    costDiscussion: "Gutter work cost in Dallas-Fort Worth depends on the linear feet of gutter, the size and material, roof height and pitch, the number of corners and downspouts, and whether fascia repair is needed before anything can be hung. Cleaning is priced by house size and debris load; guards by the linear foot and mesh type; repair by the section; full replacement by the whole system. We do not publish invented prices: ask the matched contractor for an itemised written quote that separates materials, labour, downspouts, guards, and any fascia or soffit work, and confirm what warranty covers seams and hangers before you approve anything.",
    costFactors: ["linear feet of gutter and number of corners", "gutter size (5-inch vs 6-inch) and material -- aluminum, steel, copper, vinyl", "roof height, pitch, and access for ladders or lifts", "number and size of downspouts and discharge extensions", "fascia condition -- rotten fascia must be repaired before hanging", "guard type if fitted: mesh, screen, foam, or brush", "debris load and how long since the last cleaning"],
    faqSeed: ["How often should gutters be cleaned in Dallas-Fort Worth?", "What happens if gutters are never cleaned?", "Does gutter cleaning include flushing downspouts?", "When is the best time for gutter cleaning in DFW?", "Can I clean gutters myself or should I hire it out?"]
  }
];

export const featuredServices = services.slice(0, 6);
export const day2PrimaryServiceSlugs = services.slice(0, 8).map((service) => service.slug);
