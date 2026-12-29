// Answers to the exact searches each city page already gets impressions for in Search Console
// (3 months to 2026-10-28) but did not answer directly. Pages ranked 9-20 for these phrases with
// almost no clicks. Rendered on /cities/[citySlug] as "Questions <city> homeowners search".
// Keep every answer specific to the city and to facts the site can stand behind.

export type CitySearchAnswer = {
  question: string;
  answer: string;
  link?: { label: string; href: string };
  // External price-source citation (Batch C, PH-C-F9). Rendered under the
  // answer on the city overview page. Only set where the source page was
  // verified by direct fetch; see status.md for the trenchless mismatch.
  source?: { label: string; href: string };
};

export type CitySearchAnswerSet = {
  title: string;
  intro: string;
  items: CitySearchAnswer[];
};

export const citySearchAnswers: Record<string, CitySearchAnswerSet> = {
  richardson: {
    title: "Questions Richardson homeowners search before they call",
    intro:
      "These are the plumbing questions people in Richardson type into Google most often, answered the way a plumber would answer them on the phone.",
    items: [
      {
        question: "My toilet won't stop overflowing in Richardson. Is that an emergency plumbing call?",
        answer:
          "First turn the oval valve on the wall behind the toilet clockwise until it stops. If the bowl stops rising, it's a single clog and it can usually wait for daytime. It becomes an emergency when water keeps coming after the valve is shut, when the tub or shower fills at the same time, or when the water is sewage rather than clean tank water. Those point to the main drain line, not the toilet.",
        link: { label: "Toilet overflow help in Richardson", href: "/cities/richardson/toilet-overflow-emergency" }
      },
      {
        question: "Can I get a 24 hour plumber in Richardson, TX at night or on a weekend?",
        answer:
          "Yes. Calls from Richardson are routed to available providers at any hour, including nights, weekends and holidays. What changes after hours is the price and the wait, so ask for the after-hours dispatch fee and a realistic arrival window before you agree to a visit. Have your address, the fixture involved and whether you've shut the water off ready when you call.",
        link: { label: "24 hour plumber in Richardson", href: "/cities/richardson/24-hour-emergency-plumber" }
      },
      {
        question: "Clogged drain in Richardson: when is it more than a plunger job?",
        answer:
          "One slow sink is usually a local clog a plunger or hand snake can clear. Call for drain cleaning when two or more fixtures back up together, when you hear gurgling from another drain as one empties, or when the washing machine pushes water up into a tub. That pattern means the blockage is further down the shared line where household tools don't reach.",
        link: { label: "Emergency drain cleaning in Richardson", href: "/cities/richardson/emergency-drain-cleaning" }
      },
      {
        question: "Shower drain clog in Richardson: hair clog or something deeper?",
        answer:
          "Most shower clogs are hair and soap scum sitting just under the strainer, and pulling the cover with a plastic drain tool clears them in minutes. If the shower fills when a nearby toilet flushes, or the water smells like sewage, the problem is past the trap in the line those fixtures share, and plunging harder won't fix it.",
        link: { label: "Sink and shower backup help in Richardson", href: "/cities/richardson/sink-and-shower-drain-backup" }
      },
      {
        question: "Orange water and weak pressure in my Richardson home: what is it?",
        answer:
          "That combination usually means original galvanized steel supply lines rusting from the inside. Richardson was largely built between the 1960s and 1980s, and with a median home age around 45 years, those lines are well past typical service life -- the rust narrows the pipe, drops pressure and discolours the water, and leaks tend to follow. It is rarely a tonight emergency unless water is actively leaking, but it is worth a planned conversation about repiping before a burst makes the decision for you.",
        link: { label: "Whole-house repiping in DFW", href: "/services/whole-house-repiping" }
      }
    ]
  },

  plano: {
    title: "Questions Plano homeowners search before they call",
    intro:
      "Plano searches lean toward broken pipes and sewer lines, which fits a city whose median home was built in 1993, right inside the 1978-1995 polybutylene pipe era (U.S. Census ACS 2019-2023).",
    items: [
      {
        question: "A pipe broke in my Plano home. What do I do first?",
        answer:
          "Shut off the main water valve before anything else. In many Plano homes it's in the garage, a utility closet, or the meter box near the curb. Then open the lowest faucet in the house to drain the lines, switch off the water heater if it's on the same side as the leak, and photograph the damage before you move anything. Homes built between 1978 and 1995 may have gray polybutylene supply pipe, which tends to fail at fittings, so mention the age of the house when you call.",
        link: { label: "Burst pipe help in Plano", href: "/cities/plano/burst-pipe-emergency" }
      },
      {
        question: "How do I know if it's a broken sewer line in Plano?",
        answer:
          "Signs of a broken or collapsed sewer line are several drains backing up at once, sewage at the lowest drain or the outdoor cleanout, a sewer smell in the yard, or a patch of lawn that stays soggy when it hasn't rained. North Texas clay soil shrinks and swells with the weather and can shift older sewer pipe, and tree roots find any crack. A camera inspection confirms where the break is before anyone digs.",
        link: { label: "Main sewer line help in Plano", href: "/cities/plano/main-sewer-line-clog" }
      },
      {
        question: "Is there an on-call plumber in Plano for a water emergency at night?",
        answer:
          "Yes, calls are routed around the clock. One check first: if water is pouring from the street, the curb or the meter box, that's usually a city water main or service line, and the City of Plano's utility department handles it, not a private plumber. Anything on your side of the meter, from a burst pipe to a failed water heater, is a plumber's job.",
        link: { label: "24 hour plumbing in Plano", href: "/cities/plano/24-hour-emergency-plumber" }
      },
      {
        question: "How much more does 24 hour plumbing in Plano cost?",
        answer:
          "After-hours work costs more almost everywhere in DFW. Our emergency cost guide found after-hours rates commonly running 1.5 to 3 times the daytime rate, plus a call-out fee. Ask for the dispatch fee and the hourly or flat rate before the plumber drives out, and ask whether a temporary fix tonight and the full repair tomorrow would cost less.",
        link: { label: "DFW emergency plumber cost guide", href: "/guides/dfw-emergency-plumbing-costs" }
      },
      {
        question: "How old is my Plano water heater, and does it matter?",
        answer:
          "It matters a lot, and the label on the tank tells you: the serial number encodes the manufacture date, and our water heater age lookup decodes it for the common brands. Age is the first thing a provider weighs when a Plano heater leaks or stops heating, because a young tank with a failed element is a repair, while an older tank leaking from the bottom is a replacement. Check the age before you call and you will have a much shorter, clearer conversation about price.",
        link: { label: "Water heater age lookup tool", href: "/tools/water-heater-age-lookup" }
      }
    ]
  },

  "fort-worth": {
    title: "Questions Fort Worth homeowners search before they call",
    intro:
      "Fort Worth searches are mostly about drains and 24-hour help. The city's median home was built in 1994 (U.S. Census ACS 2019-2023), so a large share of houses have pipes that are 30 years old or more.",
    items: [
      {
        question: "Emergency drain cleaning in Fort Worth: when can't it wait until morning?",
        answer:
          "Call tonight if sewage is coming up into a tub, shower or floor drain, if the only toilet in the house is backed up, or if the washing machine is flooding the floor every time it drains. If you can simply stop using that one sink until morning without water reaching the floor, a daytime visit will cost less and do the same job.",
        link: { label: "Emergency drain cleaning in Fort Worth", href: "/cities/fort-worth/emergency-drain-cleaning" }
      },
      {
        question: "Is 24 hour drain cleaning in Fort Worth worth the after-hours price?",
        answer:
          "It's worth it when waiting means damage: wastewater on the floor, a backup that keeps rising, or a household that can't use any toilet. It usually isn't worth it for a single slow drain. A quick test is to stop all water use for ten minutes. If the level drops and stays down, the problem can likely wait for regular hours.",
        link: { label: "Sewer backup help in Fort Worth", href: "/cities/fort-worth/sewer-backup-help" }
      },
      {
        question: "What should I tell a 24 hour plumber in Fort Worth when I call?",
        answer:
          "Give the address and nearest cross street, which fixtures are affected, when it started, whether water is still running, and whether you've found and closed the main shutoff. Mention if the house is on a slab, which most Fort Worth homes are, and whether you've seen warm spots on the floor or heard water running with everything off, since those point to a slab leak rather than a drain.",
        link: { label: "24 hour plumber in Fort Worth", href: "/cities/fort-worth/24-hour-emergency-plumber" }
      },
      {
        question: "Why do older Fort Worth homes get more burst pipes and slab leaks?",
        answer:
          "Two reasons. Homes built around the city's 1994 median fall inside the polybutylene era, and that gray plastic supply pipe is known to fail at its fittings. And Fort Worth sits on expansive clay that swells when wet and shrinks in drought, which stresses pipes running under the slab. A repipe isn't always needed, but knowing what's in your walls helps you decide.",
        link: { label: "Burst pipe help in Fort Worth", href: "/cities/fort-worth/burst-pipe-emergency" }
      },
      {
        question: "Warm spot on my Fort Worth floor: is it a slab leak?",
        answer:
          "It is one of the classic signs, especially with the sound of water running when everything is off or a meter that keeps moving. Fort Worth's expansive clay stresses pipes under the slab as it swells and shrinks, so do not wait for a wet patch to appear on top of the flooring. Shut off the water if the meter is spinning, note which room feels warm, and get the leak located before anyone opens the floor -- finding the exact spot first is what keeps a slab repair from turning into a demolition project.",
        link: { label: "Slab leak repair in DFW", href: "/services/slab-leak-repair" }
      }
    ]
  },

  denton: {
    title: "Questions Denton homeowners and renters search before they call",
    intro:
      "Denton has two universities (UNT and Texas Woman's University) and a lot of rental housing, so the questions here cover renters as well as owners.",
    items: [
      {
        question: "Drain cleaning in Denton, TX: which clogs need a plumber tonight?",
        answer:
          "A clog needs urgent help when wastewater is reaching the floor, when every toilet in the home is affected, or when water rises in one fixture while another drains. A single slow bathroom sink can wait. Stop using water in the affected area, and don't pour chemical drain cleaner into standing water, since it can splash and makes the plumber's job more dangerous.",
        link: { label: "Emergency drain cleaning in Denton", href: "/cities/denton/emergency-drain-cleaning" }
      },
      {
        question: "I rent in Denton and my drain is clogged. Who do I call?",
        answer:
          "Call your landlord or property manager first. Repairs in a rental are usually theirs to arrange, and many leases say so. If you can't reach anyone and water or sewage is spreading, shut off the water at the fixture or the main, take photos, and then call for emergency help, keeping a record of when you tried to reach the landlord.",
        link: { label: "Sink and shower backup help in Denton", href: "/cities/denton/sink-and-shower-drain-backup" }
      },
      {
        question: "Is there a 24 hour plumber in Denton, TX?",
        answer:
          "Yes. Requests from Denton and the surrounding Denton County area are routed at any hour. Coverage is thinner in the rural edges of the county than in town, so give your exact address up front and ask for an honest arrival time before you commit.",
        link: { label: "24 hour plumber in Denton", href: "/cities/denton/24-hour-emergency-plumber" }
      },
      {
        question: "What should I do while I wait for an after-hours plumber in Denton?",
        answer:
          "Close the shutoff for the fixture or the whole house, move anything valuable off the floor, put towels down to keep water away from carpet and walls, and switch off any outlets or appliances near the water at the breaker if you can do it safely. Take photos as you go; they help with both the plumber and any insurance claim.",
        link: { label: "Same-day plumber connection in Denton", href: "/cities/denton/same-day-plumber-connection" }
      }
    ]
  },

  mckinney: {
    title: "Questions McKinney homeowners search before they call",
    intro:
      "McKinney is one of DFW's newest big cities, with a median home built in 2007 (U.S. Census ACS 2019-2023), alongside a historic downtown with much older houses. That mix shapes the answers below.",
    items: [
      {
        question: "Which plumbers in McKinney, TX answer emergency calls after midnight?",
        answer:
          "Calls through this page go to providers covering McKinney who take after-hours work, so you aren't left dialing companies that don't pick up at 2 a.m. Before you agree to a visit, ask for the after-hours fee, how long until someone arrives, and whether they can stop the problem tonight even if the full repair waits until morning.",
        link: { label: "24 hour plumber in McKinney", href: "/cities/mckinney/24-hour-emergency-plumber" }
      },
      {
        question: "Can I get same-day plumbing service in McKinney?",
        answer:
          "For urgent problems, usually yes: a leak you can't stop, a sewer backup, no hot water with a leaking tank, or no working toilet. Calling early in the day gives you the best chance of a same-day slot. For smaller jobs, like a dripping faucet or a slow sink, a next-day appointment is often cheaper than paying for urgency.",
        link: { label: "Same-day plumber connection in McKinney", href: "/cities/mckinney/same-day-plumber-connection" }
      },
      {
        question: "Does a McKinney sewer clog need hydro jetting?",
        answer:
          "Not always. A snake clears most single blockages. Hydro jetting, which scours the pipe walls with high-pressure water, makes sense for grease buildup, recurring clogs or root intrusion. Most McKinney homes are new enough to have PVC sewer lines that handle jetting well. In an older downtown home, ask for a camera inspection first, because jetting a cracked older pipe can make the damage worse.",
        link: { label: "Hydro jetting vs drain snaking in DFW", href: "/blog/hydro-jetting-vs-drain-snaking-dfw" }
      },
      {
        question: "What affects the price of a 24 hour plumber in McKinney?",
        answer:
          "The time of the call, the trip fee, how hard the problem is to reach, and parts. A clog cleared from an accessible cleanout costs far less than one that needs a toilet pulled or a camera run. Ask whether the fee you're quoted includes the diagnosis, and get the repair price in writing before work starts.",
        link: { label: "Main sewer line help in McKinney", href: "/cities/mckinney/main-sewer-line-clog" }
      },
      {
        question: "Do I need a water softener in McKinney?",
        answer:
          "McKinney water tests in the 10-17 grains-per-gallon Very Hard range, so many households here do benefit -- scale is what makes tank heaters rumble, fixtures spot and tankless units need frequent descaling. Whether a softener pays for itself depends on your heater type, household size and how long you plan to stay. Check your hardness first, then use the softener cost calculator on this site to compare sizes and running costs before a salesperson sizes one for you.",
        link: { label: "Water softener cost calculator", href: "/tools/water-softener-cost-calculator" }
      }
    ]
  },

  carrollton: {
    title: "Questions Carrollton homeowners search before they call",
    intro:
      "Carrollton straddles Dallas, Denton and Collin counties. The questions people there search most are about when a problem is really an emergency and how drains get cleared.",
    items: [
      {
        question: "When should you call an emergency plumber in Carrollton?",
        answer:
          "Call right away for water you can't shut off, a burst or leaking supply pipe, sewage coming up through a drain, a leaking water heater, or a home with no working toilet. Gas smells are different: leave the house and call your gas company or 911 from outside. A slow drain or a running toilet is not an emergency and costs less to fix in regular hours.",
        link: { label: "Same-day plumber connection in Carrollton", href: "/cities/carrollton/same-day-plumber-connection" }
      },
      {
        question: "Drain cleaning in Carrollton, TX: snake, hydro jet or camera?",
        answer:
          "A cable snake is the standard first step and clears most clogs. A camera inspection is worth it when the same drain keeps clogging, when more than one fixture backs up, or before anyone recommends digging. Hydro jetting is for grease and roots that a snake only punches through. A good provider will tell you which one they plan to use, and why, before they start.",
        link: { label: "Emergency drain cleaning in Carrollton", href: "/cities/carrollton/emergency-drain-cleaning" }
      },
      {
        question: "Clogged drain in Carrollton: one fixture or the main line?",
        answer:
          "Run water in a different part of the house. If only one sink or tub is slow, the clog is in that fixture's branch. If the lowest drains, usually a tub or a floor drain, fill up when you use something else, or the outdoor cleanout is overflowing, the main line is blocked and every drain in the house will be affected until it's cleared.",
        link: { label: "Main sewer line help in Carrollton", href: "/cities/carrollton/main-sewer-line-clog" }
      },
      {
        question: "Can a 24 hour plumber issue in Carrollton wait until business hours?",
        answer:
          "It can wait if you can stop the water, nothing is spreading and you still have a working toilet. It can't wait if water or sewage keeps coming, the leak is near electrical outlets or the panel, or a burst pipe is soaking a ceiling. When in doubt, shut the main off. That buys you time to decide.",
        link: { label: "24 hour plumber in Carrollton", href: "/cities/carrollton/24-hour-emergency-plumber" }
      },
      // Task245 (2026-11-14): Semrush "slab leak repair carrollton" 590/mo, KD 4.
      {
        question: "Slab leak repair in Carrollton: what are the signs, and what does it cost?",
        answer:
          "Watch for a warm patch on a tile or concrete floor, the sound of running water when every tap is off, a water meter that keeps turning, or a bill that jumps for no reason. A lot of Carrollton was built in the 1970s and early 80s on slab foundations, so many supply lines under those floors are now 40+ years old. Expect to pay about $150-$400 for leak detection first; the repair itself usually runs $630-$4,400 (HomeAdvisor 2026 data) depending on whether the pipe is rerouted or relined.",
        link: { label: "Slab leak repair cost calculator", href: "/tools/slab-leak-repair-cost-calculator" },
        source: { label: "Angi: slab leak repair cost (updated Sep 22, 2026)", href: "https://www.angi.com/articles/how-much-does-foundation-slab-leak-repair-cost.htm" }
      }
    ]
  },

  // Task245 (2026-11-14): Dallas had no "Common searches" block. Questions below map to
  // low-difficulty Semrush keywords: emergency plumber/plumbing dallas tx (KD 14-18),
  // water heater repair in dallas tx + tankless water heater repair dallas tx (KD 10-14),
  // slab leak detection dallas (KD 11), sewer line repair dallas tx + no dig sewer line
  // repair dallas (KD 7-8), drain cleaning dallas tx (KD 7-19). Every price below is the
  // same sourced figure already used on the site's calculators and cost guide.
  dallas: {
    title: "What Dallas homeowners search before they call a plumber",
    intro:
      "Dallas sits on Blackland Prairie clay that swells when it's wet and shrinks when it's dry, and most homes here are built slab-on-grade. Older neighborhoods like Lakewood, the M Streets and Oak Cliff still have original cast iron or galvanized lines. Those two facts explain most of the questions below.",
    items: [
      {
        question: "Is there an emergency plumber in Dallas, TX who answers at night?",
        answer:
          "Yes. Calls from this page go to providers covering Dallas who take after-hours and weekend work, so you aren't dialing down a list of offices that went home at 5. Before you agree to a visit, ask three things: the after-hours fee, how soon someone can get there, and whether they can stop the water tonight even if the full repair waits until morning.",
        link: { label: "24 hour emergency plumber in Dallas", href: "/cities/dallas/24-hour-emergency-plumber" }
      },
      {
        question: "Water heater repair in Dallas, TX: fix it or replace it?",
        answer:
          "Fix it if the tank itself is dry. A thermostat runs about $150-$200 installed, a heating element $200-$300, and a gas control valve around $350 (Angi 2026 data). Replace it if water is coming from the tank body, because a corroded tank can't be patched. Tankless water heater repair in Dallas is usually a descaling, igniter or sensor fix; Dallas water tests hard to very hard (7-11 grains per gallon), so scale is the most common cause of a tankless unit that cuts out mid-shower.",
        link: { label: "Emergency water heater repair in Dallas", href: "/cities/dallas/water-heater-emergency" },
        source: { label: "Angi: water heater repair cost (updated Aug 24, 2026)", href: "https://www.angi.com/articles/how-much-does-it-cost-repair-water-heater.htm" }
      },
      {
        question: "How does slab leak detection work in Dallas, and what does it cost?",
        answer:
          "A technician listens through the slab with acoustic gear, uses thermal imaging to find the warm line, or pushes tracer gas through the pipe, so nobody breaks concrete on a guess. Detection typically costs $150-$400. Dallas clay soil shifts the slab every wet-dry cycle, which is why slab leaks are so common here. Once the leak is found, most repairs fall between $630 and $4,400 (HomeAdvisor 2026 data).",
        link: { label: "Slab leak repair cost calculator", href: "/tools/slab-leak-repair-cost-calculator" },
        source: { label: "Angi: slab leak repair cost (updated Sep 22, 2026)", href: "https://www.angi.com/articles/how-much-does-foundation-slab-leak-repair-cost.htm" }
      },
      {
        question: "Sewer line repair in Dallas, TX: is no-dig (trenchless) repair an option?",
        answer:
          "Often, yes. Trenchless lining (CIPP) runs about $135-$150 per foot and pipe bursting about $150-$190 per foot, against $50-$250 per foot for digging a trench across the yard (Angi 2026 data). Lining won't work if the pipe has fully collapsed or sags, so a camera inspection ($175-$350) comes first. Note: Angi's current page lists wider ranges for lining, pipe bursting and camera inspection than the figures above -- confirm the current range with the provider before relying on it. Old cast iron in Lakewood or Oak Cliff homes is a common candidate for lining.",
        link: { label: "Sewer line repair help in Dallas", href: "/cities/dallas/main-sewer-line-clog" },
        source: { label: "Angi: sewer line repair cost (updated Jul 9, 2026) -- note wider ranges on the source page", href: "https://www.angi.com/articles/sewer-line-repair-replacement-cost.htm" }
      },
      {
        question: "How much does drain cleaning cost in Dallas, TX?",
        answer:
          "A simple single-fixture clog cleared with a snake usually costs $100-$300. Clearing the main sewer line runs about $200-$500, and hydro jetting $350-$1,500 or more. Nights, weekends and holidays can push any of those 1.5 to 3 times higher. If every drain in the house is slow, ask for a main-line price up front so the quote doesn't jump once they start. Note: Angi's current page puts typical professional drain cleaning at $147-$352 (average about $246) and a simple main-line cleaning at $200-$300, and its hydro jetting page puts a standard visit at $350-$600 -- confirm the current range with the provider before relying on it.",
        link: { label: "Emergency drain cleaning in Dallas", href: "/cities/dallas/emergency-drain-cleaning" },
        source: { label: "Angi: drain cleaning cost (updated Oct 30, 2026) -- note wider ranges on the source page", href: "https://www.angi.com/articles/how-much-does-drain-cleaning-cost.htm" }
      }
    ]
  },

  // Keyword overhaul 03 (2026-11-15), PH-004 scope: the questions below are the real queries each hub got in
  // Search Console (3 months to 2026-11-11). Local facts are the ones already established on the site
  // (Census median build year from /guides/dfw-housing-age-by-city, and each city's existing enhancement entries).
  arlington: {
    title: "Questions Arlington homeowners search before they call",
    intro:
      "Arlington's median home was built in 1986 (U.S. Census ACS 2019-2023), and much of the city went up during the 1970s-90s slab-construction boom. Aging copper lines and older sewer laterals are behind most of these searches.",
    items: [
      {
        question: "Which emergency plumbers in Arlington, TX can come out today for a sewer backup?",
        answer:
          "Providers covering Arlington treat a sewer backup as a same-day call, because it can't wait: sewage rising in a tub or floor drain, or every toilet gurgling at once. Stop all water use until someone arrives. If the cleanout cap in the yard is overflowing, the blockage is in the main line, and that's the first thing to tell the dispatcher.",
        link: { label: "Sewer backup help in Arlington", href: "/cities/arlington/sewer-backup-help" }
      },
      {
        question: "Are there 24 hour plumbers in Arlington for nights and weekends?",
        answer:
          "Yes. Calls from Arlington are routed to available providers around the clock, Sunday nights and holidays included. The dispatch fee is higher after hours, so ask for it before anyone drives out. If the leak is stopped at the shutoff and nothing is spreading, a morning appointment usually costs less for the same repair.",
        link: { label: "24 hour plumber in Arlington", href: "/cities/arlington/24-hour-emergency-plumber" }
      },
      {
        question: "Why do older Arlington homes get pinhole leaks?",
        answer:
          "Original copper supply lines from the 1970s-90s building boom are now 40 to 50 years old, the age when pinhole leaks start: a hiss inside a wall, a damp patch on drywall, or a water bill that creeps up. Homes built between 1978 and 1995 may also have gray polybutylene pipe, which tends to fail at its fittings.",
        link: { label: "Burst pipe repair in Arlington", href: "/cities/arlington/burst-pipe-emergency" }
      },
      {
        question: "Clogged drains in Arlington, TX: one sink or the main drain?",
        answer:
          "If only one sink is slow, the clog is in that fixture's branch and a plunger or hand snake may clear it. If the tub fills when the washer drains, toilets gurgle when a sink runs, or the lowest drain in the house backs up, the main drain is blocked and household tools won't reach it.",
        link: { label: "Emergency drain cleaning in Arlington", href: "/cities/arlington/emergency-drain-cleaning" }
      },
      {
        question: "Emergency toilet replacement in Arlington: does the toilet really need replacing?",
        answer:
          "Most overflowing toilets need a clog cleared, not a new toilet. Replacement makes sense when the bowl or tank is cracked and leaking onto the floor, or the base keeps leaking after a new wax ring. Until it's fixed, turn the valve behind the toilet clockwise and use another bathroom if you have one.",
        link: { label: "Toilet overflow help in Arlington", href: "/cities/arlington/toilet-overflow-emergency" }
      },
      {
        question: "Patch the leak or repipe my 1980s Arlington home?",
        answer:
          "One pinhole in otherwise sound copper is a patch. The repipe conversation starts when leaks repeat in different rooms, when the home still has gray polybutylene from the 1978-1995 era, or when original lines have thinned enough that every repair exposes the next weak spot. With Arlington's median home built in 1986, a lot of houses are reaching that decision now. Ask the provider to price a section repair and a full repipe separately, and use the repipe calculator on this site to sanity-check the range before you commit.",
        link: { label: "Whole-house repipe cost calculator", href: "/tools/repipe-cost-calculator" }
      }
    ]
  },

  garland: {
    title: "Questions Garland homeowners search before they call",
    intro:
      "Garland's housing is mostly 1960s-80s construction in northeast Dallas County, with newer homes near Lake Ray Hubbard. Older copper and galvanized supply lines, and clay or cast iron sewer laterals under mature trees, drive what people here search for.",
    items: [
      {
        question: "Broken sewer line in Garland: what are the signs?",
        answer:
          "Watch for toilets that gurgle when the washer drains, a tub that fills with dirty water, wet ground or a sunken spot over the sewer line, and drains that clog again a few weeks after being cleared. In older central Garland, tree roots working into clay and cast iron joints are a common cause. A camera inspection tells you whether the pipe is cracked or only blocked before anyone digs.",
        link: { label: "Sewer line repair help in Garland", href: "/cities/garland/main-sewer-line-clog" }
      },
      {
        question: "Garland sewer cleanout: where is it, and what does it tell me?",
        answer:
          "Look outside near the foundation, usually on the side facing the street or near a bathroom wall, for a 3 or 4 inch capped pipe a few inches above the ground. If sewage is coming out of it, the main line is blocked: stop running water inside and don't take the cap off. It's also the easiest way in for the plumber clearing the line.",
        link: { label: "Sewer backup help in Garland", href: "/cities/garland/sewer-backup-help" }
      },
      {
        question: "Pipe break in Garland, TX: what do I do first?",
        answer:
          "Shut off the main water valve, then open a low faucet to drain the pressure and switch off power to any outlets the water is reaching. Many Garland homes still have their original 1960s-80s copper or galvanized supply lines, so tell the plumber the age of the house. It decides whether a patch will hold or the run needs replacing.",
        link: { label: "Burst pipe repair in Garland", href: "/cities/garland/burst-pipe-emergency" }
      },
      {
        question: "Drain cleaning in Garland, TX: can I get same-day service?",
        answer:
          "For a backup that's spreading or a home with no working toilet, usually yes. Call early and say how many drains are affected, since one slow sink and a main-line backup need different equipment. If the same drain clogs every few months, ask for a camera inspection instead of another snaking.",
        link: { label: "Emergency drain cleaning in Garland", href: "/cities/garland/emergency-drain-cleaning" }
      }
    ]
  },

  frisco: {
    title: "Questions Frisco homeowners search before they call",
    intro:
      "Frisco's median home was built in 2009 (U.S. Census ACS 2019-2023). Most houses here have PEX plumbing and newer water heaters, so the emergencies people search for look different from older DFW cities.",
    items: [
      {
        question: "Emergency plumber in Frisco, TX: what goes wrong in newer homes?",
        answer:
          "In homes built since the 2000s the usual calls are a failed PEX fitting or manifold connection, a burst supply line under a sink or behind the washer, and tankless water heaters that stop heating. The copper pinhole leaks common in older cities are rare here. New homes also settle in their first few years, which can stress fittings and drain joints.",
        link: { label: "24 hour plumber in Frisco", href: "/cities/frisco/24-hour-emergency-plumber" }
      },
      {
        question: "Emergency drain cleaning in Frisco: what should I expect?",
        answer:
          "Most visits start with a cable snake through the nearest cleanout. In a newer Frisco home, a main-line backup in the first few years can come from a settling or sagging joint rather than tree roots, so a camera inspection is worth asking for. Have the age of the house and the list of affected drains ready when you call.",
        link: { label: "What to expect from emergency drain cleaning in Frisco", href: "/blog/emergency-drain-cleaning-in-frisco-what-to-expect" }
      },
      {
        question: "Pipe break repair in Frisco, TX: is a PEX leak easy to fix?",
        answer:
          "Usually easier than copper. A plumber can cut out the damaged section and fit a new coupling, often without opening much drywall when the leak is near an access point. The bigger cost is usually the water damage, so shut the main off fast and photograph everything before cleanup for your insurer.",
        link: { label: "Burst pipe repair in Frisco", href: "/cities/frisco/burst-pipe-emergency" }
      },
      {
        question: "My tankless water heater stopped working in Frisco. Is that an emergency?",
        answer:
          "No hot water on its own usually isn't, unless it's freezing out or someone at home needs it for medical reasons. Check the breaker and the gas, then look for an error code on the unit. Water leaking from the unit is more urgent: close its water valves and call. Hard DFW water also means tankless units need regular descaling.",
        link: { label: "Water heater repair in Frisco", href: "/cities/frisco/water-heater-emergency" }
      }
    ]
  },

  irving: {
    title: "Questions Irving residents search before they call",
    intro:
      "Irving mixes older homes near the original Las Colinas development, many with aging copper lines, with newer apartments and townhomes near DFW Airport that share lines between units. Who to call first depends on which one you live in.",
    items: [
      {
        question: "Which plumbers in Irving, TX respond to no-water emergencies the same day?",
        answer:
          "Calls from Irving go to providers who take same-day work. First check whether the outage is only yours: if the neighbors have no water either, it's likely a city main break, which the City of Irving handles. If only your home is dry, make sure the main valve and the valve at the meter are fully open before you call.",
        link: { label: "Same-day plumber in Irving", href: "/cities/irving/same-day-plumber-connection" }
      },
      {
        question: "My water heater burst and is leaking all over the garage in Irving. What now?",
        answer:
          "Close the cold water valve on top of the heater, then turn off the gas valve or the breaker. Open a hot water faucet in the house to relieve pressure, and keep the water away from anything electrical. A tank leaking from its body can't be repaired, so ask for a replacement price and whether they haul the old tank away.",
        link: { label: "Emergency water heater repair in Irving", href: "/cities/irving/water-heater-emergency" }
      },
      {
        question: "Sewage is coming up through my drains in Irving. Who handles it as an emergency?",
        answer:
          "Treat it as an emergency: stop all water use and keep people away from it. In a house the blockage is usually in your main line, and a plumber clears it. In an apartment or townhome, tell the manager or HOA right away, because a shared line can back up into more than one unit and they may have a plumber under contract.",
        link: { label: "Sewer backup help in Irving", href: "/cities/irving/sewer-backup-help" }
      },
      {
        question: "How do I pick the best emergency plumber in Irving at night?",
        answer:
          "Ask three things before anyone drives out: the after-hours dispatch fee, whether the plumber is licensed by the Texas State Board of Plumbing Examiners, and how soon they can arrive. You can check a Texas plumbing license yourself in about a minute. A company that won't state its dispatch fee on the phone is a red flag.",
        link: { label: "How to verify a Texas plumber's license", href: "/guides/how-to-verify-a-texas-plumber-license" }
      }
    ]
  },

  lewisville: {
    title: "Questions Lewisville homeowners search before they call",
    intro:
      "Lewisville homes range from the 1970s to today. Many built from the late 1970s to the mid-1990s have polybutylene supply pipe, while newer areas like Castle Hills have PEX, and that difference matters when a pipe breaks.",
    items: [
      {
        question: "Burst pipe repair in Lewisville, TX: how do I know if I have polybutylene?",
        answer:
          "Look where the pipe comes out of the wall at the water heater or under a sink. Polybutylene is flexible gray plastic, often stamped PB2110. It was common in homes built from the late 1970s to the mid-1990s, including older neighborhoods like Valley Ridge and Vista Ridge, and it tends to fail at fittings. Tell the plumber, because a patch may not last.",
        link: { label: "Burst pipe repair in Lewisville", href: "/cities/lewisville/burst-pipe-emergency" }
      },
      {
        question: "Is there a 24 hour plumber in Lewisville, TX?",
        answer:
          "Yes. Calls from Lewisville, Castle Hills and nearby Denton County are routed at any hour. Give your full address and nearest cross street up front, and ask for an arrival window and the after-hours fee before you commit. If you've already stopped the water, say so; it can change whether the visit needs to happen tonight.",
        link: { label: "24 hour plumber in Lewisville", href: "/cities/lewisville/24-hour-emergency-plumber" }
      },
      {
        question: "Why do drains keep clogging in older Lewisville neighborhoods?",
        answer:
          "Root intrusion, in most neighborhoods with mature trees: roots find the joints in older sewer lines and catch everything that goes down the drain. Snaking clears it for a while, then it comes back. A camera inspection shows whether the line needs lining or a section replaced, and the calculator below gives a rough price first.",
        link: { label: "Sewer line repair cost calculator", href: "/tools/sewer-line-repair-cost-calculator" }
      },
      {
        question: "Emergency plumbing in Lewisville: does a slab leak count?",
        answer:
          "It can. Denton County's expansive clay soil moves slab foundations, and a leak under the slab shows up as a warm spot on the floor, new cracks, or running water you can hear with every tap off. If the water meter keeps moving with everything off, call that day: a slab leak runs around the clock until it's found.",
        link: { label: "Slab leak repair cost calculator", href: "/tools/slab-leak-repair-cost-calculator" }
      }
    ]
  },

  "the-colony": {
    title: "Questions The Colony homeowners search before they call",
    intro:
      "The Colony sits on the southern shore of Lewisville Lake, with older lakeside neighborhoods and newer subdivisions on its edges. Plumbing in those two parts of town ages differently.",
    items: [
      {
        question: "Is there an emergency plumber in The Colony, TX after hours?",
        answer:
          "Yes, requests from The Colony are routed at night and on weekends. When you call, say whether you're on one of the older lakeside streets or in a newer subdivision. Older homes are more likely to have aging supply lines and cast iron drains, newer ones PEX and plastic, and the plumber will bring different parts.",
        link: { label: "24 hour plumber in The Colony", href: "/cities/the-colony/24-hour-emergency-plumber" }
      },
      {
        question: "A pipe broke in The Colony. What should I do while I wait?",
        answer:
          "Close the main water valve, open the lowest faucet to drain the lines, and turn off the water heater. Move rugs and electronics out of the water, and photograph the damage before cleanup. Most Texas homeowners policies cover sudden pipe bursts but not slow leaks or flooding from outside, so note when you first saw the water.",
        link: { label: "Burst pipe repair in The Colony", href: "/cities/the-colony/burst-pipe-emergency" }
      },
      {
        question: "Do lakeside homes in The Colony have different plumbing problems?",
        answer:
          "Often, yes. Lakeside streets tend to be older, so supply lines and drains are closer to the end of their life, and mature trees mean more roots in sewer lines. Newer subdivisions see fewer of those and more fitting or fixture failures. North Texas clay soil moves slabs everywhere in town, so slab leaks turn up in both.",
        link: { label: "Sewer line help in The Colony", href: "/cities/the-colony/main-sewer-line-clog" }
      }
    ]
  },

  // Keyword overhaul 04 (2026-11-15): smaller DFW hubs where Search Console shows Google ranking a random
  // city x service page (40-70) for "emergency plumber <city>" instead of the hub. Facts are the ones already
  // established in each city's enhancement entries; Allen's 2003 median is Census ACS via /guides/dfw-housing-age-by-city.
  rowlett: {
    title: "Questions Rowlett homeowners search before they call",
    intro:
      "Rowlett sits on the eastern shore of Lake Ray Hubbard, with older neighborhoods near the lake and newer development around communities like Lake Park. Clay soil, hard water and aging cast iron sewer lines shape most plumbing calls here.",
    items: [
      {
        question: "Rowlett, TX emergency plumbing: who answers after hours?",
        answer:
          "Calls from Rowlett are routed to providers who work nights, weekends and holidays. Tell them whether you're near the lake or in a newer area like Lake Park, what's leaking or backing up, and whether the water is off. Ask for the after-hours fee up front; it is usually higher than a daytime visit for the same repair.",
        link: { label: "24 hour plumber in Rowlett", href: "/cities/rowlett/24-hour-emergency-plumber" }
      },
      {
        question: "Do lake-area homes in Rowlett get more sewer backups?",
        answer:
          "They can. Properties close to Lake Ray Hubbard can see higher groundwater after heavy rain, and older lakeside streets often still have original cast iron sewer lines under mature trees, where roots get in. If drains back up after a storm, stop using water and note which fixtures are affected before you call.",
        link: { label: "Sewer backup help in Rowlett", href: "/cities/rowlett/sewer-backup-help" }
      },
      {
        question: "Water heater leaking in Rowlett: repair or replace?",
        answer:
          "It depends on where the water comes from. A drip from the relief valve, a drain valve or a supply connection is usually a repair. Water seeping from the tank body means the tank has rusted through and needs replacing. DFW's hard water builds sediment that shortens tank life, so an older tank that leaks is rarely worth fixing.",
        link: { label: "Water heater repair in Rowlett", href: "/cities/rowlett/water-heater-emergency" }
      }
    ]
  },

  wylie: {
    title: "Questions Wylie homeowners search before they call",
    intro:
      "Wylie is a fast-growing Collin County suburb, split between older 1980s-90s homes and newer development near Lake Lavon. Water here runs about 10-14 grains per gallon of hardness, which shows up in water heaters and fixtures.",
    items: [
      {
        question: "Pipe break repair in Wylie, TX: what will the plumber need to know?",
        answer:
          "Which part of town you're in and what the pipe is made of. Newer homes near Lake Lavon mostly have PEX, which is quick to splice. Older 1980s-90s homes may still have copper or galvanized lines, where one break can mean more weak spots nearby. Shut off the main, take a photo of the pipe, and send it when you call.",
        link: { label: "Burst pipe repair in Wylie", href: "/cities/wylie/burst-pipe-emergency" }
      },
      {
        question: "Why do water heaters wear out faster in Wylie?",
        answer:
          "Hard water. At 10-14 grains per gallon, minerals settle in the bottom of a tank water heater, which makes popping noises and shortens its life. Draining a few gallons from the tank once a year helps, and tankless units need descaling. A tank that's leaking from the bottom has usually reached the end.",
        link: { label: "Water heater repair in Wylie", href: "/cities/wylie/water-heater-emergency" }
      },
      {
        question: "Is a Wylie plumber available for nights and weekends?",
        answer:
          "Yes. Requests from Wylie and the Lake Lavon side of Collin County are routed at any hour. If you can stop the water at the main and you still have a working toilet, ask whether a first-thing-morning visit is cheaper; if water or sewage keeps coming, it can't wait.",
        link: { label: "24 hour plumber in Wylie", href: "/cities/wylie/24-hour-emergency-plumber" }
      }
    ]
  },

  rockwall: {
    title: "Questions Rockwall homeowners search before they call",
    intro:
      "Rockwall County is one of the fastest-growing counties in Texas. New master-planned communities near Lake Ray Hubbard have modern PEX and drain systems, while established neighborhoods near the original city center have older lines.",
    items: [
      {
        question: "Sewage backup repair in Rockwall, TX: what happens first?",
        answer:
          "Stop all water use and keep people and pets away from it. The plumber usually clears the main line through the outdoor cleanout, then runs a camera to see why it blocked: roots and old pipe are more likely in central Rockwall, a sag or settled joint in newer homes. Cleaning up the sewage is usually a separate job from clearing the line.",
        link: { label: "Sewer backup help in Rockwall", href: "/cities/rockwall/sewer-backup-help" }
      },
      {
        question: "24 hour plumber in Rockwall, TX: does it matter which part of town I'm in?",
        answer:
          "It helps. A newer master-planned home near the lake and an older house near downtown fail in different ways, and the plumber brings different parts. Mention the year your home was built, the pipe you can see under a sink, and whether the problem is a leak or a backup.",
        link: { label: "24 hour plumber in Rockwall", href: "/cities/rockwall/24-hour-emergency-plumber" }
      },
      {
        question: "Can I get a same-day plumber in Rockwall?",
        answer:
          "Usually, for anything urgent. Calling before noon gives you the best chance, and a photo of the problem helps the dispatcher send the right person. Ask whether the service-call fee is credited toward the repair if you go ahead with it.",
        link: { label: "Same-day plumber in Rockwall", href: "/cities/rockwall/same-day-plumber-connection" }
      }
    ]
  },

  mansfield: {
    title: "Questions Mansfield homeowners search before they call",
    intro:
      "Mansfield has older 1970s-80s homes near its historic downtown and newer master-planned communities like Walnut Creek Valley, M3 Ranch and South Pointe. Clay soil and hard water affect both, but the pipes inside them are different.",
    items: [
      {
        question: "Pipe breaks in Mansfield: does it matter if my home is older or newer?",
        answer:
          "Yes. Newer subdivisions like M3 Ranch typically have PEX, and a break is often a single fitting. Older homes near downtown can have aging metal supply lines where one leak is a sign of more to come. Close the main valve, open a low faucet to drain the lines, and tell the plumber roughly when the house was built.",
        link: { label: "Burst pipe repair in Mansfield", href: "/cities/mansfield/burst-pipe-emergency" }
      },
      {
        question: "Drain cleaning in Mansfield, TX: why does the same drain keep clogging?",
        answer:
          "In established neighborhoods with mature trees, original cast iron sewer lines are old enough that roots and corrosion catch everything going down the drain. Snaking opens it, but the clog returns within weeks or months. A camera inspection shows whether the line needs a repair rather than another cleaning.",
        link: { label: "Emergency drain cleaning in Mansfield", href: "/cities/mansfield/emergency-drain-cleaning" }
      },
      {
        question: "Is there a 24 hour plumber in Mansfield, TX?",
        answer:
          "Yes. Calls from Mansfield are routed to available providers around the clock. Have your address, the problem and whether you've shut off the water ready. If water is near outlets or the electrical panel, turn the power off to that area at the breaker first, if you can do it without standing in water.",
        link: { label: "24 hour plumber in Mansfield", href: "/cities/mansfield/24-hour-emergency-plumber" }
      }
    ]
  },

  grapevine: {
    title: "Questions Grapevine homeowners search before they call",
    intro:
      "Grapevine's homes span nearly 70 years of building around Lake Grapevine. Historic downtown houses often still have original cast iron drains, and homes near the lake deal with humidity and hard municipal water.",
    items: [
      {
        question: "Why do Grapevine homes near the lake get pinhole leaks?",
        answer:
          "Higher humidity near Lake Grapevine and hard municipal water, around 246 ppm of total dissolved solids, have been linked to faster pinhole leaks in copper supply lines, especially in homes from the 1980s and 1990s. Signs include a hissing wall, a stain that keeps growing, or a water bill that rises with no change in use.",
        link: { label: "Burst pipe repair in Grapevine", href: "/cities/grapevine/burst-pipe-emergency" }
      },
      {
        question: "Grapevine toilet overflow: how do I stop it?",
        answer:
          "Turn the valve on the wall behind the toilet clockwise until it stops, or lift the float in the tank to cut the water. If other drains back up when you flush, the problem is the main line, which is common in older downtown homes with cast iron drains more than 45 years old. Stop using water and call.",
        link: { label: "Toilet overflow help in Grapevine", href: "/cities/grapevine/toilet-overflow-emergency" }
      },
      {
        question: "Emergency plumber in Grapevine: when should I call at night?",
        answer:
          "Call at night for water you can't stop, sewage backing up, or a leak reaching electrical outlets. Homes near Lake Grapevine and its feeder creeks can see more backups during heavy rain, so a backup during a storm is worth calling about straight away. A running toilet or slow sink can wait until morning.",
        link: { label: "24 hour plumber in Grapevine", href: "/cities/grapevine/24-hour-emergency-plumber" }
      }
    ]
  },

  allen: {
    title: "Questions Allen homeowners search before they call",
    intro:
      "Allen's median home was built in 2003 (U.S. Census ACS 2019-2023). The city mixes older homes with original galvanized plumbing and larger newer homes with higher hot water demand.",
    items: [
      {
        question: "Pipe breaks in Allen: does the age of my house matter?",
        answer:
          "It changes the repair. Older Allen homes with galvanized supply lines rust from the inside, so a break often means the rest of the run is thin too, and a plumber may suggest replacing a section rather than patching. Newer homes usually have PEX or copper, where a single damaged spot can be cut out and joined.",
        link: { label: "Burst pipe repair in Allen", href: "/cities/allen/burst-pipe-emergency" }
      },
      {
        question: "Why does my water heater run out of hot water in a bigger Allen home?",
        answer:
          "Larger homes use more hot water at once: two showers, a tub and the dishwasher can outrun a tank or a tankless unit sized for a smaller house. If the problem started suddenly, the heater may be failing; if it has always happened, it may be undersized. A plumber can tell which by checking the unit's size against your fixtures.",
        link: { label: "Water heater repair in Allen", href: "/cities/allen/water-heater-emergency" }
      }
    ]
  },

  // Keyword overhaul 06 (2026-11-15): answer blocks for the remaining hubs so every city page answers its own searches.
  // Facts: each city's established enhancement entries (only the general, verifiable ones), plus the sourced Austin Water,
  // Houston 311 and SAWS facts used on the 24-hour pages.
  mesquite: {
    title: "Questions Mesquite homeowners search before they call",
    intro:
      "A large share of Mesquite was built between 1978 and 1995, the years polybutylene supply pipe was widely used, and older neighborhoods like Town East Estates often still have cast iron sewer lines.",
    items: [
      {
        question: "How do I tell if my Mesquite home has polybutylene pipe?",
        answer:
          "Its color is the quickest clue. Polybutylene in DFW houses is almost always gray, while PEX is usually red, blue or white, and copper is metal. A Mesquite house built between 1978 and 1995 with gray plastic supply lines is in the riskiest group, because the pipe cracks at its fittings with age. Mention it when you call, since one fix may not be the last.",
        link: { label: "Burst pipe repair in Mesquite", href: "/cities/mesquite/burst-pipe-emergency" }
      },
      {
        question: "Emergency plumber in Mesquite, TX: what should I tell the dispatcher?",
        answer:
          "Your address and cross street, what is leaking or backing up, whether the water is off, and roughly when the house was built. In older Mesquite neighborhoods with cast iron sewer lines, mention any drain that clogs again and again; roots and corroded pipe are a common cause and change what equipment the plumber brings.",
        link: { label: "24 hour plumber in Mesquite", href: "/cities/mesquite/24-hour-emergency-plumber" }
      }
    ]
  },

  "grand-prairie": {
    title: "Questions Grand Prairie homeowners search before they call",
    intro:
      "Parts of Grand Prairie sit in or near the Trinity River and Johnson Creek floodplains, on the same expansive clay found across DFW. Heavy storms and older cast iron drain lines show up in what people here call about.",
    items: [
      {
        question: "Why does my Grand Prairie sewer back up during heavy rain?",
        answer:
          "Homes near the Trinity River and Johnson Creek floodplains can see higher groundwater during big storms, and that water can seep into cracked or older sewer lines and overload them. If drains back up only when it pours, ask the plumber for a camera inspection once the line is clear, so you know whether the pipe itself is letting water in.",
        link: { label: "Sewer backup help in Grand Prairie", href: "/cities/grand-prairie/sewer-backup-help" }
      },
      {
        question: "Is there a 24 hour plumber in Grand Prairie, TX?",
        answer:
          "Yes. Requests from Grand Prairie are routed at any hour, on both the Dallas County and Tarrant County sides of the city. Give your exact address and cross street up front, and ask for the after-hours fee before anyone drives out.",
        link: { label: "24 hour plumber in Grand Prairie", href: "/cities/grand-prairie/24-hour-emergency-plumber" }
      }
    ]
  },

  "cedar-hill": {
    title: "Questions Cedar Hill homeowners search before they call",
    intro:
      "Cedar Hill sits on a ridge in southern Dallas County near Joe Pool Lake, with older neighborhoods and newer communities like Lake Ridge and Bear Creek. Changes in elevation and expansive clay affect how water drains here.",
    items: [
      {
        question: "Does Cedar Hill's hilly ground affect drain and sewer problems?",
        answer:
          "It can. Drainage patterns change from one street to the next on the ridge, and expansive clay moves foundations and the pipes under them. Older Cedar Hill homes often still have cast iron sewer lines old enough for roots and corrosion, so a drain that keeps backing up deserves a camera inspection rather than repeated snaking.",
        link: { label: "Sewer line help in Cedar Hill", href: "/cities/cedar-hill/main-sewer-line-clog" }
      },
      {
        question: "Can I get an emergency plumber in Cedar Hill at night?",
        answer:
          "Yes, calls from Cedar Hill are routed around the clock. Say whether you are in an older part of town or a newer community like Lake Ridge, since the pipe materials differ, and whether you have managed to shut the water off.",
        link: { label: "24 hour plumber in Cedar Hill", href: "/cities/cedar-hill/24-hour-emergency-plumber" }
      }
    ]
  },

  desoto: {
    title: "Questions DeSoto homeowners search before they call",
    intro:
      "Most DeSoto homes were built between the 1970s and 1999. Original copper or galvanized supply lines and cast iron sewer lines from that era are reaching the age when leaks and root problems start.",
    items: [
      {
        question: "Pinhole leak in a DeSoto home: patch it or repipe?",
        answer:
          "One pinhole leak in 40-year-old copper is usually a patch, but it is a warning: the same water and age affect the rest of the pipe. If you have had two or three leaks in a year, or the pipe is galvanized and the water runs brown, ask the plumber to price a partial or whole-house repipe alongside the repair.",
        link: { label: "Whole-house repipe cost calculator", href: "/tools/repipe-cost-calculator" }
      },
      {
        question: "Is there a 24 hour plumber in DeSoto, TX?",
        answer:
          "Yes. Requests from DeSoto are routed at night, on weekends and on holidays. If the leak is stopped at the main and nothing is spreading, ask whether a first-thing-morning visit would cost less.",
        link: { label: "24 hour plumber in DeSoto", href: "/cities/desoto/24-hour-emergency-plumber" }
      }
    ]
  },

  duncanville: {
    title: "Questions Duncanville homeowners search before they call",
    intro:
      "Duncanville's houses are mostly 1970s-80s construction on expansive clay, with many original copper or galvanized supply lines and cast iron sewer lines under mature trees.",
    items: [
      {
        question: "Emergency plumbing in Duncanville, TX: what counts as urgent?",
        answer:
          "Water you cannot shut off, a pipe spraying inside a wall, sewage in a tub or floor drain, or water reaching outlets. A drip under a sink or one slow drain can wait for a weekday visit and usually costs less. In older Duncanville homes, a slow leak in copper can turn into a bigger one quickly, so don't let it run for weeks.",
        link: { label: "24 hour plumber in Duncanville", href: "/cities/duncanville/24-hour-emergency-plumber" }
      },
      {
        question: "Why do drains in older Duncanville neighborhoods keep backing up?",
        answer:
          "In tree-lined 1970s-80s neighborhoods, roots grow into the joints of original cast iron sewer lines, which are also corroding from the inside. Snaking clears the line for a while. A camera inspection shows whether a section needs lining or replacing.",
        link: { label: "Sewer line help in Duncanville", href: "/cities/duncanville/main-sewer-line-clog" }
      }
    ]
  },

  euless: {
    title: "Questions Euless homeowners search before they call",
    intro:
      "Euless is part of the Hurst-Euless-Bedford area in the middle of the Metroplex. Older neighborhoods like Bear Creek have 1960s-70s galvanized pipe, and the city has many 1980s apartment complexes that share drain lines between units.",
    items: [
      {
        question: "Galvanized pipe in an older Euless home: what goes wrong?",
        answer:
          "Galvanized steel rusts from the inside, so water pressure drops, water can run brown after it sits, and leaks start at threaded joints. Homes from the 1960s-70s in areas like Bear Creek are past the usual life of that pipe. When one section fails, ask the plumber about the condition of the rest.",
        link: { label: "Burst pipe repair in Euless", href: "/cities/euless/burst-pipe-emergency" }
      },
      {
        question: "Drain backing up in a Euless apartment: who do I call?",
        answer:
          "Tell the manager first, and say whether neighbors are affected. In older apartment complexes, units often share drain lines, so a backup in one unit can come from a clog serving several, and the property usually has a plumber it uses. If sewage is spreading and no one answers, stop using water and call for emergency help.",
        link: { label: "Sewer backup help in Euless", href: "/cities/euless/sewer-backup-help" }
      }
    ]
  },

  bedford: {
    title: "Questions Bedford homeowners search before they call",
    intro:
      "Bedford sits in the Hurst-Euless-Bedford area, with established 1960s-70s neighborhoods and 1980s developments full of mature trees. Cast iron and galvanized pipe from those years drive most repair calls.",
    items: [
      {
        question: "Why do tree-heavy Bedford neighborhoods get more sewer problems?",
        answer:
          "Roots are drawn to the moisture in sewer lines and work into the joints of older cast iron pipe, then catch paper and grease until the line backs up. If your drains clog every few months, a camera inspection will show whether roots are the cause and where.",
        link: { label: "Sewer line help in Bedford", href: "/cities/bedford/main-sewer-line-clog" }
      },
      {
        question: "Is there an emergency plumber in Bedford, TX on weekends?",
        answer:
          "Yes. Calls from Bedford are routed on nights, weekends and holidays. Shut off the water at the main if you can, then call with your address, what is happening, and whether any outlets or appliances are near the water.",
        link: { label: "24 hour plumber in Bedford", href: "/cities/bedford/24-hour-emergency-plumber" }
      }
    ]
  },

  hurst: {
    title: "Questions Hurst homeowners search before they call",
    intro:
      "Hurst has 1960s-70s neighborhoods from its original growth, a 1980s-90s building boom from the polybutylene era, and a busy commercial corridor along Pipeline Road.",
    items: [
      {
        question: "My Hurst home was built in the 1980s or 1990s. Should I worry about polybutylene?",
        answer:
          "It is worth checking. Polybutylene was widely used from the late 1970s to the mid-1990s and tends to fail at its fittings without warning. Look for flexible gray pipe at the water heater or under sinks. If you find it, mention it when you call about any leak, and ask what replacing it would involve.",
        link: { label: "Burst pipe repair in Hurst", href: "/cities/hurst/burst-pipe-emergency" }
      },
      {
        question: "Commercial drain backup in Hurst: what should a business owner do first?",
        answer:
          "Stop the water feeding the drain: shut down dishwashers and sinks on that line, and close off the area to customers. Restaurants and shops along busy corridors like Pipeline Road see grease and heavy-use clogs that a household snake won't clear. Call a commercial plumber and say whether the grease trap or a floor drain is involved.",
        link: { label: "Commercial emergency plumbing in Hurst", href: "/cities/hurst/commercial-emergency-plumbing" }
      }
    ]
  },

  keller: {
    title: "Questions Keller homeowners search before they call",
    intro:
      "Keller's water is hard, and established neighborhoods like Hidden Lakes sit on clay soil that settles slabs over time. Both show up in water heaters, drains and slab leaks.",
    items: [
      {
        question: "Why does my Keller water heater pop and rumble?",
        answer:
          "That noise is sediment. Minerals from Keller's hard water collect on the floor of the tank, and water trapped under them boils and pops as the burner heats. Flushing the tank can quiet it if the layer is thin. If the heater is past 10 years old, or you see rust-colored water or a wet base, plan for a replacement rather than a repair.",
        link: { label: "Water heater repair in Keller", href: "/cities/keller/water-heater-emergency" }
      },
      {
        question: "Is there a 24 hour plumber in Keller, TX?",
        answer:
          "Yes, requests from Keller are routed at any hour. If you hear water running under the floor with every tap off, or find a warm spot on a tile floor, mention it; on clay soil, a settling slab can crack the lines beneath it.",
        link: { label: "24 hour plumber in Keller", href: "/cities/keller/24-hour-emergency-plumber" }
      }
    ]
  },

  southlake: {
    title: "Questions Southlake homeowners search before they call",
    intro:
      "Many Southlake homes are larger custom builds with more bathrooms, longer pipe runs and more than one water heater, on the same hard North Texas water as nearby Keller.",
    items: [
      {
        question: "Southlake home with two water heaters: how do I find which one failed?",
        answer:
          "Notice which bathrooms and fixtures lost hot water; each heater usually serves one wing or floor. Check that heater's breaker or gas, and look for water at its base. Tell the plumber which areas are affected so they head straight to the right unit, which saves time on a bigger system.",
        link: { label: "Water heater repair in Southlake", href: "/cities/southlake/water-heater-emergency" }
      },
      {
        question: "Emergency plumber in Southlake, TX at night: what to have ready?",
        answer:
          "Where the main shutoff is, which part of the house is affected, and whether water is reaching ceilings below. In a larger home a leak upstairs can travel a long way before it shows, so close the main first and then check rooms beneath the leak.",
        link: { label: "24 hour plumber in Southlake", href: "/cities/southlake/24-hour-emergency-plumber" }
      }
    ]
  },

  "flower-mound": {
    title: "Questions Flower Mound homeowners search before they call",
    intro:
      "Flower Mound sits along the north side of Grapevine Lake, with established tree-covered neighborhoods and hard North Texas water. Roots and mineral scale are behind many drain calls here.",
    items: [
      {
        question: "Drain keeps clogging in Flower Mound: roots or scale?",
        answer:
          "In established neighborhoods with big trees, a main line that backs up every few months is usually roots in the sewer pipe. A single slow sink or shower that gets worse over years is more often scale and soap building up in the pipe. A camera inspection tells the two apart before anyone digs.",
        link: { label: "Emergency drain cleaning in Flower Mound", href: "/cities/flower-mound/emergency-drain-cleaning" }
      },
      {
        question: "Is there a 24 hour plumber in Flower Mound, TX?",
        answer:
          "Yes. Requests from Flower Mound are routed at night and on weekends. Have your address, what is leaking or backing up, and whether the water is off ready, and ask for the after-hours fee before you agree to a visit.",
        link: { label: "24 hour plumber in Flower Mound", href: "/cities/flower-mound/24-hour-emergency-plumber" }
      }
    ]
  },

  houston: {
    title: "Questions Houston homeowners search before they call",
    intro:
      "In Houston, who to call first depends on where the water is. The City of Houston's 311 line takes water leak reports 24 hours a day; leaks inside your home or in your own pipes are a plumber's job.",
    items: [
      {
        question: "Is there a 24 hour plumber in Houston for a leak tonight?",
        answer:
          "Yes. Calls from Houston are routed to providers who take night and weekend work. Shut off your main water valve first, then call with your address and what is leaking. If the water is coming up in the street or at the city's meter, report it to 311 instead; that is a City of Houston repair.",
        link: { label: "24 hour plumber in Houston", href: "/cities/houston/24-hour-emergency-plumber" }
      },
      {
        question: "Sewer backing up in a Houston house: what now?",
        answer:
          "Stop using water, keep people away from it, and check whether the outdoor cleanout is overflowing, which points to a blocked main line. Backups often show up during or after heavy rain. A plumber clears the line, and a camera inspection afterwards shows whether the pipe is damaged.",
        link: { label: "Sewer backup help in Houston", href: "/cities/houston/sewer-backup-help" }
      }
    ]
  },

  austin: {
    title: "Questions Austin homeowners search before they call",
    intro:
      "Austin Water maintains the mains and the line up to the meter and takes leak reports 24/7 at 512-972-1000. Everything past the meter, from the yard line to the plumbing inside, is the property owner's to repair.",
    items: [
      {
        question: "Emergency plumber in Austin: who do I call first?",
        answer:
          "If water is coming up in the street, a sidewalk or the meter box, call Austin Water at 512-972-1000, which is available 24/7. If the leak is inside the house or between the meter and the house, close your cut-off valve, which sits just past the meter box on your side, and call a plumber.",
        link: { label: "24 hour plumber in Austin", href: "/cities/austin/24-hour-emergency-plumber" }
      },
      {
        question: "Can I get a water bill credit after a leak in Austin?",
        answer:
          "Possibly. Austin Water accepts leak bill adjustment requests within 90 days of the repair, with the plumber's receipt or paid invoice, your account number and the dates of the high charges. Keep the invoice from any emergency repair for that reason.",
        link: { label: "Emergency drain cleaning in Austin", href: "/cities/austin/emergency-drain-cleaning" }
      }
    ]
  },

  "san-antonio": {
    title: "Questions San Antonio homeowners search before they call",
    intro:
      "San Antonio Water System (SAWS) takes water and sewer emergency calls 24 hours a day, but says it cannot repair plumbing on private property. A leak at your home is yours to have fixed by a licensed plumber.",
    items: [
      {
        question: "Is there a 24 hour plumber in San Antonio, TX?",
        answer:
          "Yes. Calls from San Antonio are routed to providers who work nights, weekends and holidays. SAWS's own advice if you suspect a leak at home is to shut off the water at the meter and then call a plumber. Water running in the street is a call to SAWS instead.",
        link: { label: "24 hour plumber in San Antonio", href: "/cities/san-antonio/24-hour-emergency-plumber" }
      },
      {
        question: "Will SAWS reimburse me after a plumbing leak repair?",
        answer:
          "It may. SAWS has a leak repair reimbursement request: receipts are due within 60 days after the repair, customers are eligible for one adjustment in a 12-month period, and the amount depends on the type of leak. It is not guaranteed, so keep the plumber's dated receipt.",
        link: { label: "Emergency drain cleaning in San Antonio", href: "/cities/san-antonio/emergency-drain-cleaning" }
      }
    ]
  }
};
