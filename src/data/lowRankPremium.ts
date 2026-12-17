import type { FAQ } from "@/data/faqs";

// Low-rank premium upgrade (16 Dec 2026): lane3 depth + FAQ for the 5 owning
// pages, lane4 contextual interlinks (32 + 1 lane5 blog CTA link).
// PlumbingHands is a referral service connecting homeowners with independent
// local providers; no credential claim, no prices in this copy.
export type DepthSegment = { text: string; href?: string };
export type DepthSection = { heading: string | null; paragraphs: DepthSegment[][] };
export type LowRankDepth = { title: string; sections: DepthSection[] };
export type ContextualLink = { prefix: string; anchor: string; href: string };

export const lowRankDepth: Record<string, LowRankDepth> = {
  "/services/24-hour-emergency-plumber": {
    "title": "What counts as a plumbing emergency in a DFW home — and what can wait until morning",
    "sections": [
      {
        "heading": null,
        "paragraphs": [
          [
            {
              "text": "Not every leak needs a 2 a.m. call, and knowing the difference saves you from paying after-hours rates for a problem that would have held safely until daylight. Call right away if water is actively spreading across a floor, if sewage is backing up into a tub or floor drain, if you smell gas near a water heater, or if a pipe has burst and the shutoff will not stop the flow. Those four situations get worse by the minute in a Texas slab home, because water that gets under flooring or into wall cavities in our humidity starts damaging baseboards, laminate and drywall long before it dries on its own."
            }
          ],
          [
            {
              "text": "A slow drip under a kitchen sink, a running toilet you can shut off at the angle stop, or a single clogged bathroom sink with other fixtures draining normally can usually wait for a daytime appointment. Put a bucket under the drip, turn off the fixture valve, and take a photo of the problem area — that photo helps the provider who takes your job arrive with the right parts instead of making a second trip across town."
            }
          ]
        ]
      },
      {
        "heading": "The first ten minutes matter more than the repair",
        "paragraphs": [
          [
            {
              "text": "Before anyone arrives, find your main water shutoff. In most Dallas–Fort Worth homes it sits in a meter box near the street or on an exterior wall near a hose bib, and in newer Frisco, Plano and McKinney builds it is sometimes in the garage. Turn it clockwise, open a tub faucet to drain pressure, and move rugs, boxes and electronics off the floor. If water is near outlets or a breaker panel, stay out of the standing water and switch off power to that area if you can do so dry-handed. For a sewer backup, stop running water entirely — every flush and every load of laundry adds to what is already coming back up through the lowest drain in the house."
            }
          ]
        ]
      },
      {
        "heading": "Why DFW emergencies cluster around freezes and storms",
        "paragraphs": [
          [
            {
              "text": "Our worst call volume follows hard freezes and heavy spring rain. Pipes in exterior walls and uninsulated attic runs — common in older Dallas and Fort Worth housing stock — can split during a freeze and only reveal themselves at thaw, when ice that was plugging the break melts and water pours through a ceiling. After storms, saturated expansive clay soil shifts, and that movement stresses buried lines and slab penetrations. PlumbingHands connects you with an independent local provider who covers your part of the metroplex, so tell the dispatcher your city and nearest cross streets; a provider already working in Garland is a faster match for a Garland emergency than one finishing a job in Keller."
            }
          ]
        ]
      },
      {
        "heading": "What drives the cost of an after-hours visit",
        "paragraphs": [
          [
            {
              "text": "No honest quote exists before someone sees the problem, but the drivers are consistent: time of day and day of week, how much water damage control is needed before repair can start, whether the failed part is a standard valve or a specialty fitting, and whether access means cutting drywall, entering an attic in summer heat, or digging. Ask for the scope in writing before work begins, and ask what is included — diagnosis only, or diagnosis plus the repair itself. For background on how those drivers stack up locally, read our "
            },
            {
              "text": "DFW emergency plumbing costs guide",
              "href": "/guides/dfw-emergency-plumbing-costs"
            },
            {
              "text": ". If the emergency is a burst line, start with "
            },
            {
              "text": "burst pipe emergency help",
              "href": "/services/burst-pipe-emergency"
            },
            {
              "text": "; if sewage is involved, see "
            },
            {
              "text": "sewer backup help",
              "href": "/services/sewer-backup-help"
            },
            {
              "text": " and "
            },
            {
              "text": "main sewer line clog",
              "href": "/services/main-sewer-line-clog"
            },
            {
              "text": "."
            }
          ]
        ]
      }
    ]
  },
  "/services/water-heater-emergency": {
    "title": "A leaking or dead water heater in Texas heat: what to do first",
    "sections": [
      {
        "heading": null,
        "paragraphs": [
          [
            {
              "text": "Water heaters fail in two ways that feel very different. One morning there is simply no hot water — annoying, rarely destructive. The other is water on the floor, and that one deserves immediate action, especially in the many DFW homes where the heater sits in an attic, an upstairs closet or a garage corner above stored belongings. An attic unit that lets go can send a full tank of water through a ceiling before anyone notices, which is why a working drain pan with a clear drain line matters so much in homes across Plano, Allen and Flower Mound where attic installs are common."
            }
          ],
          [
            {
              "text": "Start by shutting off the cold-water inlet valve on top of the tank — usually a handle or lever on the right-hand pipe as you face the unit. If it is a gas heater and you smell gas, do not touch switches or try to relight anything; leave the area and call your gas utility from outside. If it is electric and water is pooling near the unit, switch off its breaker before stepping into the water. Then open a hot-water faucet somewhere in the house to relieve pressure, and note where the water is coming from: the tank body, the temperature-and-pressure relief valve discharge pipe, a fitting on top, or the drain valve at the bottom. That single observation tells the responding provider whether this is likely a parts repair or a replacement conversation."
            }
          ]
        ]
      },
      {
        "heading": "Repair or replace: the age and condition test",
        "paragraphs": [
          [
            {
              "text": "A failed heating element, thermostat, igniter or thermocouple on a younger tank is often a sensible repair. A tank that is leaking from its body is not repairable — the steel vessel itself has corroded through, and no patch changes that. Age is the other deciding factor: in North Texas, hard water accelerates sediment build-up and anode-rod consumption, so tanks here frequently reach the end of their useful life sooner than the same model in a soft-water region. Check the data plate for the manufacture date before you decide; our "
            },
            {
              "text": "water heater age lookup",
              "href": "/tools/water-heater-age-lookup"
            },
            {
              "text": " decodes the serial number, and the "
            },
            {
              "text": "repair-or-replace calculator",
              "href": "/tools/water-heater-repair-or-replace-calculator"
            },
            {
              "text": " walks through the trade-off. Background reading: "
            },
            {
              "text": "how long water heaters last in DFW",
              "href": "/guides/dfw-water-heater-lifespan"
            },
            {
              "text": "."
            }
          ]
        ]
      },
      {
        "heading": "What drives the cost when a heater fails",
        "paragraphs": [
          [
            {
              "text": "The drivers are the type and size of unit (gas, electric or tankless; gallons; venting arrangement), where it sits — a garage swap is straightforward, an attic swap means hauling a heavy tank up stairs or through a ceiling hatch — code-related updates such as expansion tanks, drain pans and seismic strapping where required, and disposal of the old unit. After-hours timing adds its own premium, which is why a no-hot-water call on a tank that is not leaking can often wait for a daytime slot without harm. If hot water is out but nothing is leaking, "
            },
            {
              "text": "water heater not heating",
              "href": "/services/water-heater-not-heating"
            },
            {
              "text": " covers the common causes; tankless owners should see "
            },
            {
              "text": "tankless water heater repair",
              "href": "/services/tankless-water-heater-repair"
            },
            {
              "text": ". PlumbingHands connects you with an independent local provider; confirm the full scope, including pan, fittings and haul-away, before authorising the job."
            }
          ]
        ]
      }
    ]
  },
  "/services/sewer-line-repair": {
    "title": "Trenchless sewer repair in DFW: when it works, when digging is still the honest answer",
    "sections": [
      {
        "heading": null,
        "paragraphs": [
          [
            {
              "text": "A failing sewer line used to mean a trench across the yard, a torn-up driveway, and weeks of putting landscaping back together. Trenchless methods changed that for many homes — but not all of them, and the difference matters in Dallas–Fort Worth, where expansive clay soil, mature live oaks and post-war cast-iron lines create failure patterns that no single method fixes."
            }
          ],
          [
            {
              "text": "The two main trenchless approaches are pipe lining and pipe bursting. Lining inserts a resin-coated sleeve into the existing pipe and cures it in place, creating a new pipe inside the old one; it suits lines that are cracked, root-intruded at joints, or lightly corroded but still holding their shape and slope. Bursting pulls a new pipe through while fracturing the old one outward; it suits lines that are badly deteriorated but still have a clear path to pull through, and it can even upsize the line. Both need access pits at each end, and both depend on a camera inspection first — nobody can responsibly recommend either method without seeing the inside of your line."
            }
          ]
        ]
      },
      {
        "heading": "When trenchless is the wrong tool",
        "paragraphs": [
          [
            {
              "text": "A bellied line — a section that has sagged and holds standing water and waste — cannot be fixed by lining, because the liner faithfully copies the sag. A fully collapsed section, a line with a severe offset at a joint, or a pipe that has lost its slope because clay soil heaved it will usually need excavation, at least for the damaged stretch. Older homes in East Dallas, Oak Cliff and parts of Fort Worth often have cast iron that has channelled along the bottom from decades of corrosion; sometimes that line can be lined, sometimes the bottom is simply gone. The camera footage decides, and you are entitled to see it and keep a copy before you approve anything."
            }
          ]
        ]
      },
      {
        "heading": "Roots, clay and the DFW pattern",
        "paragraphs": [
          [
            {
              "text": "Our "
            },
            {
              "text": "DFW sewer root intrusion guide",
              "href": "/guides/dfw-sewer-root-intrusion"
            },
            {
              "text": " explains why roots find sewer joints so reliably here: clay soil shrinks in drought, joints open a hair, and roots follow moisture. If backups keep returning after clearing, the problem is structural, not a one-off clog — compare the symptoms on "
            },
            {
              "text": "main sewer line clog",
              "href": "/services/main-sewer-line-clog"
            },
            {
              "text": " and "
            },
            {
              "text": "sewer backup help",
              "href": "/services/sewer-backup-help"
            },
            {
              "text": ". Hydro-jetting can clear roots and scale before a lining job, which is why "
            },
            {
              "text": "hydro-jetting",
              "href": "/services/hydro-jetting"
            },
            {
              "text": " often appears in the same quote."
            }
          ]
        ]
      },
      {
        "heading": "What drives the cost of sewer line repair",
        "paragraphs": [
          [
            {
              "text": "Length and depth of the line, how much of it is damaged, whether the run passes under a driveway, patio, pool deck or mature tree, the method chosen, permits and inspection requirements in your city, and surface restoration afterwards. Trenchless work often costs more per foot than open digging in an empty yard and less once concrete replacement and landscaping are counted — which is why the only useful comparison is two written scopes for your specific line. Our "
            },
            {
              "text": "sewer line repair cost calculator",
              "href": "/tools/sewer-line-repair-cost-calculator"
            },
            {
              "text": " and "
            },
            {
              "text": "trenchless sewer repair cost guide",
              "href": "/cost-guides/sewer-line-repair-trenchless-cost"
            },
            {
              "text": " break down those drivers. PlumbingHands connects homeowners with independent local providers; ask each one what the camera showed, which method they recommend and why, and what warranty covers roots and workmanship."
            }
          ]
        ]
      }
    ]
  },
  "/services/slab-leak-repair": {
    "title": "Slab leaks in North Texas: why they happen here more than almost anywhere",
    "sections": [
      {
        "heading": null,
        "paragraphs": [
          [
            {
              "text": "Most DFW homes sit on a concrete slab foundation, with water lines running beneath or through that slab. Our expansive clay soil swells when wet and shrinks hard in drought, and that seasonal movement flexes buried copper lines year after year. Add hard water pitting the pipe from inside, and eventually a pinhole opens under the foundation. The leak then washes soil out from beneath the slab, which can crack flooring, stick doors, and in neglected cases contribute to foundation movement — the same soil behaviour that keeps foundation repair companies busy from Arlington to Rockwall."
            }
          ],
          [
            {
              "text": "Early signs are easy to miss: a water bill that jumps without a change in habits, a warm spot on the floor where a hot line is leaking, the sound of running water when everything is off, damp carpet or curling laminate along a wall, and a meter that keeps moving with all fixtures closed. Our "
            },
            {
              "text": "DFW slab leaks guide",
              "href": "/guides/dfw-slab-leaks"
            },
            {
              "text": " walks through each sign and the meter test you can do yourself in five minutes."
            }
          ]
        ]
      },
      {
        "heading": "Detection before demolition",
        "paragraphs": [
          [
            {
              "text": "Good slab work starts with locating, not breaking. Providers use acoustic listening equipment, pressure testing to isolate hot versus cold lines, and sometimes thermal imaging to narrow the leak to a small area before any concrete is opened. That precision is the difference between one neat access hole and a jackhammer tour of your kitchen. Ask how the leak will be located, whether the detection fee is separate from the repair, and whether you will be shown the failed section of pipe afterwards."
            }
          ]
        ]
      },
      {
        "heading": "Spot repair, reroute or repipe: choosing the fix",
        "paragraphs": [
          [
            {
              "text": "A single pinhole in otherwise sound pipe can be spot-repaired through a small slab opening. When the leak is in a line that is hard to reach, or when the pipe shows widespread pitting, rerouting the line overhead through walls or attic — abandoning the buried section — is often the better long-term answer, even though it sounds drastic. Multiple leaks in a short period usually mean the buried system is at end of life, and a full "
            },
            {
              "text": "whole-house repipe",
              "href": "/services/whole-house-repiping"
            },
            {
              "text": " ends the cycle of paying for one emergency at a time. Age matters: copper installed in the 1970s and 1980s housing booms across Garland, Mesquite and Irving is now well into the window where repeat slab leaks appear. For related symptoms above the slab, see "
            },
            {
              "text": "water leak repair",
              "href": "/services/water-leak-repair"
            },
            {
              "text": "."
            }
          ]
        ]
      },
      {
        "heading": "What drives the cost — and how to use the calculator honestly",
        "paragraphs": [
          [
            {
              "text": "Cost drivers are detection difficulty, whether the fix is a spot repair, a reroute or a repipe, how much concrete and flooring must be opened and restored, and whether the leaking line is hot or cold and how it is routed. Flooring is the silent variable: opening slab under tile or hardwood costs more to make whole than under carpet, and matching discontinued flooring is sometimes impossible, so ask what restoration is included and what is yours to arrange. The "
            },
            {
              "text": "slab leak repair cost calculator",
              "href": "/tools/slab-leak-repair-cost-calculator"
            },
            {
              "text": " is built around those drivers — use it to understand which choices move the number, then get written scopes from providers who have actually located your leak. PlumbingHands is a referral service connecting you with independent local providers; the provider who inspects your home sets the final scope and price."
            }
          ]
        ]
      }
    ]
  },
  "/cities/dallas/24-hour-emergency-plumber": {
    "title": "24 hour plumber in Dallas: what a night call actually involves",
    "sections": [
      {
        "heading": null,
        "paragraphs": [
          [
            {
              "text": "Dallas plumbing emergencies at night usually start the same three ways: a pipe that split during a freeze and reveals itself at thaw, a sewer line backing up into the lowest tub or floor drain, or a water heater leaking in a garage or attic closet. Older housing stock in Oak Cliff, East Dallas and parts of Lakewood still carries cast-iron drains and ageing copper supply lines, while newer slab homes toward Far North Dallas fail more often at water heaters, supply connectors and under-slab lines stressed by expansive clay soil. Knowing which pattern you have helps the provider who takes your job bring the right equipment the first time."
            }
          ],
          [
            {
              "text": "PlumbingHands is a referral service: it connects Dallas homeowners with independent local plumbing providers and does not perform the work itself. When you call 1-844-397-8298 at night, say your neighbourhood and nearest cross streets, whether water is still flowing, and whether you have shut off the main valve. A provider already finishing a job in Lake Highlands is a faster match for a Lake Highlands emergency than one across the metroplex, and accurate location detail is what makes that match possible."
            }
          ]
        ]
      },
      {
        "heading": "The first ten minutes in a Dallas home",
        "paragraphs": [
          [
            {
              "text": "Find the main shutoff before you need it. In most Dallas homes it sits in a meter box near the street or on an exterior wall near a hose bib; turn it clockwise, then open a tub faucet to drain pressure. Move rugs, boxes and electronics off a wet floor, and stay out of standing water near outlets or a breaker panel. For a sewer backup, stop running water entirely — every flush adds to what is coming back through the lowest drain. Take a photo of the problem area; it helps the responding provider judge whether this is a burst line, a "
            },
            {
              "text": "sewer backup",
              "href": "/services/sewer-backup-help"
            },
            {
              "text": " or a "
            },
            {
              "text": "water heater emergency",
              "href": "/services/water-heater-emergency"
            },
            {
              "text": " before arriving."
            }
          ]
        ]
      },
      {
        "heading": "What can wait until morning — and what drives after-hours cost",
        "paragraphs": [
          [
            {
              "text": "A slow drip under a sink you can bucket, a running toilet you can shut off at the angle stop, or one clogged sink with other fixtures draining normally can usually wait for a daytime appointment. Active spreading water, sewage indoors, a gas smell near a heater, or a burst pipe the shutoff will not stop cannot. After-hours cost is driven by time of night, how much water control is needed before repair can start, whether the failed part is standard or specialty, and whether access means cutting drywall or entering an attic. No honest figure exists before someone sees the problem, so ask for the scope in writing and what the visit includes before authorising work. For the metroplex-wide picture, see "
            },
            {
              "text": "emergency plumbing help across Dallas-Fort Worth",
              "href": "/services/24-hour-emergency-plumber"
            },
            {
              "text": " and our "
            },
            {
              "text": "DFW emergency plumbing costs guide",
              "href": "/guides/dfw-emergency-plumbing-costs"
            },
            {
              "text": "."
            }
          ]
        ]
      }
    ]
  },
  "/cities/austin/24-hour-emergency-plumber": {
    "title": "24 hour plumber in Austin: what a night emergency looks like from Hyde Park to Circle C",
    "sections": [
      {
        "heading": null,
        "paragraphs": [
          [
            {
              "text": "An Austin plumbing emergency rarely arrives politely. In older central neighbourhoods such as Hyde Park, Travis Heights and North Loop, galvanised supply lines and cast-iron drains installed decades ago can finally give way at a joint,. In newer slab neighbourhoods toward Circle C, Mueller and far south Austin, the failures look different: a water-heater connector lets go in a garage closet, an attic line splits after a hard freeze, or expansive soil movement stresses a buried line until the meter keeps turning with every fixture closed."
            }
          ],
          [
            {
              "text": "PlumbingHands is a referral service, not the crew that turns the wrench. It connects Austin homeowners with independent local providers who offer emergency plumbing services, so the detail you give at the start matters. Say your neighbourhood and nearest cross streets, whether water is still flowing, and whether the main shutoff is closed. Accurate location detail makes a faster same day plumber match possible."
            }
          ]
        ]
      },
      {
        "heading": "The first ten minutes in an Austin home",
        "paragraphs": [
          [
            {
              "text": "Find the main shutoff before you need it. Many Austin homes have it in a meter box near the street, others on an exterior wall near a hose bib. Turn it clockwise, open a tub faucet to drain pressure, and move rugs, boxes and electronics off a wet floor. Stay out of standing water near outlets or a breaker panel. For a sewer backup, stop running water entirely, because every flush adds to what is returning through the lowest tub or shower drain. If the split line is the problem, start with "
            },
            {
              "text": "burst pipe emergency help",
              "href": "/services/burst-pipe-emergency"
            },
            {
              "text": "."
            }
          ]
        ]
      },
      {
        "heading": "Austin patterns: hard water, live oaks and freeze-thaw",
        "paragraphs": [
          [
            {
              "text": "Austin hard water scales water heaters, valves and fittings, shortening tank and anode-rod life. If a heater is leaking, check its data plate before deciding between repair and replacement; our "
            },
            {
              "text": "water heater age lookup",
              "href": "/tools/water-heater-age-lookup"
            },
            {
              "text": " decodes the serial number. Mature live oak roots also invade sewer joints, so repeated backups often mean structural drain damage. Winter adds a third pattern. Pipes in exterior walls, garages and uninsulated attic runs can split during a freeze and only reveal themselves at thaw, when melting ice stops plugging the break."
            }
          ]
        ]
      },
      {
        "heading": "What can wait, and what an after-hours visit involves",
        "paragraphs": [
          [
            {
              "text": "A slow drip you can bucket, a running toilet you can shut off at the angle stop, or one clogged sink while other fixtures drain normally can usually wait for daylight. Actively spreading water, sewage indoors, a gas smell near a water heater, or a burst line the shutoff will not stop cannot wait. Cost is driven by time of night, water control needed, standard versus specialty parts, and drywall or attic access. No honest figure exists before someone sees the problem, so ask for the scope in writing and what the visit includes. For background, read our "
            },
            {
              "text": "DFW emergency plumbing costs guide",
              "href": "/guides/dfw-emergency-plumbing-costs"
            },
            {
              "text": ", and before hiring anyone, see "
            },
            {
              "text": "how to verify a Texas plumber's license",
              "href": "/blog/how-to-verify-a-texas-plumbers-license"
            },
            {
              "text": ". For the statewide service picture, see "
            },
            {
              "text": "24 hour plumber help across Texas",
              "href": "/services/24-hour-emergency-plumber"
            },
            {
              "text": "."
            }
          ]
        ]
      }
    ]
  },
  "/services/burst-pipe-emergency": {
    "title": "Burst pipe in a Texas home: stop the water first, then work out why it split",
    "sections": [
      {
        "heading": null,
        "paragraphs": [
          [
            {
              "text": "A burst pipe announces itself with sound before sight: rushing water inside a wall, a ceiling stain spreading in real time, or a meter spinning while nothing is running. In Texas homes the causes repeat. A freeze splits a line in an exterior wall, garage or uninsulated attic run, and the break only pours at thaw. Copper under a slab, flexed for years by expansive clay that swells when wet and shrinks in drought, finally opens at a pinhole. Hard water pits pipe from inside. Knowing the pattern decides whether the fix is a short pipe section, a reroute, or replacing ageing lines."
            }
          ],
          [
            {
              "text": "PlumbingHands is a referral service connecting homeowners with independent local providers who handle emergency plumbing; it does not perform the repair itself. Say whether the shutoff is closed and where water is showing; that helps match a same day plumber with the right equipment."
            }
          ]
        ]
      },
      {
        "heading": "The first ten minutes decide the damage bill",
        "paragraphs": [
          [
            {
              "text": "Shut off the main water valve first, before moving furniture or calling anyone. In many Texas homes it sits in a meter box near the street or on an exterior wall near a hose bib. Turn it clockwise, then open a tub faucet to drain remaining pressure. If water is near outlets, a breaker panel or a water heater, stay out of standing water and switch off power to that area only if you can do so dry-handed. Then move rugs, boxes and electronics, photograph the damage for insurance before cleanup, and note when you first noticed it. If you need broader help tonight, see "
            },
            {
              "text": "24 hour plumber help",
              "href": "/services/24-hour-emergency-plumber"
            },
            {
              "text": " and "
            },
            {
              "text": "emergency plumbing services across Texas",
              "href": "/services/24-hour-emergency-plumber"
            },
            {
              "text": "."
            }
          ]
        ]
      },
      {
        "heading": "Slab, attic and wall: where the break sits changes the repair",
        "paragraphs": [
          [
            {
              "text": "An attic break soaks insulation and ceiling drywall before it shows; a wall break soaks studs quietly; an under-slab break may show only as a warm floor spot or a jumped water bill. Providers locate slab leaks with listening equipment and pressure testing before opening concrete. If the failed line is a water heater connector or the tank itself is leaking, check the tank age with our "
            },
            {
              "text": "water heater age lookup",
              "href": "/tools/water-heater-age-lookup"
            },
            {
              "text": " before approving a replacement. Before anyone cuts or digs, read "
            },
            {
              "text": "how to verify a Texas plumber's license",
              "href": "/blog/how-to-verify-a-texas-plumbers-license"
            },
            {
              "text": " and ask for the scope in writing."
            }
          ]
        ]
      },
      {
        "heading": "What drives cost, and preventing the next split",
        "paragraphs": [
          [
            {
              "text": "No honest figure exists before the break is located. Cost drivers are access, pipe material, whether the repair is a spot fix or a reroute of a failing buried line, how much drywall, flooring or concrete must be opened and restored, and after-hours timing. Our "
            },
            {
              "text": "DFW emergency plumbing costs guide",
              "href": "/guides/dfw-emergency-plumbing-costs"
            },
            {
              "text": " explains how those drivers stack up. Prevention works: insulate exposed lines, drain garden hoses before a freeze, replace ageing supply connectors, and know your shutoff before winter."
            }
          ]
        ]
      }
    ]
  },
  "/cities/houston/24-hour-emergency-plumber": {
    "title": "24 hour plumber in Houston: bayou rain, gumbo clay and the failures they cause",
    "sections": [
      {
        "heading": null,
        "paragraphs": [
          [
            {
              "text": "Houston plumbing emergencies follow Houston weather. Heavy rain saturates the gumbo clay, storm drains and bayous run high, and sewer lines that coped all year suddenly back up into the lowest tub or floor drain. A hard freeze does the opposite damage: pipes in attic runs, exterior walls and garages split quietly, then pour at thaw. In older neighbourhoods such as the Heights, Bellaire and parts of Memorial, cast-iron drains and ageing copper are common. In slab subdivisions toward Katy, Cypress and Pearland, under-slab lines stressed by soil movement and attic water heaters are the repeat offenders."
            }
          ],
          [
            {
              "text": "PlumbingHands is a referral service: it connects Houston homeowners with independent local providers offering emergency plumbing services and does not do the work itself. Give your neighbourhood, nearest cross streets, whether water is still flowing, and whether the main shutoff is closed. Houston distances punish vague addresses; accurate detail makes a same day plumber match realistic."
            }
          ]
        ]
      },
      {
        "heading": "The first ten minutes in a Houston home",
        "paragraphs": [
          [
            {
              "text": "Shut off the main water valve if clean water is actively flowing. It is often in a meter box near the street or on an exterior wall near a hose bib; turn it clockwise and open a tub faucet to drain pressure. If sewage is backing up instead, stop running water entirely: every flush, shower and laundry load adds to what returns through the lowest drain. Photograph affected rooms before cleanup. If a line has split, start with "
            },
            {
              "text": "burst pipe emergency help",
              "href": "/services/burst-pipe-emergency"
            },
            {
              "text": ". If the leak is at a water heater, note whether water comes from the tank body, a top fitting or the relief-valve discharge pipe, and check the tank age with our "
            },
            {
              "text": "water heater age lookup",
              "href": "/tools/water-heater-age-lookup"
            },
            {
              "text": "."
            }
          ]
        ]
      },
      {
        "heading": "Humidity, clay and why small leaks grow fast here",
        "paragraphs": [
          [
            {
              "text": "Houston humidity keeps hidden leaks wet, swelling baseboards and inviting mould. Expansive clay swells in wet months, shrinks in drought, and flexes buried lines until a joint or pinhole opens. Warning signs include a water bill that jumps, a warm spot on the floor, damp carpet along a wall, or a meter that moves with every fixture closed. An emergency plumber can test whether the loss is on the hot or cold side and locate it before anyone opens concrete or drywall. Before hiring, see "
            },
            {
              "text": "how to verify a Texas plumber's license",
              "href": "/blog/how-to-verify-a-texas-plumbers-license"
            },
            {
              "text": "."
            }
          ]
        ]
      },
      {
        "heading": "What can wait until morning, and what drives cost",
        "paragraphs": [
          [
            {
              "text": "A bucketable drip, a running toilet shut off at its angle stop, or one slow sink while other fixtures drain normally can usually wait for daylight. Spreading water, indoor sewage, a gas smell near a heater, or a burst line that will not stop cannot. After-hours cost is driven by time of night, water control, parts, and drywall, attic or slab access. No honest figure exists before inspection, so ask for the written scope and what the visit includes. Read our "
            },
            {
              "text": "DFW emergency plumbing costs guide",
              "href": "/guides/dfw-emergency-plumbing-costs"
            },
            {
              "text": " for how those drivers combine, and see "
            },
            {
              "text": "emergency plumbing help across Texas",
              "href": "/services/24-hour-emergency-plumber"
            },
            {
              "text": " for the wider service picture."
            }
          ]
        ]
      }
    ]
  },
  "/cities/fort-worth/24-hour-emergency-plumber": {
    "title": "24 hour plumber in Fort Worth: older pier-and-beam streets, new slab suburbs, same clay",
    "sections": [
      {
        "heading": null,
        "paragraphs": [
          [
            {
              "text": "Fort Worth has two plumbing cities inside one. In Fairmount, Arlington Heights, Ridglea and other older streets, pier-and-beam homes hide ageing galvanised lines and cast-iron drains under floors, and a slow leak can rot joists long before it stains a ceiling. Toward Alliance, north Fort Worth and the newer subdivisions, slab homes fail differently: attic water heaters, supply connectors and under-slab lines flexed by expansive clay. The clay is the constant, swelling after rain and shrinking in drought until buried joints open."
            }
          ],
          [
            {
              "text": "PlumbingHands is a referral service connecting Fort Worth homeowners with independent local providers who offer emergency plumbing services; it does not perform the work itself. Say your neighbourhood and nearest cross streets, whether water is still flowing, and whether the shutoff is closed. For the city overview, see our "
            },
            {
              "text": "Fort Worth plumbing page",
              "href": "/cities/fort-worth"
            },
            {
              "text": "."
            }
          ]
        ]
      },
      {
        "heading": "The first ten minutes, from meter box to crawl space",
        "paragraphs": [
          [
            {
              "text": "If clean water is flowing where it should not, close the main shutoff. In many Fort Worth homes it sits in a meter box near the street or on an exterior wall near a hose bib; turn it clockwise, then open a tub faucet to drain pressure. Photograph what you can see from the crawl-space opening instead of crawling under a wet house. For a sewer backup, stop using water entirely, because every flush returns through the lowest tub or floor drain. If a pipe has split after a freeze, start with "
            },
            {
              "text": "burst pipe emergency help",
              "href": "/services/burst-pipe-emergency"
            },
            {
              "text": ". If a water heater is leaking, note whether water comes from the tank body or a fitting, and check its age with our "
            },
            {
              "text": "water heater age lookup",
              "href": "/tools/water-heater-age-lookup"
            },
            {
              "text": "."
            }
          ]
        ]
      },
      {
        "heading": "Freeze-thaw, roots and the Fort Worth call pattern",
        "paragraphs": [
          [
            {
              "text": "Emergency plumbing calls here spike at thaw, not always on the coldest night: ice plugs a split line in an exterior wall or attic run, then melts and releases the full flow through a ceiling. Mature trees in older neighbourhoods send roots into sewer joints, so repeated backups usually signal a structural drain problem, not a one-off clog. Hard water scales water heaters and valves, shortening tank life. Ask a same day plumber what caused it and whether neighbouring pipe may follow; second splits after freezes are common. Before hiring anyone, read "
            },
            {
              "text": "how to verify a Texas plumber's license",
              "href": "/blog/how-to-verify-a-texas-plumbers-license"
            },
            {
              "text": "."
            }
          ]
        ]
      },
      {
        "heading": "What can wait, and what an after-hours visit involves",
        "paragraphs": [
          [
            {
              "text": "A slow drip you can bucket, a running toilet shut off at the angle stop, or one clogged sink with other fixtures draining normally can usually wait for morning. Spreading water, indoor sewage, a gas smell near a heater, or a burst line the shutoff will not stop needs an emergency plumber tonight. Cost is driven by time of night, water control, parts, and drywall, attic, crawl-space or slab access. No honest figure exists before inspection, so ask for the scope in writing. Our "
            },
            {
              "text": "DFW emergency plumbing costs guide",
              "href": "/guides/dfw-emergency-plumbing-costs"
            },
            {
              "text": " explains those drivers, and "
            },
            {
              "text": "24 hour plumber help across Dallas-Fort Worth",
              "href": "/services/24-hour-emergency-plumber"
            },
            {
              "text": " covers the metroplex-wide picture."
            }
          ]
        ]
      }
    ]
  },
  "/cities/san-antonio/24-hour-emergency-plumber": {
    "title": "24 hour plumber in San Antonio: hard water, limestone ground and slab homes",
    "sections": [
      {
        "heading": null,
        "paragraphs": [
          [
            {
              "text": "San Antonio plumbing wears out in a recognisably local way. Very hard water scales water heaters, shower valves and supply fittings, so tanks and anode rods here often reach the end of their life sooner than the same equipment in a soft-water city. Older homes in King William, Monte Vista and parts of Alamo Heights still carry cast-iron drains and ageing supply lines, sometimes under pier-and-beam floors. Newer slab neighbourhoods toward Stone Oak, Alamo Ranch and the far northwest fail at attic water heaters, connectors and under-slab lines moved by soil that swells and shrinks with wet and dry seasons. Surface limestone can also slow digging."
            }
          ],
          [
            {
              "text": "PlumbingHands is a referral service: it connects San Antonio homeowners with independent local providers offering emergency plumbing services and does not do the repair itself. Give your neighbourhood, nearest cross streets, whether water is still flowing, and whether the main shutoff is closed. Accurate location detail makes a same day plumber match possible across a city this size."
            }
          ]
        ]
      },
      {
        "heading": "The first ten minutes in a San Antonio home",
        "paragraphs": [
          [
            {
              "text": "If clean water is actively flowing, close the main shutoff, often in a meter box near the street or on an exterior wall near a hose bib. Turn it clockwise, open a tub faucet to drain pressure, and move rugs, boxes and electronics off a wet floor. Stay out of standing water near outlets or a breaker panel. If sewage is backing up, stop running water entirely, because every flush adds to what returns through the lowest tub or shower drain. Photograph the failure before cleanup. A split line needs "
            },
            {
              "text": "burst pipe emergency help",
              "href": "/services/burst-pipe-emergency"
            },
            {
              "text": ". A leaking heater needs its age checked first with our "
            },
            {
              "text": "water heater age lookup",
              "href": "/tools/water-heater-age-lookup"
            },
            {
              "text": ", because a corroded tank body is a replacement, not a repair."
            }
          ]
        ]
      },
      {
        "heading": "Heat, drought and freeze: three seasons, three failures",
        "paragraphs": [
          [
            {
              "text": "Summer heat cooks attic lines and water-heater components, and a small attic leak can soak insulation and ceiling drywall before it shows. Drought shrinks soil away from buried lines and slab edges; the next heavy rain swells it back, flexing joints that were already tired. Winter freezes split pipes in exterior walls and garages, with the damage appearing at thaw. During a citywide freeze, providers queue by severity: uncontrolled water and sewage first. An emergency plumber should explain where you sit in that queue. Before hiring, see "
            },
            {
              "text": "how to verify a Texas plumber's license",
              "href": "/blog/how-to-verify-a-texas-plumbers-license"
            },
            {
              "text": "."
            }
          ]
        ]
      },
      {
        "heading": "What can wait until morning, and what drives cost",
        "paragraphs": [
          [
            {
              "text": "A bucketable drip, a running toilet shut off at its angle stop, or one slow sink while other fixtures drain normally can usually wait for daylight. Spreading water, indoor sewage, a gas smell near a heater, or a burst line that will not stop cannot. After-hours cost is driven by time of night, water control, parts, and access, with limestone digging adding time. No honest figure exists before inspection, so ask for the written scope. Read our "
            },
            {
              "text": "DFW emergency plumbing costs guide",
              "href": "/guides/dfw-emergency-plumbing-costs"
            },
            {
              "text": " for how drivers combine, and see "
            },
            {
              "text": "emergency plumbing help across Texas",
              "href": "/services/24-hour-emergency-plumber"
            },
            {
              "text": "."
            }
          ]
        ]
      }
    ]
  },
};

