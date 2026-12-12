import type { PageEnhancement } from "@/data/pageEnhancements";

// PH-B (C12, 2026-12-12): next small-city hubs by live similarity, post-prune.
// Live check 12 Dec: mesquite/allen/grapevine/the-colony/rowlett/rockwall/wylie
// were the most templated remaining hubs (5-gram Jaccard avg 0.46-0.49, ~1,230-
// 1,340 words) because they had search answers but no hub enhancement and no
// hand-written value prop. Facts below are grounded only in the site's own
// city data (citySearchAnswers + per-city expansion files). Referral framing
// throughout: PlumbingHands connects homeowners with a local provider and does
// not do the work; confirm licensing, pricing and timing with the provider.

export const cityHubValuePropsDay4: Record<string, string> = {
  mesquite:
    "A large share of Mesquite was built between 1978 and 1995, the polybutylene years, while older neighborhoods like Town East Estates often still run cast iron sewer lines — so say the build year and whether the supply pipe you can see is gray plastic, copper or galvanized. That one detail separates a fitting failure that can return elsewhere in the house from a one-off leak.",
  allen:
    "Allen's median home was built in 2003, so the city splits two ways: older homes with galvanized lines that rust from the inside, and larger newer homes whose hot-water demand outruns the heater. Say the build year and whether the problem is a leak, a backup or hot water running out — each points to a different first check.",
  grapevine:
    "Grapevine's homes span nearly 70 years around Lake Grapevine: historic downtown houses often still have cast iron drains more than 45 years old, while lake-area homes deal with humidity and hard municipal water around 246 ppm. Say whether the home is downtown or near the lake; the likely cause of a backup or a pinhole leak is different in each.",
  "the-colony":
    "The Colony sits on the southern shore of Lewisville Lake, and its older lakeside neighborhoods age differently from the newer subdivisions on its edges — aging supply lines and cast iron drains on one side, PEX and plastic on the other. Say which part of town the home is in; the provider brings different parts for each.",
  rowlett:
    "Rowlett sits on the eastern shore of Lake Ray Hubbard, with older neighborhoods near the lake and newer development around Lake Park — clay soil, hard water and aging cast iron sewer lines shape most calls. Say whether the home is near the lake or in a newer area, and whether drains slow down after heavy rain.",
  rockwall:
    "Rockwall County is one of the fastest-growing counties in Texas, so new master-planned communities near Lake Ray Hubbard run modern PEX while established neighborhoods near the original city center run older lines. Say the year the home was built and what pipe you can see under a sink; a backup in each part of town has a different likely cause.",
  wylie:
    "Wylie splits between older 1980s-90s homes and newer development near Lake Lavon, and its water runs about 10-14 grains per gallon of hardness — which is why water heaters here pop, rumble and wear out early. Say which part of town the home is in and how old the water heater is; sediment and pipe material explain most Wylie calls."
};

