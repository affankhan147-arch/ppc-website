import type { PageEnhancement } from "./pageEnhancements";

// AdSense Fix 3 continuation (5 Dec 2026) — next-weakest tier of
// city x service combos, measured live 5 Dec 2026 (Method B body words =
// <main> text cut at "Frequently asked questions" / "Official resources").
// The 15 picks below measured 612-627 words live; all 204 combos deepened
// by Batch C / H-1-H-7 / Batch 2 / Batch 3 were excluded (recomputed from
// the 2 Dec 2026 sweep, then confirmed live). 12 entries live in this
// file; the other 3 (irving, mckinney, plano 24-hour) are inline entries
// in pageEnhancements.ts after the spreads, so they are replaced inline
// there instead — a spread entry would lose to them.
// Facts are grounded in the repo's own data only: cities.ts, waterHardness.ts
// (Frisco/McKinney 10-14 gpg Very Hard; Plano/Allen 9-13 gpg Hard to Very
// Hard), the per-city expansion files, and the Mansfield/McKinney/Plano
// city-overview enhancements (incl. Plano median home built 1993).
// No prices, testimonials, reviews, addresses, coordinates, hours, or
// named experts. No proximity-keyword phrasing anywhere.

export const fix3Dec5CityServiceEnhancements: Record<string, PageEnhancement> = {
  "frisco/main-sewer-line-clog": {
    decisionTitle: "Main sewer line clogs in Frisco: new-home causes first",
    decisionIntro:
      "A main sewer line clog in Frisco usually has a different cause than the same symptom in an older DFW city, and starting from the wrong cause wastes the first visit. Frisco's housing stock is overwhelmingly 2000s-2020s construction, so most homes run newer PVC sewer lines that resist root intrusion far better than the older clay and cast-iron laterals common in Dallas or Fort Worth. When a Frisco main line slows or backs up, the likelier causes are leftover construction debris settled in the line since the original build, a misaligned or offset joint where soil settlement moved a newer subdivision's grading, or a fixture-level clog working its way toward the main. Frisco's dense, HOA-governed subdivisions add a coordination step: a shared subdivision drain line can carry a problem from one home to the next, and exterior excavation usually needs HOA notification first. Frisco water tests in the 10-14 grains-per-gallon Very Hard range, so mineral scale is a slow background factor in older fixtures even when it is not the cause of the clog. A sewer line repair here starts with a camera inspection, not digging, and hydro jetting services are the usual clearing method once the camera shows whether the blockage is debris, a joint offset, or scale.",
    decisionItems: [
      "Multiple fixtures backing up at once still points to the main line, not a single drain",
      "Homes finished within the last 1-3 years should check for leftover construction debris (drywall, adhesive, wood scraps) before assuming a structural issue",
      "Newer subdivisions with recent grading work can see joint misalignment from soil settlement",
      "A sewer camera inspection confirms the cause before any digging is proposed"
    ],
    providerTitle: "What a Frisco plumber checks first",
    providerItems: [
      "Camera inspection of the PVC main to tell debris apart from a joint separation or scale buildup.",
      "Cleanout location relative to the home's original builder plumbing plan, since newer subdivisions vary in where the cleanout sits.",
      "Whether the issue is isolated to one home or a shared subdivision line affecting neighbors.",
      "HOA notification requirements before any exterior excavation, and whether hydro jetting is the right clearing method for what the camera found."
    ],
    safetyTitle: "Sewage backup safety in Frisco",
    safetyItems: [
      "Stop using water in the home until the line is cleared, so a partial clog does not become a full backup.",
      "Avoid contact with backed-up wastewater, and keep children and pets out of the affected area.",
      "Ventilate the area if sewer gas odor is present, and do not ignore a gas smell that returns after clearing.",
      "Note whether the backup followed recent grading or construction nearby, since soil movement can shift a joint."
    ],
    preventionTitle: "Frisco main-line prevention notes",
    preventionItems: [
      "Know where the main cleanout is before a backup happens; in newer subdivisions it is not always in the obvious spot.",
      "Treat slow drains across several fixtures as a main-line warning, not a series of separate clogs.",
      "For a home finished in the last few years, ask whether construction debris was ever flushed from the line after the build."
    ],
    extraFaqs: [
      {
        question: "Why would a new Frisco home get a main sewer line clog?",
        answer:
          "Newer PVC lines resist root intrusion well, so the usual cause in a recently built Frisco home is leftover construction debris settled in the line since the original build, or a joint that shifted as the subdivision's soil settled after grading. A camera inspection tells the two apart before anyone proposes digging."
      },
      {
        question: "What does hydro jetting cost for a Frisco main sewer line?",
        answer:
          "There is no fixed price to quote: hydro jetting cost depends on cleanout access, the length of line to clear, and what the camera inspection finds. Ask the matched provider for a price after the inspection, and confirm whether the quote covers the full main line or only the accessible section."
      },
      {
        question: "Do Frisco's HOA subdivisions change how a sewer clog is handled?",
        answer:
          "They can add a step. Dense HOA-governed subdivisions sometimes share drain lines between homes, and exterior excavation usually needs HOA notification first. Mentioning the subdivision and whether neighbors have similar symptoms helps the provider plan access before arriving."
      }
    ],
    extraLinks: [
      { label: "Sewer line repair cost calculator", href: "/tools/sewer-line-repair-cost-calculator" },
      { label: "Frisco service area", href: "/cities/frisco" },
      { label: "Main sewer line clog service", href: "/services/main-sewer-line-clog" }
    ]
  },
  "garland/toilet-overflow-emergency": {
    decisionTitle: "Garland toilet overflow: older lines or newer build?",
    decisionIntro:
      "A toilet overflow in Garland usually comes down to which half of the city the home sits in, because the waste lines are that different. Garland's older central homes, built mostly in the 1960s-80s, are more likely to still have original clay or cast-iron waste lines, and mature trees in those established neighborhoods push roots into the same aging laterals, so a toilet backup there is often the first sign of buildup further down the line rather than a simple trap clog. Newer construction near Lake Ray Hubbard typically runs modern PVC waste lines that are far less prone to that kind of blockage, so an overflow there more often traces to the fixture itself or a single branch. A plumber for toilet leak and toilet repair work in Garland therefore starts by asking the home's approximate age and section of the city, and whether other fixtures are backing up at the same time. Water heaters in the older stock, if not already replaced, are often well past their typical 8-12 year service life, which matters when the overflow call turns into a wider look at the home's plumbing.",
    decisionItems: [
      "Note your home's approximate age and section of Garland, since waste line material differs significantly.",
      "Describe whether the toilet is overflowing from a simple clog or backing up alongside other fixtures.",
      "Mention if water has reached flooring outside the bathroom, which changes response urgency.",
      "Ask whether a camera inspection is appropriate for a recurring overflow in an older home."
    ],
    providerTitle: "What a Garland toilet overflow provider may check",
    providerItems: [
      "Whether the blockage is isolated to the toilet's trap or extends into a shared branch or lateral line.",
      "Original clay or cast-iron waste line condition in older central Garland homes, including root intrusion from mature trees.",
      "Newer PVC waste line condition in Lake Ray Hubbard-area construction, where a fixture-level cause is more likely.",
      "Water damage to flooring, particularly relevant in slab-foundation homes typical of the era."
    ],
    safetyTitle: "When a Garland toilet overflow is urgent",
    safetyItems: [
      "Water continuing to rise after the shutoff valve behind the toilet has been closed.",
      "Overflow reaching flooring outside the bathroom, especially on slab foundations where water spreads fast.",
      "Multiple fixtures backing up at the same time as the toilet, which points to the main line.",
      "Wastewater rather than clean water, which raises cleanup and health urgency."
    ],
    preventionTitle: "Garland-specific prevention notes",
    preventionItems: [
      "Older central Garland homes with original clay or cast-iron waste lines benefit from periodic camera inspection.",
      "Know the location of the toilet's shutoff valve in advance so water flow can be stopped immediately.",
      "Note the home's build era when requesting service so the right equipment is dispatched."
    ],
    extraFaqs: [
      {
        question: "Why do older Garland homes see more toilet overflow issues?",
        answer:
          "Original clay or cast-iron waste lines common in Garland's 1960s-80s housing stock are more prone to buildup that shows up first as a toilet backup, unlike the modern PVC waste lines typical of newer Lake Ray Hubbard-area construction. Mature trees in the older neighborhoods add root intrusion to the same aging laterals."
      },
      {
        question: "My Garland toilet keeps overflowing after plunging. What next?",
        answer:
          "A toilet that keeps overflowing after plunging usually means the blockage is past the trap, in the branch or the lateral. In an older central Garland home that points to buildup or roots in a clay or cast-iron line, and a camera inspection is the usual next step before any repair is proposed."
      },
      {
        question: "Does a toilet overflow near Lake Ray Hubbard differ from one in central Garland?",
        answer:
          "Often, yes. Newer Lake Ray Hubbard-area homes typically have PVC waste lines, so an overflow there more often comes from the fixture or a single branch. Central Garland's older clay or cast-iron lines are more likely to carry a deeper buildup, which is why the home's age and section of the city are the first things a provider asks."
      }
    ],
    extraLinks: [
      { label: "Garland service area", href: "/cities/garland" },
      { label: "Toilet overflow emergency service", href: "/services/toilet-overflow-emergency" },
      { label: "Sink and shower drain backup in Garland", href: "/cities/garland/sink-and-shower-drain-backup" }
    ]
  },
  "allen/burst-pipe-emergency": {
    decisionTitle: "Burst pipes in Allen: corrosion, slab stress, or freeze?",
    decisionIntro:
      "A burst pipe in Allen most often traces back to one of three causes, and naming the right one first shapes everything that follows. Allen's older homes with original galvanized plumbing are prone to corrosion-driven bursts, often preceded by discolored water in the weeks before the leak, while the city's clay-soil-related slab stress, common to the broader DFW area, can compound aging pipe issues regardless of construction era. The third cause is a hard freeze: pipes in attics, garages, and exterior walls can split when temperatures stay below freezing, and a pipe can crack while frozen and only start leaking once it thaws. Allen water tests in the 9-13 grains-per-gallon Hard to Very Hard range, so mineral scale builds inside pipes and fixtures over time and adds to the wear on older lines. Larger, newer Allen homes also carry higher hot-water demand, which matters when a burst involves a water heater connection. Saying roughly when the house was built and whether the burst followed a freeze or came with discolored water helps the provider arrive with the right plan.",
    decisionItems: [
      "Older homes should suspect galvanized pipe corrosion first",
      "Discolored water in the weeks before a leak is a common warning sign",
      "Clay-soil-related slab stress is a relevant factor for any Allen property",
      "Mention your home's approximate construction era when requesting service"
    ],
    providerTitle: "What an Allen plumber checks first",
    providerItems: [
      "Original galvanized pipe corrosion in older Allen homes, and whether discolored water preceded the burst.",
      "Clay-soil-related slab stress contributing to the failure, including any prior foundation movement.",
      "Pipes in unheated attics, garages, and exterior walls if the burst followed a hard freeze.",
      "Water shutoff condition and immediate damage mitigation, including whether the main valve closes fully."
    ],
    safetyTitle: "Burst pipe safety in Allen",
    safetyItems: [
      "Shut off the main water supply immediately, not just the valve nearest the burst.",
      "Turn off electricity to any affected areas near standing water.",
      "Document damage with photos before cleanup for insurance claims.",
      "Stay out from under a ceiling that is sagging or dripping, since it can come down."
    ],
    preventionTitle: "Freeze and corrosion prevention for Allen homes",
    preventionItems: [
      "Before a hard freeze, disconnect hoses, insulate outdoor faucets and exposed pipes, and know where the main shutoff is.",
      "Drip exposed faucets and keep cabinet doors open under sinks on outside walls during a freeze warning.",
      "Treat discolored water as a warning sign in an older home and mention it when you call, rather than waiting for a burst."
    ],
    extraFaqs: [
      {
        question: "Where is the main water shutoff in an Allen home?",
        answer:
          "In many Allen homes it is in the garage, a utility closet, or the meter box near the curb. Find it before you need it, because in a burst-pipe emergency you do not want to be hunting for it while water spreads. If the valve will not turn, do not force it hard enough to break it; look for another upstream valve and call for help."
      },
      {
        question: "Does discolored water mean my Allen pipes are about to burst?",
        answer:
          "Not always, but in an older Allen home with original galvanized plumbing it is a common warning sign: corrosion inside the pipe discolours the water in the weeks before a leak. Mentioning it when you call helps the provider treat the burst as a corrosion failure rather than a freeze or fitting failure."
      },
      {
        question: "How do I protect Allen pipes before the next hard freeze?",
        answer:
          "Disconnect hoses, insulate outdoor faucets and exposed pipes in the attic, the garage, and on outside walls, and know where the main shutoff is. During a freeze warning, drip exposed faucets and keep cabinet doors open under sinks on outside walls. A pipe can crack while frozen and only leak once it thaws, so check those runs after the freeze passes."
      }
    ],
    extraLinks: [
      { label: "Burst pipe repair cost in Allen", href: "/cost-guides/burst-pipe-emergency-cost-guide" },
      { label: "Frozen pipes in DFW: prevention before the next freeze", href: "/blog/frozen-pipes-dallas-fort-worth-prevention-before-the-next-freeze" },
      { label: "Allen service area", href: "/cities/allen" }
    ]
  },
  "irving/toilet-overflow-emergency": {
    decisionTitle: "Irving toilet overflow: shared stack or single-family line?",
    decisionIntro:
      "A toilet overflow in Irving depends first on the building, because the city holds two very different plumbing layouts side by side. Newer multi-family and townhome buildings near the DFW Airport corridor often share vertical stacks, so a toilet overflow can affect a neighboring unit and may need property management involved before work starts. Older Las Colinas-area single-family homes have independent waste lines, so the same symptom there is a single-home problem and the cause is more often the trap, a branch, or the home's own lateral. A plumber for toilet leak and toilet repair work in Irving therefore asks first whether the home is an older Las Colinas-area single-family property or a newer multi-family or townhome unit, and whether a neighboring unit may also be affected. Irving's central position between Dallas and Fort Worth near DFW Airport generally supports good provider coverage, but shared-line properties may need extra lead time to coordinate access with an HOA or property manager.",
    decisionItems: [
      "Say whether you're in an older Las Colinas-area single-family home or a newer multi-family/townhome unit with shared stacks.",
      "Describe whether the toilet is overflowing from a simple clog or backing up alongside other fixtures.",
      "In shared-stack construction, note whether a neighboring unit may also be affected.",
      "Mention if water has reached flooring outside the bathroom or a shared wall, which changes response urgency."
    ],
    providerTitle: "What an Irving toilet overflow provider may check",
    providerItems: [
      "Whether the blockage is isolated to the toilet's trap or extends into a shared stack in multi-family construction.",
      "Independent waste line condition in older Las Colinas-area single-family homes.",
      "Water damage risk to a neighboring unit or shared wall in denser construction.",
      "Whether property management needs to be notified for a shared-stack issue before work begins."
    ],
    safetyTitle: "When an Irving toilet overflow is urgent",
    safetyItems: [
      "Water continuing to rise after the shutoff valve behind the toilet has been closed.",
      "Overflow reaching a neighboring unit in shared-stack multi-family construction.",
      "Multiple fixtures backing up at the same time as the toilet.",
      "Wastewater rather than clean water, which raises cleanup and health urgency."
    ],
    preventionTitle: "Irving-specific prevention notes",
    preventionItems: [
      "Multi-family residents benefit from knowing whether their building has shared stacks before an overflow happens.",
      "Older Las Colinas-area homeowners with independent waste lines benefit from periodic camera inspection.",
      "Know the location of the toilet's shutoff valve in advance so water flow can be stopped immediately."
    ],
    extraFaqs: [
      {
        question: "Can an Irving toilet overflow affect a neighboring unit?",
        answer:
          "In newer multi-family and townhome buildings near the DFW Airport corridor that share vertical stacks, yes -- an overflow can affect a neighboring unit. Mentioning your building type helps the provider and property management respond appropriately."
      },
      {
        question: "My Irving apartment toilet is overflowing. Who do I call first?",
        answer:
          "Shut off the water at the valve behind the toilet first, then tell property management as well as requesting a plumber: in a shared-stack building the overflow may involve a common line, and management usually needs to know before work starts on shared areas."
      },
      {
        question: "Why does my Irving toilet keep clogging if the building is new?",
        answer:
          "Newer multi-family and townhome construction near the DFW Airport corridor often shares vertical stacks, so a recurring clog can come from the shared stack rather than the toilet itself. Newer low-flow toilets are also more prone to clogging on tissue and wipes than older, higher-volume-flush models."
      }
    ],
    extraLinks: [
      { label: "Irving service area", href: "/cities/irving" },
      { label: "Toilet overflow emergency service", href: "/services/toilet-overflow-emergency" },
      { label: "Sink and shower drain backup in Irving", href: "/cities/irving/sink-and-shower-drain-backup" }
    ]
  },
  "bedford/burst-pipe-emergency": {
    decisionTitle: "Burst pipes in Bedford: 1960s core or Mayfair Hills?",
    decisionIntro:
      "A burst pipe in Bedford most often comes down to which era the home was built in, because the city's housing falls into two distinct generations. Bedford's 1960s-70s core homes and 1980s neighborhoods like Mayfair Hills commonly have original galvanized piping prone to corrosion-driven bursts, sometimes preceded by discolored water in the weeks before the leak. The HEB area's expansive Blackland Prairie clay soil adds slab-stress risk regardless of construction era, so a burst can also follow soil movement after wet and dry spells rather than age alone. Bedford's water hardness runs around 107 PPM, which contributes to mineral scale buildup that shortens water heater lifespan and adds wear to older lines. A hard freeze is the third cause: pipes in attics, garages, and exterior walls can split when temperatures stay below freezing, and a pipe can crack while frozen and only start leaking once it thaws. Mentioning the home's approximate construction era and whether the burst followed a freeze helps the provider arrive with the right plan.",
    decisionItems: [
      "Homes from the 1960s-80s era should suspect galvanized pipe corrosion first",
      "Discolored water in the weeks before a leak is a common warning sign",
      "Clay-soil-related slab stress can compound aging pipe issues",
      "Mention your home's approximate construction era when requesting service"
    ],
    providerTitle: "What a Bedford plumber checks first",
    providerItems: [
      "Original galvanized pipe corrosion typical of the 1960s-80s construction eras, including Mayfair Hills.",
      "Prior discoloration or pressure complaints as corrosion indicators.",
      "Clay-soil-related slab stress contributing to the failure, given the HEB area's expansive Blackland Prairie clay.",
      "Water shutoff and immediate damage mitigation, including whether the main valve closes fully."
    ],
    safetyTitle: "Burst pipe safety in Bedford",
    safetyItems: [
      "Shut off the main water supply immediately, not just the valve nearest the burst.",
      "Turn off electricity to any affected areas near standing water.",
      "Document damage with photos before cleanup for insurance claims.",
      "Stay out from under a ceiling that is sagging or dripping, since it can come down."
    ],
    preventionTitle: "Freeze and corrosion prevention for Bedford homes",
    preventionItems: [
      "Before a hard freeze, disconnect hoses, insulate outdoor faucets and exposed pipes, and know where the main shutoff is.",
      "Drip exposed faucets and keep cabinet doors open under sinks on outside walls during a freeze warning.",
      "In a 1960s-80s home, treat discolored water as a warning sign and mention it when you call."
    ],
    extraFaqs: [
      {
        question: "Does a burst pipe in Mayfair Hills differ from one in Bedford's older core?",
        answer:
          "The cause is often similar -- original galvanized piping prone to corrosion -- but the setting differs: Mayfair Hills is a 1980s-era, tree-heavy neighborhood where cast-iron sewer lines also face root intrusion, while the 1960s-70s core more often shows advanced corrosion with discolored water beforehand. The home's era is the first thing a provider asks."
      },
      {
        question: "What does discolored water mean before a Bedford burst?",
        answer:
          "In a Bedford home from the 1960s-80s era with original galvanized piping, discolored water in the weeks before a leak is a common sign of corrosion inside the pipe. Mentioning it when you call helps the provider treat the burst as a corrosion failure rather than a freeze or fitting failure."
      },
      {
        question: "How do I protect Bedford pipes before the next hard freeze?",
        answer:
          "Disconnect hoses, insulate outdoor faucets and exposed pipes in the attic, the garage, and on outside walls, and know where the main shutoff is. During a freeze warning, drip exposed faucets and keep cabinet doors open under sinks on outside walls. A pipe can crack while frozen and only leak once it thaws, so check those runs after the freeze passes."
      }
    ],
    extraLinks: [
      { label: "Burst pipe repair cost in Bedford", href: "/cost-guides/burst-pipe-emergency-cost-guide" },
      { label: "Frozen pipes in DFW: prevention before the next freeze", href: "/blog/frozen-pipes-dallas-fort-worth-prevention-before-the-next-freeze" },
      { label: "Bedford service area", href: "/cities/bedford" }
    ]
  },
  "irving/sewer-backup-help": {
    decisionTitle: "Irving sewer backup: shared lateral or private line?",
    decisionIntro:
      "A sewer backup in Irving usually comes down to whether the line is shared or private, because the city holds both layouts. A shared lateral serving several units in newer multi-family or townhome construction near the DFW Airport corridor can back up for all of them at once, while an older Las Colinas-area single-family home has an independent lateral that fails on its own. That distinction decides who needs to be told, what the provider checks first, and whether the problem sits on the private side or points to a municipal main-line issue. A sewer backup plumber in Irving therefore asks first whether the property is an older Las Colinas-area home or shares a lateral with other units, and whether neighbors or property management are seeing the same symptoms. Sewer backup cleanup companies are sometimes needed as well when wastewater has reached flooring or living space, but the plumbing cause still has to be found first: a backup that recurs shortly after a previous clearing usually points to a structural issue in the line rather than a one-off blockage.",
    decisionItems: [
      "Say whether your property is an older Las Colinas-area single-family home or shares a lateral with other units.",
      "For shared-lateral properties, ask neighbors or property management if others are experiencing similar backups.",
      "Describe whether the backup affects the lowest fixtures first, a common main-line symptom.",
      "Ask whether the provider can distinguish a private lateral issue from a municipal main-line issue."
    ],
    providerTitle: "What an Irving sewer backup provider may check",
    providerItems: [
      "Independent lateral condition in older Las Colinas-area single-family homes.",
      "Shared lateral configuration and whether multiple units are affected in newer construction.",
      "Camera inspection of the lateral to rule out a structural break, root intrusion, or a collapsed section.",
      "Whether the issue is isolated to the property or points to a broader municipal main-line problem."
    ],
    safetyTitle: "When an Irving sewer backup is urgent",
    safetyItems: [
      "Sewage backing up into the lowest fixtures or floor drains.",
      "A shared-lateral backup affecting more than one unit in multi-family construction.",
      "Standing wastewater in a yard, garage, or living space.",
      "A backup that recurs shortly after a previous clearing, pointing to a structural issue."
    ],
    preventionTitle: "Irving-specific prevention notes",
    preventionItems: [
      "Older Las Colinas-area homes benefit from periodic lateral inspection even without an active backup.",
      "Shared-lateral property owners benefit from knowing their HOA's emergency plumbing coordination process in advance.",
      "Note whether neighbors have reported similar issues, which helps distinguish a private-line from a municipal-line problem."
    ],
    extraFaqs: [
      {
        question: "Why might several Irving units back up at the same time?",
        answer:
          "Newer multi-family and townhome construction near the DFW Airport corridor often shares a lateral across several units, so a backup in one can point to a shared-line issue affecting others -- unlike an older, independent Las Colinas-area single-family home."
      },
      {
        question: "How do I tell a private lateral problem from a city main problem in Irving?",
        answer:
          "If only your property is affected and the lowest fixtures back up first, the problem is more likely in the private lateral. If neighbors or other units have the same symptoms at the same time, it more likely points to a shared lateral or the municipal main. A camera inspection of the lateral is how a provider confirms which side the problem sits on."
      },
      {
        question: "What should I do first when sewage backs up in Irving?",
        answer:
          "Stop using water in the home so a partial backup does not get worse, avoid contact with the wastewater, and note whether the lowest fixtures or floor drains are affected first. In a shared-lateral building, tell property management as well, since other units may be affected."
      }
    ],
    extraLinks: [
      { label: "Sewer line repair cost calculator", href: "/tools/sewer-line-repair-cost-calculator" },
      { label: "Irving service area", href: "/cities/irving" },
      { label: "Sewer backup help service", href: "/services/sewer-backup-help" },
      { label: "Main sewer line clog in Irving", href: "/cities/irving/main-sewer-line-clog" }
    ]
  },
  "mansfield/24-hour-emergency-plumber": {
    decisionTitle: "24 hour plumber in Mansfield: older home or new community?",
    decisionIntro:
      "A call for a 24 hour plumber in Mansfield at 2 a.m. is answered faster when the provider knows which Mansfield the home belongs to, because the plumbing splits the same way the housing does. Mansfield sits across Tarrant, Johnson, and Ellis counties, and its homes range from 1970s and 80s properties near the historic downtown, still running original copper and galvanized supply lines and cast-iron sewer lines, to newer master-planned communities like Walnut Creek Valley, M3 Ranch, and South Pointe, which run PEX and PVC. The area's expansive clay soil and regional hard water are consistent factors across the city: clay soil can shift lines after heavy rain, and hard water wears fixtures and water heaters over time. At night the practical questions are the same as by day, only more urgent: whether water is still moving, whether the main shutoff closes, and whether the affected line is original to the home. Newer homes may still be under builder warranty, so keeping warranty details available helps if the problem turns out to be a construction or fitting issue rather than age.",
    decisionItems: [
      "Mention your home's approximate construction era, since pipe material varies between older homes and newer subdivisions.",
      "Ask whether the provider is familiar with both older copper/galvanized systems and newer PEX construction.",
      "Describe whether the affected fixture or line is original to the home.",
      "Note whether the issue started after recent heavy rain, which can affect soil movement."
    ],
    providerTitle: "What a Mansfield provider may check",
    providerItems: [
      "Original supply line material in older Mansfield homes, and whether discolored water preceded the failure.",
      "PEX system condition in newer communities like M3 Ranch and South Pointe.",
      "Clay-soil-related slab leak indicators given the area's expansive soil, including a warm spot on flooring.",
      "Regional water hardness effects on fixtures and water heaters."
    ],
    safetyTitle: "When to treat it as urgent in Mansfield",
    safetyItems: [
      "Water pooling near the foundation, which can point to a slab or supply-line break.",
      "A warm spot on flooring suggesting a slab leak under the house.",
      "Any shutoff valve that will not close during an active leak.",
      "Persistent discolored water suggesting advanced pipe corrosion."
    ],
    preventionTitle: "Mansfield-specific prevention notes",
    preventionItems: [
      "Older homes with original galvanized or copper piping benefit from a proactive assessment.",
      "Newer construction should have builder warranty details available.",
      "Know your home's construction era and neighborhood when requesting service."
    ],
    extraFaqs: [
      {
        question: "What counts as a 24-hour emergency in Mansfield?",
        answer:
          "An active leak that can damage property, wastewater exposure, a fixture shutdown, or water you cannot stop at the shutoff. A 24 hour plumber in Mansfield handles the late-night, overnight, weekend, and holiday calls: a leak at 2 a.m., a backed-up toilet on a Sunday. For a stable daytime issue, a same-day request is the usual path."
      },
      {
        question: "Does my Mansfield home's age matter on a 2 a.m. call?",
        answer:
          "Yes, because it changes the likely cause. A 1970s-80s home near the historic downtown more often has original copper or galvanized lines where corrosion is the suspect, while a newer Walnut Creek Valley, M3 Ranch, or South Pointe home more often has PEX, where a fitting or construction issue is likelier. Stating the era when you call helps the provider prepare."
      },
      {
        question: "My newer Mansfield home has a plumbing problem. Should I check the builder warranty?",
        answer:
          "It is worth having the warranty details available. Newer Mansfield communities like M3 Ranch and South Pointe may still be under builder warranty, and a fitting or installation issue may be covered. Mention the warranty when you call so the provider can note it before work begins."
      }
    ],
    extraLinks: [
      { label: "Mansfield service area", href: "/cities/mansfield" },
      { label: "24-hour emergency plumber service", href: "/services/24-hour-emergency-plumber" },
      { label: "Emergency plumbing cost guide", href: "/guides/dfw-emergency-plumbing-costs" }
    ]
  },
  "irving/same-day-plumber-connection": {
    decisionTitle: "Same-day plumber in Irving: what makes today realistic",
    decisionIntro:
      "A same-day plumber connection in Irving is usually realistic, but the details that decide it are the property type and the deadline behind the request. Irving's central location between Dallas and Fort Worth near DFW Airport generally supports good same-day coverage, and a 24 hour plumber network that already covers the city overnight is the same coverage that makes daytime same-day requests workable. The complication is shared-line property: newer multi-family and townhome buildings near the DFW Airport corridor often share vertical stacks and laterals, so a request there may need HOA or property management authorization before a provider can access shared areas, and that step can add lead time. Older Las Colinas-area single-family homes have independent lines and simpler access. Emergency plumbing services are the right path when water is active or spreading; a same-day request fits the contained problem that still needs resolving today -- a move-in date, an inspection deadline, or a fixture that cannot wait for the next business day.",
    decisionItems: [
      "Share your neighborhood or property type (older Las Colinas-area home versus newer multi-family/townhome) so provider proximity and access needs can be considered.",
      "Describe why the request is time-sensitive -- a move-in date, an inspection deadline, or a non-emergency issue you'd still like resolved today.",
      "For multi-family or townhome properties, confirm whether property management needs to authorize access in advance.",
      "Mention if this is a follow-up to a previous repair, since context can help the provider prepare before arriving."
    ],
    providerTitle: "What helps an Irving same-day request move faster",
    providerItems: [
      "Neighborhood or property-type information so the request can be matched to a provider realistically able to reach you today.",
      "A clear description of the issue and any time constraints, such as a closing date or move timeline.",
      "Confirmation that HOA or property management access requirements, if any, are already handled.",
      "Confirmation that someone will be available at the property during the arranged window."
    ],
    safetyTitle: "When a same-day request should be treated as more urgent",
    safetyItems: [
      "The issue is worsening while waiting for a scheduled appointment.",
      "A property sale, lease, or move-in deadline depends on same-day resolution.",
      "Multiple fixtures or a whole section of the property is currently unusable.",
      "The issue was flagged during an inspection and needs resolution before a closing date."
    ],
    preventionTitle: "Irving-specific scheduling notes",
    preventionItems: [
      "Irving's central DFW-area location generally supports consistent same-day coverage.",
      "Multi-family or townhome requests may need extra lead time if HOA or property management authorization is required first.",
      "Confirm pricing and arrival windows directly with the matched provider once availability is known."
    ],
    extraFaqs: [
      {
        question: "Does living in an Irving HOA community affect same-day plumbing service?",
        answer:
          "It can add a step. If your property requires HOA or property management authorization for a provider to access shared areas or lines, handling that in advance helps keep a same-day request on schedule."
      },
      {
        question: "Is a same-day request the same as a 24 hour plumber call in Irving?",
        answer:
          "Not quite. A 24 hour plumber call is for the late-night, overnight, weekend, and holiday emergencies: active leaks, backups, and fixture shutdowns. A same-day request is for a contained problem that still needs resolving today, such as a repair before a move-in or inspection deadline. If water is active or spreading, use the emergency path."
      },
      {
        question: "What should I have ready for a same-day request in Irving?",
        answer:
          "Your neighborhood or property type, a clear description of the issue, any deadline behind the request, and confirmation of who will be at the property during the arranged window. For a multi-family or townhome property, confirm whether property management has already authorized access."
      }
    ],
    extraLinks: [
      { label: "Irving service area", href: "/cities/irving" },
      { label: "Same-day plumber connection service", href: "/services/same-day-plumber-connection" },
      { label: "Commercial emergency plumbing in Irving", href: "/cities/irving/commercial-emergency-plumbing" }
    ]
  },
  "euless/burst-pipe-emergency": {
    decisionTitle: "Burst pipes in Euless: Bear Creek or Dominion?",
    decisionIntro:
      "A burst pipe in Euless usually comes down to which generation of the city the home belongs to, because the two tell different stories. In established Euless neighborhoods like Bear Creek, original galvanized piping from the 1960s-70s is prone to corrosion-driven bursts, often preceded by discolored water in the weeks before the leak. Newer developments like Dominion at Bear Creek more often see PEX fitting failures tied to the HEB tri-city area's expansive Blackland Prairie clay soil, which shifts with wet and dry spells and stresses joints and fittings rather than corroding the pipe itself. A history of foundation movement or repair on the property is therefore one of the most useful things to mention when calling, since it points the provider toward a soil-movement failure rather than an age failure. A hard freeze is the third cause: pipes in attics, garages, and exterior walls can split when temperatures stay below freezing, and a pipe can crack while frozen and only start leaking once it thaws.",
    decisionItems: [
      "Established neighborhood homes should suspect galvanized pipe corrosion first",
      "Newer development homes should suspect a PEX fitting or joint failure from clay-soil movement",
      "Mention any known history of foundation movement or repair on your property",
      "Document damage promptly for insurance purposes regardless of neighborhood"
    ],
    providerTitle: "What a Euless plumber checks first",
    providerItems: [
      "Original galvanized pipe corrosion in established neighborhoods like Bear Creek.",
      "PEX manifold and fitting integrity in newer developments like Dominion at Bear Creek.",
      "Clay-soil-related foundation shift contributing to the failure, including any prior foundation repair.",
      "Water shutoff and immediate damage mitigation, including whether the main valve closes fully."
    ],
    safetyTitle: "Burst pipe safety in Euless",
    safetyItems: [
      "Shut off the main water supply immediately, not just the valve nearest the burst.",
      "Turn off electricity to any affected areas near standing water.",
      "Document damage with photos before cleanup for insurance claims.",
      "Stay out from under a ceiling that is sagging or dripping, since it can come down."
    ],
    preventionTitle: "Freeze and soil prevention for Euless homes",
    preventionItems: [
      "Before a hard freeze, disconnect hoses, insulate outdoor faucets and exposed pipes, and know where the main shutoff is.",
      "Drip exposed faucets and keep cabinet doors open under sinks on outside walls during a freeze warning.",
      "Keep a note of any foundation movement or repair on the property, since clay-soil shift changes what the plumber checks first."
    ],
    extraFaqs: [
      {
        question: "Does a burst pipe in Bear Creek differ from one in Dominion at Bear Creek?",
        answer:
          "Often, yes. Bear Creek's 1960s-70s homes more often have original galvanized piping where corrosion is the suspect, while Dominion at Bear Creek's newer homes more often have PEX, where a fitting failure tied to Blackland Prairie clay-soil movement is likelier. The neighborhood and the home's era are the first things a provider asks."
      },
      {
        question: "Can foundation movement cause a burst pipe in Euless?",
        answer:
          "It can contribute. The HEB area's expansive Blackland Prairie clay soil shifts with wet and dry spells, and that movement stresses pipe joints and fittings, especially PEX fittings in newer developments. Mentioning any known foundation movement or repair helps the provider check for a soil-movement failure rather than an age failure."
      },
      {
        question: "How do I protect Euless pipes before the next hard freeze?",
        answer:
          "Disconnect hoses, insulate outdoor faucets and exposed pipes in the attic, the garage, and on outside walls, and know where the main shutoff is. During a freeze warning, drip exposed faucets and keep cabinet doors open under sinks on outside walls. A pipe can crack while frozen and only leak once it thaws, so check those runs after the freeze passes."
      }
    ],
    extraLinks: [
      { label: "Burst pipe repair cost in Euless", href: "/cost-guides/burst-pipe-emergency-cost-guide" },
      { label: "Frozen pipes in DFW: prevention before the next freeze", href: "/blog/frozen-pipes-dallas-fort-worth-prevention-before-the-next-freeze" },
      { label: "Euless service area", href: "/cities/euless" }
    ]
  },
  "hurst/burst-pipe-emergency": {
    decisionTitle: "Burst pipes in Hurst: polybutylene or galvanized?",
    decisionIntro:
      "A burst pipe in Hurst most often comes down to the construction boom the home came from, because the two eras used very different pipe. Hurst's 1980s-90s construction boom specifically introduced polybutylene supply lines, which can burst suddenly without warning, while the city's 1960s-70s original development homes more commonly see galvanized pipe corrosion as the cause, often preceded by discolored water in the weeks before the leak. The HEB area's expansive clay soil adds slab-stress risk to both eras, so a burst can also follow soil movement after wet and dry spells rather than pipe age alone. Hurst's housing also mixes single-family homes with apartments and commercial corridors along Precinct Line Road and Pipeline Road, so the same burst can mean a single-home shutoff or a shared-building problem depending on the property. Mentioning the home's approximate construction era when calling is the fastest way to point the provider at the right failure: polybutylene for the 1980s-90s boom, galvanized corrosion for the 1960s-70s original development.",
    decisionItems: [
      "Homes from the 1980s-90s boom era should suspect polybutylene supply line failure first",
      "Homes from the 1960s-70s original development should suspect galvanized pipe corrosion",
      "Discolored water in the weeks before a leak is a common corrosion warning sign",
      "Mention your home's approximate construction era when requesting service"
    ],
    providerTitle: "What a Hurst plumber checks first",
    providerItems: [
      "Polybutylene supply line condition for homes from the 1980s-90s construction boom.",
      "Galvanized pipe corrosion typical of the 1960s-70s original development.",
      "Clay-soil-related slab stress given the HEB area's expansive soil.",
      "Water shutoff and immediate damage mitigation, including whether the main valve closes fully."
    ],
    safetyTitle: "Burst pipe safety in Hurst",
    safetyItems: [
      "Shut off the main water supply immediately, not just the valve nearest the burst.",
      "Turn off electricity to any affected areas near standing water.",
      "Document damage with photos before cleanup for insurance claims.",
      "Stay out from under a ceiling that is sagging or dripping, since it can come down."
    ],
    preventionTitle: "Freeze and pipe-age prevention for Hurst homes",
    preventionItems: [
      "Before a hard freeze, disconnect hoses, insulate outdoor faucets and exposed pipes, and know where the main shutoff is.",
      "Drip exposed faucets and keep cabinet doors open under sinks on outside walls during a freeze warning.",
      "In a 1960s-70s home, treat discolored water as a warning sign and mention it when you call."
    ],
    extraFaqs: [
      {
        question: "How do I know if my Hurst home has polybutylene pipes?",
        answer:
          "The construction era is the usual clue: Hurst's 1980s-90s building boom introduced polybutylene supply lines, so a home from that era is the one to suspect. Polybutylene can burst suddenly without the discolored-water warning that galvanized corrosion usually gives. Mentioning the home's approximate era when you call helps the provider check for it."
      },
      {
        question: "Does discolored water mean my Hurst pipes are about to burst?",
        answer:
          "Not always, but in a Hurst home from the 1960s-70s original development with galvanized piping, discolored water in the weeks before a leak is a common sign of corrosion inside the pipe. Mentioning it when you call helps the provider treat the burst as a corrosion failure rather than a polybutylene or freeze failure."
      },
      {
        question: "How do I protect Hurst pipes before the next hard freeze?",
        answer:
          "Disconnect hoses, insulate outdoor faucets and exposed pipes in the attic, the garage, and on outside walls, and know where the main shutoff is. During a freeze warning, drip exposed faucets and keep cabinet doors open under sinks on outside walls. A pipe can crack while frozen and only leak once it thaws, so check those runs after the freeze passes."
      }
    ],
    extraLinks: [
      { label: "Burst pipe repair cost in Hurst", href: "/cost-guides/burst-pipe-emergency-cost-guide" },
      { label: "Frozen pipes in DFW: prevention before the next freeze", href: "/blog/frozen-pipes-dallas-fort-worth-prevention-before-the-next-freeze" },
      { label: "Hurst service area", href: "/cities/hurst" }
    ]
  },
  "wylie/burst-pipe-emergency": {
    decisionTitle: "Burst pipes in Wylie: older homes or Lake Lavon builds?",
    decisionIntro:
      "A burst pipe in Wylie usually comes down to which side of the city's growth the home sits on. Wylie's older 1980s-90s homes with original copper or galvanized lines are prone to corrosion-driven bursts, often preceded by discolored water in the weeks before the leak, while newer developments near Lake Lavon with PEX supply lines are more likely dealing with a fitting or installation issue than with corrosion. The area's expansive clay soil can stress pipes regardless of construction era or proximity to Lake Lavon, so a burst can also follow soil movement after wet and dry spells. Wylie water runs about 10-14 grains per gallon, which contributes to mineral scale buildup in water heaters and adds wear to older lines over time. A hard freeze is the third cause: pipes in attics, garages, and exterior walls can split when temperatures stay below freezing, and a pipe can crack while frozen and only start leaking once it thaws. Mentioning whether the home is older construction or a newer Lake Lavon-area development helps the provider arrive with the right plan.",
    decisionItems: [
      "Older 1980s-90s homes should suspect galvanized or copper pipe corrosion first",
      "Discolored water in the weeks before a leak is a common warning sign",
      "Clay-soil-related pipe stress is a relevant factor for any Wylie property",
      "Mention whether your home is older construction or a newer Lake Lavon-area development"
    ],
    providerTitle: "What a Wylie plumber checks first",
    providerItems: [
      "Original copper or galvanized pipe corrosion in older 1980s-90s homes.",
      "Prior discoloration or pressure complaints as corrosion indicators.",
      "Clay-soil-related pipe stress contributing to the failure, including any prior foundation movement.",
      "Water shutoff and immediate damage mitigation, including whether the main valve closes fully."
    ],
    safetyTitle: "Burst pipe safety in Wylie",
    safetyItems: [
      "Shut off the main water supply immediately, not just the valve nearest the burst.",
      "Turn off electricity to any affected areas near standing water.",
      "Document damage with photos before cleanup for insurance claims.",
      "Stay out from under a ceiling that is sagging or dripping, since it can come down."
    ],
    preventionTitle: "Freeze and corrosion prevention for Wylie homes",
    preventionItems: [
      "Before a hard freeze, disconnect hoses, insulate outdoor faucets and exposed pipes, and know where the main shutoff is.",
      "Drip exposed faucets and keep cabinet doors open under sinks on outside walls during a freeze warning.",
      "In an older home, treat discolored water as a warning sign and mention it when you call."
    ],
    extraFaqs: [
      {
        question: "Does a burst pipe near Lake Lavon differ from one in older Wylie?",
        answer:
          "Often, yes. Newer Lake Lavon-area developments typically have PEX supply lines, so a burst there more often comes from a fitting or installation issue. Older 1980s-90s Wylie homes with original copper or galvanized lines more often burst from corrosion, usually after discolored water warned of it first."
      },
      {
        question: "What does discolored water mean before a Wylie burst?",
        answer:
          "In an older Wylie home with original copper or galvanized plumbing, discolored water in the weeks before a leak is a common sign of corrosion inside the pipe. Mentioning it when you call helps the provider treat the burst as a corrosion failure rather than a freeze or fitting failure."
      },
      {
        question: "How do I protect Wylie pipes before the next hard freeze?",
        answer:
          "Disconnect hoses, insulate outdoor faucets and exposed pipes in the attic, the garage, and on outside walls, and know where the main shutoff is. During a freeze warning, drip exposed faucets and keep cabinet doors open under sinks on outside walls. A pipe can crack while frozen and only leak once it thaws, so check those runs after the freeze passes."
      }
    ],
    extraLinks: [
      { label: "Burst pipe repair cost in Wylie", href: "/cost-guides/burst-pipe-emergency-cost-guide" },
      { label: "Frozen pipes in DFW: prevention before the next freeze", href: "/blog/frozen-pipes-dallas-fort-worth-prevention-before-the-next-freeze" },
      { label: "Wylie service area", href: "/cities/wylie" }
    ]
  },
  "mansfield/burst-pipe-emergency": {
    decisionTitle: "Burst pipes in Mansfield: downtown corrosion or new-community fitting?",
    decisionIntro:
      "A burst pipe in Mansfield usually comes down to which half of the city the home sits in. Homes near Mansfield's historic downtown with original copper or galvanized systems are prone to corrosion-driven bursts, often preceded by discolored water in the weeks before the leak, while newer master-planned communities like Walnut Creek Valley, M3 Ranch, and South Pointe run PEX and PVC, where a fitting or installation issue is the likelier cause. The area's expansive clay soil can shift and stress pipes after heavy rain regardless of construction era, so a burst that follows a storm points the provider toward soil movement rather than age alone. Regional hard water wears fixtures and water heaters over time across the whole city. A hard freeze is the third cause: pipes in attics, garages, and exterior walls can split when temperatures stay below freezing, and a pipe can crack while frozen and only start leaking once it thaws. Mentioning whether the home is older downtown-area or newer community construction, and whether the burst followed heavy rain or a freeze, helps the provider arrive with the right plan.",
    decisionItems: [
      "Homes near the historic downtown with original systems should suspect corrosion first",
      "Discolored water in the weeks before a leak is a common warning sign",
      "Note if the burst occurred after heavy rain, which can affect clay-soil movement",
      "Mention whether your home is older downtown-area or newer community construction"
    ],
    providerTitle: "What a Mansfield plumber checks first",
    providerItems: [
      "Original copper or galvanized pipe corrosion near the historic downtown.",
      "Prior discoloration or pressure complaints as corrosion indicators.",
      "Clay-soil-related pipe stress, especially after heavy rain.",
      "Water shutoff and immediate damage mitigation, including whether the main valve closes fully."
    ],
    safetyTitle: "Burst pipe safety in Mansfield",
    safetyItems: [
      "Shut off the main water supply immediately, not just the valve nearest the burst.",
      "Turn off electricity to any affected areas near standing water.",
      "Document damage with photos before cleanup for insurance claims.",
      "Stay out from under a ceiling that is sagging or dripping, since it can come down."
    ],
    preventionTitle: "Freeze and soil prevention for Mansfield homes",
    preventionItems: [
      "Before a hard freeze, disconnect hoses, insulate outdoor faucets and exposed pipes, and know where the main shutoff is.",
      "Drip exposed faucets and keep cabinet doors open under sinks on outside walls during a freeze warning.",
      "After heavy rain, watch for new leaks in older downtown homes, since clay-soil movement can stress lines that were fine the week before."
    ],
    extraFaqs: [
      {
        question: "Does a burst pipe in historic downtown Mansfield differ from one in a new community?",
        answer:
          "Often, yes. Homes near the historic downtown with original copper or galvanized systems more often burst from corrosion, usually after discolored water warned of it first. Newer communities like Walnut Creek Valley, M3 Ranch, and South Pointe run PEX and PVC, where a fitting or installation issue is likelier."
      },
      {
        question: "Can heavy rain cause a burst pipe in Mansfield?",
        answer:
          "Rain itself does not burst a pipe, but Mansfield's expansive clay soil shifts after heavy rain, and that movement can stress lines that were fine the week before. A burst that follows a storm is worth mentioning when you call, since it points the provider toward soil movement rather than age alone."
      },
      {
        question: "How do I protect Mansfield pipes before the next hard freeze?",
        answer:
          "Disconnect hoses, insulate outdoor faucets and exposed pipes in the attic, the garage, and on outside walls, and know where the main shutoff is. During a freeze warning, drip exposed faucets and keep cabinet doors open under sinks on outside walls. A pipe can crack while frozen and only leak once it thaws, so check those runs after the freeze passes."
      }
    ],
    extraLinks: [
      { label: "Burst pipe repair cost in Mansfield", href: "/cost-guides/burst-pipe-emergency-cost-guide" },
      { label: "Frozen pipes in DFW: prevention before the next freeze", href: "/blog/frozen-pipes-dallas-fort-worth-prevention-before-the-next-freeze" },
      { label: "Mansfield service area", href: "/cities/mansfield" }
    ]
  }
};