export const lowRankFaqs: Record<string, FAQ[]> = {
  "/services/24-hour-emergency-plumber": [
    {
      "question": "How fast can someone reach my home at night?",
      "answer": "It depends on your city, the hour, and how many freeze or storm calls are already queued. PlumbingHands is a referral service, so response time is set by the independent provider who accepts your job. Giving an accurate address, gate code and description of the problem removes the most common delays."
    },
    {
      "question": "Should I shut off the water before calling?",
      "answer": "Yes, if water is actively flowing where it should not be. Shutting the main valve stops the damage from growing while you wait, and it does not prevent diagnosis — the provider can repressurise the system in a controlled way to find the failure."
    },
    {
      "question": "Is a water heater leaking into the garage an emergency?",
      "answer": "A steady leak from the tank itself is urgent, because a weakened tank can fail suddenly and release its full volume. Shut off the cold-water inlet to the heater and see water heater emergency help. A drip from a drain valve or fitting is usually less urgent but still needs prompt attention."
    },
    {
      "question": "What should I have ready when I call?",
      "answer": "Your address, where the water is coming from, whether you have shut off the main valve, the age of the home if you know it, and any access issues such as a locked gate or a dog in the yard. Photos of the problem area help more than a long description.  ---"
    }
  ],
  "/services/water-heater-emergency": [
    {
      "question": "My relief valve is dripping. Is that an emergency?",
      "answer": "A slow drip usually means the valve is doing its job against excess pressure or temperature, or that it has weakened with age. It is not a burst-tank emergency, but it should be checked promptly — a valve that discharges heavily or continuously needs same-day attention, and never plug or cap the discharge pipe."
    },
    {
      "question": "Can I shower or run laundry with the heater shut off?",
      "answer": "Cold water still works, so toilets and cold taps are fine. Avoid running the dishwasher or washing machine on hot settings until the heater is repaired or replaced, and do not restore gas or power to a leaking tank."
    },
    {
      "question": "Why did my heater fail without warning?",
      "answer": "Tank corrosion is invisible from outside. Sediment from hard North Texas water insulates the bottom of the tank, makes the burner or element work harder, and hides rust until it breaks through. Annual flushing and anode-rod checks extend life, but no maintenance makes a tank last forever."
    },
    {
      "question": "Should I switch to tankless during an emergency replacement?",
      "answer": "Sometimes, but an emergency is a poor moment for a conversion that may need a larger gas line, new venting and condensate drainage. If you have wanted tankless for a while, ask the provider to price both paths; if you need hot water tonight, a like-for-like tank is usually the faster route back.  ---"
    }
  ],
  "/services/sewer-line-repair": [
    {
      "question": "How long does trenchless repair take?",
      "answer": "Many residential lining or bursting jobs finish within a day or two once permits and access pits are sorted, compared with several days for a full excavation and restoration. Depth, length and city inspection scheduling are the usual reasons a job runs longer."
    },
    {
      "question": "Will lining fix a line that keeps clogging with roots?",
      "answer": "If the pipe still holds its shape, a liner seals the joints roots were entering through, which addresses the cause rather than the symptom. Roots in the section between your home and the city main beyond the lined stretch, or in a branch line, can still cause trouble, so ask exactly which length the liner covers."
    },
    {
      "question": "Do I need a permit for sewer line repair in Dallas or Fort Worth?",
      "answer": "Sewer line replacement and most structural repairs require permits and inspection in DFW cities. The provider doing the work should pull the permit in their name and schedule the inspection; be cautious of any quote that treats permits as optional."
    },
    {
      "question": "What warning signs mean the line itself is failing?",
      "answer": "Backups affecting multiple fixtures, gurgling toilets when the washing machine drains, sewage odour in the yard, soggy patches over the line in dry weather, and clogs that return within months of clearing. One slow sink is a drain problem; the whole house misbehaving is a sewer problem.  ---"
    }
  ],
  "/services/slab-leak-repair": [
    {
      "question": "Can a slab leak wait a few weeks?",
      "answer": "It is risky. Even a small leak erodes soil under the slab continuously and keeps moisture against flooring and wall bases, where mould can establish in our climate. If you must wait, shut off water to the affected line if it can be isolated, and monitor the meter daily."
    },
    {
      "question": "Will my homeowners insurance cover a slab leak?",
      "answer": "Policies vary widely. Many cover the cost of accessing the leak and repairing resulting water damage but not the pipe repair itself; some exclude slab leaks entirely. Photograph everything, keep invoices itemised by detection, access, repair and restoration, and ask your insurer before authorising non-emergency work."
    },
    {
      "question": "Does a reroute leave dead pipe under my slab?",
      "answer": "Yes — the abandoned section is drained, capped and left in place, which is standard practice and harmless once it carries no water. The new line runs through walls or attic space where any future problem is visible and reachable instead of hidden under concrete."
    },
    {
      "question": "How do I know it is a slab leak and not a sewer problem?",
      "answer": "Slab leaks are pressurised clean-water lines: bills rise, floors feel warm or damp, and the meter moves with fixtures off. Sewer problems show as backups, odours and slow drains. If both sets of symptoms appear, say so when you call — it changes which provider and equipment get sent."
    }
  ],
  "/cities/dallas/24-hour-emergency-plumber": [
    {
      "question": "How fast can a 24 hour plumber reach my Dallas home at night?",
      "answer": "It depends on your part of Dallas, the hour, and how many freeze or storm calls are already queued. PlumbingHands is a referral service, so arrival time is set by the independent provider who accepts your job. Giving an accurate address, gate code and description of the problem removes the most common delays."
    },
    {
      "question": "Should I shut off the water before calling?",
      "answer": "Yes, if water is actively flowing where it should not be. Shutting the main valve stops damage from growing while you wait and does not prevent diagnosis — the provider can repressurise the system in a controlled way to find the failure."
    },
    {
      "question": "Is a sewer backup in Dallas a night emergency or a morning job?",
      "answer": "Sewage coming up through a tub, shower or floor drain is a night emergency: stop using water, keep people and pets away from the affected area, and call. A single slow sink with everything else draining normally can usually wait for daytime."
    },
    {
      "question": "What should I have ready when I call at night?",
      "answer": "Your address and nearest cross streets, where the water is coming from, whether the main valve is shut off, the age of the home if you know it, and any access issues such as a locked gate or a dog in the yard. A photo of the problem area helps more than a long description."
    }
  ],
  "/cities/austin/24-hour-emergency-plumber": [
    {
      "question": "How fast can a 24 hour plumber reach my Austin home at night?",
      "answer": "It depends on your part of Austin, the hour, and how many freeze or storm calls are already queued. PlumbingHands is a referral service, so arrival time is set by the independent provider who accepts your job. An accurate address, gate code and clear description remove the most common delays."
    },
    {
      "question": "Should I shut off the water before calling an emergency plumber?",
      "answer": "Yes, if clean water is actively flowing where it should not be. Closing the main valve stops damage growing while you wait and does not prevent diagnosis, because the provider can repressurise the system in a controlled way to find the failure."
    },
    {
      "question": "Is a sewer backup in an older Austin home a night emergency?",
      "answer": "Sewage coming up through a tub, shower or floor drain is a night emergency: stop using water, keep people and pets away, and call. In older streets with mature live oaks, repeated backups often point to roots in the sewer line rather than a single clog."
    },
    {
      "question": "Can a same day plumber fix a leaking water heater, or is it replacement?",
      "answer": "A failed valve, element or fitting on a younger tank is often repairable. A tank leaking from its body has corroded through and needs replacement. Checking the manufacture date first, and asking for both scopes in writing, keeps that decision honest."
    }
  ],
  "/services/burst-pipe-emergency": [
    {
      "question": "What is the first thing to do when a pipe bursts?",
      "answer": "Shut off the main water valve, then open a tub faucet to drain pressure. Only after the flow stops should you move belongings, photograph damage and call for emergency plumbing help. Stopping the source is what limits the damage."
    },
    {
      "question": "Why did my pipe burst after the freeze ended, not during it?",
      "answer": "Ice often plugs the split while temperatures stay below freezing. At thaw, the plug melts and full pressure returns to a pipe that is already cracked, so water pours through a wall or ceiling a day after the coldest night."
    },
    {
      "question": "Can a burst pipe under my slab be repaired without digging up the floor?",
      "answer": "Sometimes. Providers locate the leak with listening equipment and pressure testing, then choose between a small access opening for a spot repair and rerouting the line overhead to abandon the buried section. Widespread pitting usually favours reroute over repeated spot repairs."
    },
    {
      "question": "Will insurance cover a burst pipe?",
      "answer": "Policies vary. Many cover resulting water damage and access costs but not the pipe repair itself, and some treat slab leaks differently. Photograph everything before cleanup, note when you noticed it, and keep invoices itemised by detection, access, repair and restoration."
    }
  ],
  "/cities/houston/24-hour-emergency-plumber": [
    {
      "question": "How fast can a 24 hour plumber reach my Houston home?",
      "answer": "It depends on your part of Houston, the hour, and how many storm or freeze calls are queued ahead of you. PlumbingHands is a referral service, so timing is set by the independent provider who accepts the job. Accurate address and cross streets remove common delays."
    },
    {
      "question": "Sewage backed up during heavy rain. Is that an emergency?",
      "answer": "Yes. Stop running water, keep people and pets out of the affected area, and call for emergency plumbing help. Heavy rain can overwhelm sewer lines, but a backup that repeats in normal weather usually signals roots, a belly or a failing line that needs camera inspection."
    },
    {
      "question": "My water bill jumped but I see no leak. What should I do?",
      "answer": "Check whether the meter moves with every fixture closed. If it does, water is leaving somewhere, often under the slab or in a wall. In Houston humidity a hidden leak stays wet and damages flooring and baseboards, so book a same day plumber to test and locate it."
    },
    {
      "question": "What should I have ready when I call at night?",
      "answer": "Your address and cross streets, where the water or sewage is showing, whether the main shutoff is closed, the age of the home if known, and access details such as a gate code or dog in the yard. A photo of the problem helps more than a long description."
    }
  ],
  "/cities/fort-worth/24-hour-emergency-plumber": [
    {
      "question": "How fast can a 24 hour plumber reach my Fort Worth home?",
      "answer": "It depends on your neighbourhood, the hour, and how many freeze calls are queued. PlumbingHands is a referral service, so arrival is set by the independent provider who accepts your job. Cross streets and a clear description help match you with someone already nearby."
    },
    {
      "question": "I have a pier-and-beam home. Should I crawl under it at night?",
      "answer": "No. Wet crawl spaces can hide wiring and sharp debris. Close the main shutoff, photograph what you can see from the access opening, and let the emergency plumber inspect underneath with proper lighting and equipment."
    },
    {
      "question": "Why do Fort Worth pipes burst at thaw rather than during the freeze?",
      "answer": "Ice plugs the split while it stays cold. When temperatures recover, the plug melts and full pressure hits an already cracked pipe in an exterior wall or attic run, so the flood appears after the freeze seems over."
    },
    {
      "question": "Can a same day plumber tell me if more pipes are about to fail?",
      "answer": "A provider can inspect pipe of the same age and material near the break and flag obvious corrosion or freeze damage, but no one can guarantee hidden lines. Ask what caused this failure and whether neighbouring sections show the same wear before approving the scope."
    }
  ],
  "/cities/san-antonio/24-hour-emergency-plumber": [
    {
      "question": "How fast can a 24 hour plumber reach my San Antonio home?",
      "answer": "It depends on your part of the city, the hour, and how many freeze or storm calls are queued. PlumbingHands is a referral service, so arrival time is set by the independent provider who accepts your job. Accurate address and cross streets remove common delays."
    },
    {
      "question": "Why do water heaters seem to fail early in San Antonio?",
      "answer": "Very hard water builds sediment in the tank, insulates the bottom, makes the burner or element work harder and consumes the anode rod faster. Annual flushing helps, but a tank leaking from its body has corroded through and needs replacement, not a patch."
    },
    {
      "question": "Is a slow leak under my slab safe to leave for a few weeks?",
      "answer": "It is risky. A pressurised leak erodes soil under the slab continuously and keeps moisture against flooring and wall bases. If the meter moves with fixtures closed, arrange emergency plumbing help to locate it rather than waiting for visible damage."
    },
    {
      "question": "What should I have ready when I call an emergency plumber at night?",
      "answer": "Your address and cross streets, where water or sewage is showing, whether the main shutoff is closed, the age of the home and water heater if known, and access details such as a gate code. A clear photo of the failure helps the provider bring the right equipment."
    }
  ],
};