export const cityHubEnhancementsDay4: Record<string, PageEnhancement> = {
  mesquite: {
    decisionTitle: "Mesquite plumbing emergency: pipe material decides the first step",
    decisionIntro:
      "In Mesquite the build year matters more than the symptom. A large share of the city went up between 1978 and 1995, when gray polybutylene supply pipe was widely used and tends to crack at its fittings with age. Older neighborhoods like Town East Estates often still have cast iron sewer lines, where roots and corrosion cause repeat backups. Before you call, look at the pipe under a sink or at the water heater: gray plastic, copper and galvanized each lead to a different conversation with the provider you are matched with.",
    decisionItems: [
      "Gray plastic supply pipe in a 1978-1995 Mesquite home: shut the water off at the main if a fitting is leaking, because other fittings of the same age can follow.",
      "Drains that clog again every few months in an older Mesquite neighborhood: say so when you call — repeat clogs in cast iron lines usually mean roots or corroded pipe, not a single blockage.",
      "A single slow sink with everything else draining normally can usually wait for a same-day visit; several fixtures backing up together cannot.",
      "Have the build year, the pipe material you can see, and whether the water is off ready — that is the triage the matched provider needs."
    ],
    providerTitle: "What a Mesquite provider may check first",
    providerItems: [
      "Supply pipe material at the water heater and under sinks, to confirm whether polybutylene is present.",
      "Whether a leak is at a fitting or mid-run, which changes whether a section replacement is discussed.",
      "The outdoor cleanout, to tell a house-line backup from a street-side problem.",
      "Water meter movement with every fixture off, a sign of a hidden leak."
    ],
    safetyTitle: "When to treat it as urgent in Mesquite",
    safetyItems: [
      "Water you cannot shut off, or water near outlets, panels or plugged-in equipment.",
      "Sewage coming up through a tub, shower or floor drain.",
      "A fitting leak on gray polybutylene pipe — do not leave the water on while you wait.",
      "No usable toilet in the house."
    ],
    preventionTitle: "Mesquite-specific prevention notes",
    preventionItems: [
      "If the home has polybutylene, ask the provider about the condition of the remaining fittings, not just the one that leaked.",
      "Label the main shutoff and fixture valves now, while nothing is leaking.",
      "Keep a note of which drains clog and how often; the pattern helps separate roots from grease."
    ],
    extraFaqs: [
      {
        question: "My Mesquite home was built in 1988. Should I worry about the pipes?",
        answer:
          "1988 sits inside the 1978-1995 window when polybutylene was widely used in DFW houses. Check the pipe at the water heater: gray plastic is the warning sign, while copper is metal and PEX is usually red, blue or white. If it is gray, mention it when you request help and ask the matched provider about the fittings, because that pipe tends to crack at its fittings with age."
      },
      {
        question: "Why does my Mesquite drain clog again after it was cleared?",
        answer:
          "In older Mesquite neighborhoods with cast iron sewer lines, roots and corroded, rough pipe walls catch debris again after a clearing. A camera inspection shows whether the line is root-filled, bellied or broken, which decides whether repeated clearing makes sense or a repair should be discussed. Confirm the findings and price with the provider before authorising work."
      }
    ]
  },
  allen: {
    decisionTitle: "Allen plumbing emergency: older line or undersized heater?",
    decisionIntro:
      "Allen's median home was built in 2003 (U.S. Census ACS 2019-2023), and that split shapes most calls. Older Allen homes with original galvanized supply lines rust from the inside, so a break often means the rest of the run is thin too. Larger newer homes have the opposite problem: two showers, a tub and a dishwasher at once can outrun a tank or tankless unit sized for a smaller house. Say the build year and whether the problem arrived suddenly or has always been there — sudden usually means failure, always usually means sizing.",
    decisionItems: [
      "A break in a galvanized line: ask whether patching one spot makes sense or whether the section should be replaced, because the surrounding pipe is often thin too.",
      "Hot water that has always run out in a larger Allen home points to sizing; hot water that stopped suddenly points to a failing heater.",
      "A single damaged spot in newer PEX or copper can usually be cut out and repaired without replacing the run.",
      "Have the build year, heater type and age, and which fixtures lose hot water ready when you call."
    ],
    providerTitle: "What an Allen provider may check first",
    providerItems: [
      "Pipe material under sinks and at the water heater — galvanized, copper or PEX changes the repair.",
      "Water heater age, size and whether sediment or a failed element explains the symptom.",
      "Whether low pressure affects one fixture or the whole house.",
      "The main shutoff, so it is known to close before the next emergency."
    ],
    safetyTitle: "When to treat it as urgent in Allen",
    safetyItems: [
      "An active leak you cannot stop at the fixture valve or the main.",
      "Water near electrical outlets, panels or equipment.",
      "Sewage backing up into tubs, showers or floor drains.",
      "A water heater leaking from the bottom of the tank — shut off water and power or gas if you can do it safely."
    ],
    preventionTitle: "Allen-specific prevention notes",
    preventionItems: [
      "In an older Allen home, photograph the pipe you can see; the material is the fastest way to explain the house on a call.",
      "Drain a few gallons from a tank water heater once a year to slow sediment buildup.",
      "Label shutoffs before a freeze, including the water heater supply valve."
    ],
    extraFaqs: [
      {
        question: "Is a galvanized pipe break in Allen a patch or a bigger job?",
        answer:
          "Galvanized supply lines rust from the inside, so the wall around a break is often thin as well. A provider may suggest replacing a section rather than patching the single spot. Ask what the surrounding pipe looks like, what each option costs, and confirm licensing and pricing with the provider you are matched with before work starts."
      },
      {
        question: "Our Allen home runs out of hot water every morning. Is the heater broken?",
        answer:
          "If it has always happened at peak use — two showers, a tub and the dishwasher together — the unit may simply be undersized for a larger home. If it started suddenly, a failed element, sediment or a dying tank is more likely. A provider can tell which by checking the unit's age, size and condition."
      }
    ]
  },
  grapevine: {
    decisionTitle: "Grapevine plumbing emergency: downtown drains or lake-area leaks?",
    decisionIntro:
      "Grapevine's housing spans nearly 70 years around Lake Grapevine, and the two ends fail differently. Historic downtown houses often still have original cast iron drains more than 45 years old, where a toilet overflow with other drains backing up usually means the main line. Homes near the lake deal with higher humidity and hard municipal water around 246 ppm of total dissolved solids, linked to faster pinhole leaks in copper supply lines, especially in 1980s and 1990s homes. Say which part of Grapevine the home is in when you call.",
    decisionItems: [
      "Toilet overflowing and other drains reacting when you flush: stop using water — that pattern points to the main line, common in older downtown cast iron.",
      "A hissing wall, a growing stain or a rising water bill near the lake can mean a copper pinhole leak; shut the water off and say when you first noticed it.",
      "A single slow drain with no other symptoms can usually wait for a same-day visit.",
      "Have the neighborhood, build decade and whether the water is off ready — that is what the matched provider triages on."
    ],
    providerTitle: "What a Grapevine provider may check first",
    providerItems: [
      "Whether backups affect one fixture or several, which separates a branch clog from a main-line problem.",
      "The outdoor cleanout, to see whether the blockage is on the house side.",
      "Copper lines for pinhole signs in 1980s-90s lake-area homes.",
      "Water meter movement with all fixtures off, for a hidden leak."
    ],
    safetyTitle: "When to treat it as urgent in Grapevine",
    safetyItems: [
      "Sewage coming up through a tub, shower or floor drain.",
      "Water you cannot shut off, or water near electrics.",
      "A ceiling stain that is growing or sagging.",
      "No usable toilet in the house."
    ],
    preventionTitle: "Grapevine-specific prevention notes",
    preventionItems: [
      "Downtown homes with cast iron drains: note which fixtures back up together; the pattern is diagnostic.",
      "Lake-area homes: watch the water bill for a slow creep, an early pinhole sign.",
      "Insulate outdoor faucets and exposed pipes before a hard freeze; remove hoses first."
    ],
    extraFaqs: [
      {
        question: "Why do Grapevine homes near the lake get pinhole leaks?",
        answer:
          "Higher humidity near Lake Grapevine and hard municipal water, around 246 ppm of total dissolved solids, have been linked to faster pinhole leaks in copper supply lines, especially in homes from the 1980s and 1990s. Signs include a hissing wall, a stain that keeps growing, or a water bill that rises without a reason. Shut the water off and mention the home's decade when you request help."
      },
      {
        question: "How do I stop a Grapevine toilet overflow safely?",
        answer:
          "Turn the valve on the wall behind the toilet clockwise until it stops, or lift the float in the tank to cut the water. If other drains back up when you flush, the problem is the main line rather than the toilet — common in older downtown homes with cast iron drains more than 45 years old. Stop using water and call for a provider connection."
      }
    ]
  },
  "the-colony": {
    decisionTitle: "The Colony plumbing emergency: lakeside streets or newer subdivision?",
    decisionIntro:
      "The Colony sits on the southern shore of Lewisville Lake, with older lakeside neighborhoods and newer subdivisions on its edges, and plumbing in those two parts of town ages differently. Older homes are more likely to have aging supply lines and cast iron drains; newer ones run PEX and plastic. When you call, say which part of town the home is in and roughly when it was built — the provider brings different parts for a cast iron main-line backup than for a PEX fitting leak.",
    decisionItems: [
      "Older lakeside home with repeat drain clogs: mention the pattern; aging cast iron and roots are a common pairing.",
      "Newer subdivision with a single leaking fitting: shut the fixture valve if you can and photograph the pipe — PEX repairs are usually a splice, not a repipe.",
      "Several fixtures backing up together means the main line in either part of town; stop using water.",
      "Have the neighborhood, build era and whether the water is off ready for triage."
    ],
    providerTitle: "What a The Colony provider may check first",
    providerItems: [
      "Pipe material under a sink and at the water heater, to confirm the home's plumbing era.",
      "The outdoor cleanout, to separate a house-line backup from a street-side issue.",
      "Whether low pressure is one fixture or the whole house.",
      "The main shutoff valve, so it is known to work before a freeze."
    ],
    safetyTitle: "When to treat it as urgent in The Colony",
    safetyItems: [
      "Water you cannot shut off, or water near outlets and panels.",
      "Sewage in a tub, shower or floor drain.",
      "A burst pipe during a freeze — shut the main first, then call.",
      "No usable toilet in the house."
    ],
    preventionTitle: "The Colony-specific prevention notes",
    preventionItems: [
      "Label the main shutoff and fixture valves while nothing is leaking.",
      "Before a hard freeze, disconnect hoses and insulate outdoor faucets.",
      "Keep a note of the home's build year and pipe material with the water heater label photos."
    ],
    extraFaqs: [
      {
        question: "Does it matter which part of The Colony I live in when I call?",
        answer:
          "Yes. Older lakeside streets are more likely to have aging supply lines and cast iron drains, while newer subdivisions on the edges mostly run PEX and plastic. The likely cause of a leak or backup, and the parts worth bringing, differ between the two — so say the neighborhood and build era when you request help."
      },
      {
        question: "A pipe broke in The Colony. What should I do while I wait?",
        answer:
          "Shut off the main water valve if the leak is active, move belongings and electronics out of the water's path, and stop using fixtures on a backed-up line. Photograph the pipe and the damage if it is safe. Then confirm arrival timing, pricing and licensing directly with the provider you are matched with."
      }
    ]
  },
  rowlett: {
    decisionTitle: "Rowlett plumbing emergency: lake-area lines or newer development?",
    decisionIntro:
      "Rowlett sits on the eastern shore of Lake Ray Hubbard, with older neighborhoods near the lake and newer development around communities like Lake Park. Clay soil that moves with moisture, hard water and aging cast iron sewer lines shape most plumbing calls here. Tell the dispatcher whether the home is near the lake or in a newer area, what is leaking or backing up, and whether the water is off — and ask for the after-hours fee up front, because it is usually higher than a daytime visit.",
    decisionItems: [
      "Backups that worsen after heavy rain in an older lake-area home can mean groundwater entering cracked or settled sewer lines; say whether rain is part of the pattern.",
      "Repeat clogs in cast iron lines point to roots or corrosion rather than a single blockage.",
      "Hard-water sediment makes tank water heaters pop and rumble; a heater leaking from the bottom is a shut-off-and-call problem.",
      "A single slow drain with no other symptoms can usually wait for a same-day slot."
    ],
    providerTitle: "What a Rowlett provider may check first",
    providerItems: [
      "The outdoor cleanout, to tell a house-line backup from a street-side one.",
      "Whether several fixtures react together, the main-line signature.",
      "Water heater age and sediment signs, given the hard water.",
      "Doors or windows sticking alongside the plumbing problem, which together can point to clay-soil movement."
    ],
    safetyTitle: "When to treat it as urgent in Rowlett",
    safetyItems: [
      "Sewage coming up through a tub, shower or floor drain.",
      "Water you cannot shut off, or water near electrics.",
      "A sagging or dripping ceiling.",
      "No usable toilet in the house."
    ],
    preventionTitle: "Rowlett-specific prevention notes",
    preventionItems: [
      "Drain a few gallons from a tank water heater once a year to slow hard-water sediment.",
      "Note whether backups follow storms; that record helps a camera inspection mean something.",
      "Insulate outdoor faucets before a freeze and disconnect hoses."
    ],
    extraFaqs: [
      {
        question: "Do lake-area homes in Rowlett get more sewer backups?",
        answer:
          "Older neighborhoods near Lake Ray Hubbard are more likely to have aging cast iron sewer lines, and clay soil movement plus heavy rain can push groundwater into cracked joints. If backups follow storms or keep returning after clearing, a camera inspection shows whether roots, a sag or a break is responsible. Confirm findings and pricing with the matched provider before authorising a repair."
      },
      {
        question: "What should I ask before an after-hours visit in Rowlett?",
        answer:
          "Ask for the after-hours fee up front — it is usually higher than a daytime visit — plus what the visit includes, what diagnosis costs, and how repair approval works. Confirm licensing, arrival timing and total scope directly with the provider you are matched with; PlumbingHands is a referral service and does not do the work."
      }
    ]
  },
  rockwall: {
    decisionTitle: "Rockwall plumbing emergency: new build or established neighborhood?",
    decisionIntro:
      "Rockwall County is one of the fastest-growing counties in Texas, and its plumbing splits by age. New master-planned communities near Lake Ray Hubbard have modern PEX and drain systems, where a backup is more likely a sag or settled joint. Established neighborhoods near the original city center have older lines, where roots and old pipe are the usual suspects. Mention the year the home was built, the pipe you can see under a sink, and whether the problem is a leak or a backup.",
    decisionItems: [
      "Sewage backup anywhere in Rockwall: stop all water use and keep people and pets away from it until the line is cleared.",
      "Newer lake-area home with a backup: a sag or settled joint is on the list, so a camera check after clearing is worth discussing.",
      "Older central Rockwall home with repeat clogs: roots and aging pipe move to the top of the list.",
      "Have the build year and pipe material ready; they decide what the provider brings."
    ],
    providerTitle: "What a Rockwall provider may check first",
    providerItems: [
      "The outdoor cleanout — main lines are usually cleared from there, then camera-checked to see why they blocked.",
      "Pipe material under sinks and at the water heater, to confirm the home's era.",
      "Whether the problem affects one fixture or the whole house.",
      "The main shutoff, so it is known to close before a freeze."
    ],
    safetyTitle: "When to treat it as urgent in Rockwall",
    safetyItems: [
      "Sewage in living areas, tubs or showers — stop water use first.",
      "Water you cannot shut off, or water near electrics.",
      "A burst pipe in a freeze: main off first, then call.",
      "No usable toilet in the house."
    ],
    preventionTitle: "Rockwall-specific prevention notes",
    preventionItems: [
      "Keep the outdoor cleanout accessible; it is where main-line work usually starts.",
      "Label shutoffs and photograph the water heater label for the next call.",
      "Disconnect hoses and insulate outdoor faucets before a hard freeze."
    ],
    extraFaqs: [
      {
        question: "What happens first in a Rockwall sewage backup?",
        answer:
          "Stop all water use and keep people and pets away from the sewage. The provider usually clears the main line through the outdoor cleanout, then runs a camera to see why it blocked: roots and old pipe are more likely in central Rockwall, a sag or settled joint in newer homes. Cleaning up the sewage itself is usually a separate job — confirm scope and pricing with the provider."
      },
      {
        question: "Does it matter which part of Rockwall I am in when I call?",
        answer:
          "It helps. A newer master-planned home near Lake Ray Hubbard and an older house near downtown fail in different ways, and the provider brings different parts. Mention the year your home was built, the pipe you can see under a sink, and whether the problem is a leak or a backup."
      }
    ]
  },
  wylie: {
    decisionTitle: "Wylie plumbing emergency: hard water and two housing eras",
    decisionIntro:
      "Wylie is a fast-growing Collin County suburb split between older 1980s-90s homes and newer development near Lake Lavon. Water here runs about 10-14 grains per gallon of hardness, which shows up in water heaters and fixtures: minerals settle in tank bottoms, heaters pop and rumble, and tankless units need descaling. Newer homes near the lake mostly have PEX, which is quick to splice; older homes may still have copper or galvanized lines, where one break can mean more weak spots nearby.",
    decisionItems: [
      "Pipe break in a newer Lake Lavon-area home: shut the main, photograph the pipe, and say it is PEX if you can see red, blue or white plastic.",
      "Break in an older copper or galvanized line: ask about the condition of the surrounding run, not just the break.",
      "Water heater popping and rumbling usually means sediment from hard water; a tank leaking from the bottom has usually reached the end of its life.",
      "Have the part of town, pipe material and heater age ready when you call."
    ],
    providerTitle: "What a Wylie provider may check first",
    providerItems: [
      "Pipe material under a sink and at the water heater, to confirm the home's era.",
      "Water heater age, sediment signs and whether the leak is from the tank bottom or a fitting.",
      "Whether low pressure is one fixture or the whole house — hard-water scale narrows fixture supplies first.",
      "The main shutoff valve, before the next freeze."
    ],
    safetyTitle: "When to treat it as urgent in Wylie",
    safetyItems: [
      "Water you cannot shut off, or water near outlets and panels.",
      "Sewage backing up into tubs, showers or floor drains.",
      "A water heater leaking from the bottom — shut off water and power or gas if safe.",
      "No usable toilet in the house."
    ],
    preventionTitle: "Wylie-specific prevention notes",
    preventionItems: [
      "Drain a few gallons from a tank water heater once a year; at 10-14 grains per gallon, sediment builds fast.",
      "Tankless units in Wylie need regular descaling for the same reason.",
      "Insulate outdoor faucets and disconnect hoses before a hard freeze."
    ],
    extraFaqs: [
      {
        question: "Why do water heaters wear out faster in Wylie?",
        answer:
          "Hard water. At about 10-14 grains per gallon, minerals settle in the bottom of a tank water heater, which makes popping noises and shortens its life. Draining a few gallons from the tank once a year helps, and tankless units need descaling. A tank leaking from the bottom has usually reached the end of its life — shut it off and request help."
      },
      {
        question: "What will a Wylie provider need to know about a pipe break?",
        answer:
          "Which part of town you are in and what the pipe is made of. Newer homes near Lake Lavon mostly have PEX, which is quick to splice. Older 1980s-90s homes may still have copper or galvanized lines, where one break can mean more weak spots nearby. Shut off the main, take a photo of the pipe, and confirm pricing and licensing with the provider you are matched with."
      }
    ]
  }
};