export const contextualInterlinks: Record<string, ContextualLink[]> = {
  "/services/burst-pipe-emergency": [
    {
      "prefix": "If this cannot wait, start with ",
      "anchor": "round-the-clock emergency plumber help in DFW",
      "href": "/services/24-hour-emergency-plumber"
    },
    {
      "prefix": "Homeowners in this situation also use ",
      "anchor": "what a slab leak repair may cost in DFW",
      "href": "/tools/slab-leak-repair-cost-calculator"
    }
  ],
  "/services/emergency-drain-cleaning": [
    {
      "prefix": "For the urgent version of this problem, see ",
      "anchor": "overnight plumber for a drain emergency that cannot wait",
      "href": "/services/24-hour-emergency-plumber"
    }
  ],
  "/services/main-sewer-line-clog": [
    {
      "prefix": "Related help worth reading before you call: ",
      "anchor": "24/7 emergency plumbing help across Dallas–Fort Worth",
      "href": "/services/24-hour-emergency-plumber"
    },
    {
      "prefix": "If this cannot wait, start with ",
      "anchor": "trenchless sewer lining costs compared with digging",
      "href": "/cost-guides/sewer-line-repair-trenchless-cost"
    }
  ],
  "/guides/dfw-burst-pipes": [
    {
      "prefix": "When timing matters more than price comparison, read about ",
      "anchor": "emergency plumber who can be reached day or night",
      "href": "/services/24-hour-emergency-plumber"
    }
  ],
  "/cost-guides/emergency-leak-repair-cost-dfw": [
    {
      "prefix": "A connected next step is ",
      "anchor": "after-hours emergency plumber connection",
      "href": "/services/24-hour-emergency-plumber"
    }
  ],
  "/cost-guides/drain-cleaning-cost-dfw": [
    {
      "prefix": "Before you approve any work, compare ",
      "anchor": "same-night emergency plumber help in DFW",
      "href": "/services/24-hour-emergency-plumber"
    }
  ],
  "/guides/dfw-emergency-plumbing-costs": [
    {
      "prefix": "Homeowners in this situation also use ",
      "anchor": "what a 24-hour emergency plumber visit involves",
      "href": "/services/24-hour-emergency-plumber"
    }
  ],
  "/cities/fort-worth": [
    {
      "prefix": "For the wider DFW picture, see ",
      "anchor": "DFW-wide 24-hour emergency plumber service",
      "href": "/services/24-hour-emergency-plumber"
    }
  ],
  "/services/water-heater-not-heating": [
    {
      "prefix": "If this cannot wait, start with ",
      "anchor": "emergency water heater help when there is no hot water",
      "href": "/services/water-heater-emergency"
    }
  ],
  "/services/tankless-water-heater-repair": [
    {
      "prefix": "For the urgent version of this problem, see ",
      "anchor": "urgent help for a leaking or failed water heater",
      "href": "/services/water-heater-emergency"
    }
  ],
  "/tools/water-heater-repair-or-replace-calculator": [
    {
      "prefix": "Related help worth reading before you call: ",
      "anchor": "leaking water heater emergency help in DFW",
      "href": "/services/water-heater-emergency"
    }
  ],
  "/tools/water-heater-age-lookup": [
    {
      "prefix": "When timing matters more than price comparison, read about ",
      "anchor": "when an ageing water heater becomes an emergency",
      "href": "/services/water-heater-emergency"
    }
  ],
  "/guides/dfw-water-heater-lifespan": [
    {
      "prefix": "A connected next step is ",
      "anchor": "warning signs a failing water heater needs urgent help",
      "href": "/services/water-heater-emergency"
    }
  ],
  "/cost-guides/water-heater-emergency-cost-guide": [
    {
      "prefix": "Before you approve any work, compare ",
      "anchor": "emergency water heater service options in DFW",
      "href": "/services/water-heater-emergency"
    }
  ],
  "/problems/water-heater-leaking-emergency": [
    {
      "prefix": "Homeowners in this situation also use ",
      "anchor": "water heater leaking emergency: who to call first",
      "href": "/services/water-heater-emergency"
    }
  ],
  "/problems/no-hot-water-emergency": [
    {
      "prefix": "For the wider DFW picture, see ",
      "anchor": "no-hot-water emergency help across Dallas–Fort Worth",
      "href": "/services/water-heater-emergency"
    }
  ],
  "/services/sewer-backup-help": [
    {
      "prefix": "For the urgent version of this problem, see ",
      "anchor": "no-dig sewer line repair pricing in DFW",
      "href": "/cost-guides/sewer-line-repair-trenchless-cost"
    }
  ],
  "/services/hydro-jetting": [
    {
      "prefix": "Related help worth reading before you call: ",
      "anchor": "when trenchless relining beats another jetting visit",
      "href": "/cost-guides/sewer-line-repair-trenchless-cost"
    }
  ],
  "/guides/dfw-sewer-root-intrusion": [
    {
      "prefix": "When timing matters more than price comparison, read about ",
      "anchor": "trenchless pipe lining cost for root-damaged sewers",
      "href": "/cost-guides/sewer-line-repair-trenchless-cost"
    }
  ],
  "/cost-guides/hydro-jetting-cost-dfw": [
    {
      "prefix": "A connected next step is ",
      "anchor": "compare jetting with trenchless sewer repair costs",
      "href": "/cost-guides/sewer-line-repair-trenchless-cost"
    }
  ],
  "/cost-guides/sewer-line-clog-cost-guide": [
    {
      "prefix": "Before you approve any work, compare ",
      "anchor": "how to read a sewer line repair quote line by line",
      "href": "/blog/sewer-line-repair-quote-dallas-fort-worth"
    }
  ],
  "/problems/main-sewer-line-signs": [
    {
      "prefix": "Homeowners in this situation also use ",
      "anchor": "getting a fair sewer repair quote in Dallas–Fort Worth",
      "href": "/blog/sewer-line-repair-quote-dallas-fort-worth"
    }
  ],
  "/blog/sewer-camera-inspection-cost-dallas-fort-worth-what-it-finds": [
    {
      "prefix": "For the wider DFW picture, see ",
      "anchor": "trenchless lining quote factors after a camera inspection",
      "href": "/blog/sewer-line-repair-quote-dallas-fort-worth"
    }
  ],
  "/services/water-leak-repair": [
    {
      "prefix": "If this cannot wait, start with ",
      "anchor": "estimate slab leak repair costs before you approve work",
      "href": "/tools/slab-leak-repair-cost-calculator"
    }
  ],
  "/services/whole-house-repiping": [
    {
      "prefix": "For the urgent version of this problem, see ",
      "anchor": "slab leak reroute vs relining cost calculator",
      "href": "/tools/slab-leak-repair-cost-calculator"
    }
  ],
  "/tools/dfw-leak-cost-calculator": [
    {
      "prefix": "Related help worth reading before you call: ",
      "anchor": "under-foundation leak repair cost estimate",
      "href": "/tools/slab-leak-repair-cost-calculator"
    }
  ],
  "/tools/repipe-cost-calculator": [
    {
      "prefix": "When timing matters more than price comparison, read about ",
      "anchor": "cost of repairing a leak under the slab",
      "href": "/tools/slab-leak-repair-cost-calculator"
    }
  ],
  "/cities/arlington": [
    {
      "prefix": "A connected next step is ",
      "anchor": "Arlington slab leak repair cost estimator",
      "href": "/tools/slab-leak-repair-cost-calculator"
    }
  ],
  "/cities/plano": [
    {
      "prefix": "Before you approve any work, compare ",
      "anchor": "Plano homeowners' slab leak cost calculator",
      "href": "/tools/slab-leak-repair-cost-calculator"
    }
  ],
  "/cities/plano/burst-pipe-emergency": [
    {
      "prefix": "For the wider DFW picture, see ",
      "anchor": "slab leak repair cost ranges for Plano homes",
      "href": "/tools/slab-leak-repair-cost-calculator"
    }
  ],
  "/blog/emergency-plumber-near-me-open-now-before-help-arrives": [
    {
      "prefix": "Need help now rather than background reading? Call 1-844-397-8298 for a free referral, or start with ",
      "anchor": "24-hour emergency plumber help across Dallas-Fort Worth",
      "href": "/services/24-hour-emergency-plumber"
    }
  ],
  "/cities/austin": [
    { prefix: "Leaks and backups do not wait for office hours. For overnight help, see ", anchor: "emergency plumber in Austin", href: "/cities/austin/24-hour-emergency-plumber" }
  ],
  "/cities/austin/burst-pipe-emergency": [
    { prefix: "A split line at 2 a.m. needs a fast local connection. Start with ", anchor: "24 hour plumber in Austin", href: "/cities/austin/24-hour-emergency-plumber" }
  ],
  "/cities/austin/sewer-backup-help": [
    { prefix: "Sewage backing up overnight gets worse by the hour. See ", anchor: "Austin emergency plumber", href: "/cities/austin/24-hour-emergency-plumber" }
  ],
  "/services/24-hour-emergency-plumber": [
    { prefix: "Outside Dallas-Fort Worth, the same overnight route applies. See ", anchor: "emergency plumbing in Austin", href: "/cities/austin/24-hour-emergency-plumber" }
  ],
  "/services/burst-pipe-what-to-do": [
    { prefix: "Once the water is shut off, the next step is getting help out. See ", anchor: "burst pipe repair", href: "/services/burst-pipe-emergency" }
  ],
  "/cost-guides/burst-pipe-emergency-cost-guide": [
    { prefix: "Costs matter after the water stops, not before. For help now, see ", anchor: "burst pipe emergency repair", href: "/services/burst-pipe-emergency" }
  ],
  "/cities/dallas/burst-pipe-emergency": [
    { prefix: "The same first steps apply across the metroplex. See ", anchor: "emergency burst pipe repair in DFW", href: "/services/burst-pipe-emergency" }
  ],
  "/guides/dfw-polybutylene-pipe-replacement": [
    { prefix: "Old polybutylene can split without warning. If it has, see ", anchor: "burst pipe repair in Dallas-Fort Worth", href: "/services/burst-pipe-emergency" }
  ],
  "/cities/houston": [
    { prefix: "Houston leaks do not wait for office hours. For overnight help, see ", anchor: "24 hour plumber in Houston", href: "/cities/houston/24-hour-emergency-plumber" }
  ],
  "/cities/houston/burst-pipe-emergency": [
    { prefix: "A burst line at night needs a fast local connection. Start with ", anchor: "emergency plumber in Houston", href: "/cities/houston/24-hour-emergency-plumber" }
  ],
  "/cities/houston/sewer-backup-help": [
    { prefix: "A sewer backup overnight gets worse by the hour. See ", anchor: "Houston 24 hour plumber", href: "/cities/houston/24-hour-emergency-plumber" }
  ],
  "/cities": [
    { prefix: "Picking your city first gets a faster local match. In Houston, see ", anchor: "24 hour emergency plumber in Houston", href: "/cities/houston/24-hour-emergency-plumber" }
  ],
  "/cities/fort-worth/burst-pipe-emergency": [
    { prefix: "A split line at 2 a.m. needs a fast local connection. Start with ", anchor: "emergency plumber in Fort Worth", href: "/cities/fort-worth/24-hour-emergency-plumber" }
  ],
  "/cities/fort-worth/sewer-backup-help": [
    { prefix: "Sewage backing up overnight gets worse by the hour. See ", anchor: "24 hour plumber in Fort Worth", href: "/cities/fort-worth/24-hour-emergency-plumber" }
  ],
  "/cities/dallas/24-hour-emergency-plumber": [
    { prefix: "On the Fort Worth side of the metroplex, use ", anchor: "Fort Worth emergency plumber", href: "/cities/fort-worth/24-hour-emergency-plumber" }
  ],
  "/services": [
    { prefix: "Overnight problems need the overnight route, not a daytime form. See ", anchor: "24 hour emergency plumber in Fort Worth", href: "/cities/fort-worth/24-hour-emergency-plumber" }
  ],
  "/cities/san-antonio": [
    { prefix: "San Antonio leaks do not wait for office hours. For overnight help, see ", anchor: "emergency plumber in San Antonio", href: "/cities/san-antonio/24-hour-emergency-plumber" }
  ],
  "/cities/san-antonio/burst-pipe-emergency": [
    { prefix: "A burst line at night needs a fast local connection. Start with ", anchor: "24 hour plumber in San Antonio", href: "/cities/san-antonio/24-hour-emergency-plumber" }
  ],
  "/cities/san-antonio/sewer-backup-help": [
    { prefix: "A sewer backup overnight gets worse by the hour. See ", anchor: "San Antonio emergency plumber", href: "/cities/san-antonio/24-hour-emergency-plumber" }
  ],
  "/cities/san-antonio/water-heater-emergency": [
    { prefix: "A leaking heater at night is still an emergency call. See ", anchor: "24 hour emergency plumber in San Antonio", href: "/cities/san-antonio/24-hour-emergency-plumber" }
  ],
  "/services/sewer-line-repair": [
    { prefix: "Before you approve a dig or a lining job, estimate ", anchor: "sewer line repair cost", href: "/tools/sewer-line-repair-cost-calculator" }
  ],
  "/cost-guides/sewer-line-repair-trenchless-cost": [
    { prefix: "Method and line length move the number most. Run the ", anchor: "sewer line repair cost calculator", href: "/tools/sewer-line-repair-cost-calculator" }
  ],
  "/problems/outdoor-cleanout-overflowing": [
    { prefix: "An overflowing cleanout can mean a repair, not just a clearing. First ", anchor: "estimate sewer line repair cost", href: "/tools/sewer-line-repair-cost-calculator" }
  ],
  "/blog/sewer-line-repair-quote-dallas-fort-worth": [
    { prefix: "A written quote is easier to judge with a planning number first. Use the ", anchor: "sewer line repair quote calculator", href: "/tools/sewer-line-repair-cost-calculator" }
  ],
};
