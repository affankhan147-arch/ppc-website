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
              "href": "/guides/how-to-verify-a-texas-plumber-license"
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
              "href": "/guides/how-to-verify-a-texas-plumber-license"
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
              "href": "/guides/how-to-verify-a-texas-plumber-license"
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
              "href": "/guides/how-to-verify-a-texas-plumber-license"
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
              "href": "/guides/how-to-verify-a-texas-plumber-license"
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
  "/tools/sewer-line-repair-cost-calculator": {
    "title": "Sewer line repair cost: what a camera inspection decides before any quote",
    "sections": [
      {
        "heading": null,
        "paragraphs": [
          [
            {
              "text": "A sewer line repair cost estimate is only as good as the diagnosis behind it. Two DFW homes with the same backup can need opposite work: one has roots entering a clay lateral at a single joint, the other has a cast-iron line that has sagged into a belly where waste collects. That is why a sewer camera inspection comes before a firm quote. The drain camera shows cracks, offsets, root masses and standing water inside the pipe, and those findings decide whether clearing, lining, bursting or excavation is even on the table."
            }
          ],
          [
            {
              "text": "Use this calculator as a planning range, not a promise. Length, depth, access, surface restoration and permit requirements in your city move the final figure, and none of those are visible from the street. PlumbingHands is a free referral service connecting you with an independent local provider; confirm the written scope, method and price directly with that provider before work starts."
            }
          ]
        ]
      },
      {
        "heading": "Trenchless sewer line replacement is not always available",
        "paragraphs": [
          [
            {
              "text": "Trenchless sewer line replacement sounds attractive because it avoids tearing up the whole yard, and where the host pipe is sound it can be the right call. Lining needs a pipe that still holds its shape; bursting needs room to pull the new line through. A fully collapsed section, a severe belly, or a line that changes direction in ways the equipment cannot follow can rule both out. A sewer inspection camera run is what separates a genuine trenchless candidate from a sales pitch, so ask to see the footage and the distance readings, not just a summary."
            }
          ]
        ]
      },
      {
        "heading": "Questions that protect you on quote day",
        "paragraphs": [
          [
            {
              "text": "Ask where the failure starts and ends in feet from the cleanout, what pipe material you have, whether the quote includes permits and surface restoration, and what happens if the crew finds a second break. Compare that with our "
            },
            {
              "text": "trenchless sewer repair cost guide",
              "href": "/cost-guides/sewer-line-repair-trenchless-cost"
            },
            {
              "text": " and the "
            },
            {
              "text": "sewer line repair service overview",
              "href": "/services/sewer-line-repair"
            },
            {
              "text": ". If sewage is coming up inside the house now, stop running water and use "
            },
            {
              "text": "sewer backup help",
              "href": "/services/sewer-backup-help"
            },
            {
              "text": " first; costing the permanent repair comes after the home is safe and dry."
            }
          ]
        ]
      },
      {
        "heading": "Reading a clogged drain pattern before you price a drain pipe",
        "paragraphs": [
          [
            {
              "text": "Not every clogged drain needs a new drain pipe, and pricing replacement before separating a blockage from a break is how homeowners overpay. A single slow fixture usually points to a local branch; several fixtures backing up together, gurgling at the lowest tub, or sewage at the yard cleanout points to the main line. A plumbing camera run settles which one you have: roots at a joint, a sagging belly holding water, offset clay pipe, or a collapsed section each lead to a different repair, and only some of them justify trenchless sewer line replacement. Ask to see the sewer camera footage with distance readings from the cleanout, and keep a copy — it is your evidence when comparing quotes."
            }
          ]
        ]
      },
      {
        "heading": "Scope questions that change the final number",
        "paragraphs": [
          [
            {
              "text": "Two quotes for the same line can differ because they include different work, not because one provider is simply cheaper. Confirm whether permits, cleanout installation, surface restoration, and disposal are included, and what happens if the crew finds a second failure beyond the first. PlumbingHands is a free referral service connecting you with independent local providers; confirm the written scope and price directly with the provider before authorising work. If sewage is coming up inside the house now, use "
            },
            {
              "text": "sewer backup help in DFW",
              "href": "/services/sewer-backup-help"
            },
            {
              "text": " first and cost the permanent "
            },
            {
              "text": "sewer line repair in DFW",
              "href": "/services/sewer-line-repair"
            },
            {
              "text": " once the home is safe and dry."
            }
          ]
        ]
      }
    ]
  },
  "/cities/fort-worth": {
    "title": "Emergency plumber in Fort Worth: older housing, clay soil and what to do first",
    "sections": [
      {
        "heading": null,
        "paragraphs": [
          [
            {
              "text": "Fort Worth emergency calls follow the age of its neighbourhoods. Older pier-and-beam and early slab homes near the core often still run cast-iron drains and galvanised or early copper supply lines, while newer subdivisions to the north and west run PEX and PVC. Expansive clay soil moves with wet and dry cycles in both, stressing buried laterals and slab penetrations. Telling the dispatcher your build era and whether the home is pier-and-beam or slab helps the independent provider who accepts your job bring the right equipment first time."
            }
          ],
          [
            {
              "text": "If water is spreading, shut the main valve, open a tub faucet to drain pressure, and move belongings off the floor. If sewage is rising in the lowest tub or floor drain, stop all water use: every flush adds to the backup. PlumbingHands is a free referral service, not the company that does the work, so confirm arrival time, scope and price with the matched provider directly."
            }
          ]
        ]
      },
      {
        "heading": "Clogged drain or main line? The pattern tells you",
        "paragraphs": [
          [
            {
              "text": "A single slow sink is usually a fixture-level clogged drain. Several fixtures reacting together — a toilet flush pushing water into the tub, gurgling after the washing machine drains — points to the main sewer line. Learning how to unclog a drain safely matters here: a hand auger on one fixture is reasonable, but chemical drain cleaner poured into a main-line backup rarely reaches the blockage and makes the eventual job hazardous. For the overnight route, see "
            },
            {
              "text": "24 hour plumber help in Fort Worth",
              "href": "/cities/fort-worth/24-hour-emergency-plumber"
            },
            {
              "text": "."
            }
          ]
        ]
      },
      {
        "heading": "Water heater leaking: shut it down in the right order",
        "paragraphs": [
          [
            {
              "text": "A water heater leaking from its body has usually corroded through and will not reseal. Close the cold-water inlet valve above the tank, switch off power or gas to the unit if you can do so safely, and open a hot tap to relieve pressure. Hard water across Tarrant County shortens tank life, so age plus rusty water plus rumbling is a replacement conversation, not a patch. Start with "
            },
            {
              "text": "water heater emergency help",
              "href": "/services/water-heater-emergency"
            },
            {
              "text": " and verify any provider first with "
            },
            {
              "text": "how to verify a Texas plumber's license",
              "href": "/guides/how-to-verify-a-texas-plumber-license"
            },
            {
              "text": "."
            }
          ]
        ]
      }
    ]
  },
  "/cities/plano/24-hour-emergency-plumber": {
    "title": "Emergency plumber in Plano at night: east-side copper, west-side PEX",
    "sections": [
      {
        "heading": null,
        "paragraphs": [
          [
            {
              "text": "An emergency plumber in Plano is really two different calls depending on which side of the city you live on. East and central Plano homes from the 1970s and 1980s run copper and galvanised lines now old enough to pinhole, and mature trees push roots into older sewer laterals. West Plano's newer builds run PEX manifolds and tankless heaters, where failures cluster at fittings and valves rather than in the pipe itself. Say which side you are on and your approximate build year when you call; it changes what the provider loads on the truck."
            }
          ],
          [
            {
              "text": "Plano's median home sits inside the polybutylene era, so a sudden ceiling leak in a late-1980s or early-1990s home should be treated as a possible fitting failure until proven otherwise. Shut the main valve first, then call. PlumbingHands connects you with an independent local provider through a free referral; confirm timing and price with that provider directly."
            }
          ]
        ]
      },
      {
        "heading": "Tankless water heater maintenance and the 2 a.m. no-hot-water call",
        "paragraphs": [
          [
            {
              "text": "Tankless units in west Plano fail differently from tanks: scale from hard water restricts the heat exchanger, and a unit that has skipped tankless water heater maintenance can lock out on a cold morning when demand spikes. A failed water heater expansion tank on a conventional system shows up as relief-valve weeping after heating cycles. Neither is a burst pipe, but both can look like one at night. If water is actively spreading, treat it as urgent and see "
            },
            {
              "text": "burst pipe emergency help",
              "href": "/services/burst-pipe-emergency"
            },
            {
              "text": "; if it is only no hot water, a morning slot may serve you better."
            }
          ]
        ]
      },
      {
        "heading": "When hydro jetting is the answer, and when it is not",
        "paragraphs": [
          [
            {
              "text": "Repeated backups in older Plano laterals often mean roots, and hydrojet drain cleaning can scour a line back to full diameter where snaking only punches a hole. Jetting a fragile, cracked clay line can also make things worse, which is why a camera look should come first. Read "
            },
            {
              "text": "hydro jetting service guidance",
              "href": "/services/hydro-jetting"
            },
            {
              "text": " before approving it, and use "
            },
            {
              "text": "sewer backup help",
              "href": "/services/sewer-backup-help"
            },
            {
              "text": " if sewage is already inside the home."
            }
          ]
        ]
      }
    ]
  },
  "/cities/arlington/24-hour-emergency-plumber": {
    "title": "Emergency plumber in Arlington: aging copper and the pinhole pattern",
    "sections": [
      {
        "heading": null,
        "paragraphs": [
          [
            {
              "text": "Most emergency plumber in Arlington calls trace back to the city's 1970s to 1990s slab-building boom. Original copper supply lines in those homes are now at the age where pinhole leaks appear, often first as a warm spot on flooring, a hissing wall, or a water bill that jumps without a visible drip. One pinhole can be bad luck; several in a short span usually means the line as a whole is thinning, and that distinction decides whether a spot repair or a reroute conversation makes sense."
            }
          ],
          [
            {
              "text": "Near UTA and the entertainment district, multi-family and shared-wall properties add a second problem: finding the right shutoff. Know whether your unit has its own valve before an emergency, not during one. PlumbingHands is a free referral service connecting you with an independent Arlington provider; confirm credentials, arrival and price directly with them."
            }
          ]
        ]
      },
      {
        "heading": "How to unclog a shower drain without making it worse",
        "paragraphs": [
          [
            {
              "text": "Hair and soap build-up is the usual cause, and learning how to unclog shower drain blockages mechanically — removing the cover, pulling the clog, flushing with hot water — beats pouring in drain cleaner, which can damage older metal pipe and still leave the mat of hair in place. If the tub, toilet and sink all react together, stop: that is a main-line pattern, not a shower problem, and "
            },
            {
              "text": "main sewer line clog help",
              "href": "/services/main-sewer-line-clog"
            },
            {
              "text": " is the right route."
            }
          ]
        ]
      },
      {
        "heading": "Slab leaks in Arlington: signs worth acting on tonight",
        "paragraphs": [
          [
            {
              "text": "A meter that moves with every fixture closed, flooring that feels warm, or the sound of running water with nothing on can mean a pressurised leak under the slab. Left alone it erodes soil and keeps moisture against flooring. See "
            },
            {
              "text": "slab leak repair guidance",
              "href": "/services/slab-leak-repair"
            },
            {
              "text": " and estimate the scope with the "
            },
            {
              "text": "slab leak repair cost calculator",
              "href": "/tools/slab-leak-repair-cost-calculator"
            },
            {
              "text": " before anyone opens concrete."
            }
          ]
        ]
      }
    ]
  },
  "/cities/mckinney/24-hour-emergency-plumber": {
    "title": "24 hour plumber in McKinney: historic downtown lines, new-subdivision fittings",
    "sections": [
      {
        "heading": null,
        "paragraphs": [
          [
            {
              "text": "A 24 hour plumber in McKinney needs to know which McKinney you live in. Historic downtown homes run older supply lines and sewer laterals where mature trees find joints, while the 2000s to 2020s subdivisions run PEX, where fitting failures and construction settling are the likelier culprits. The same symptom — water at the base of a wall at midnight — has different probable causes in each, and saying your neighbourhood and build year gets the right diagnosis started sooner."
            }
          ],
          [
            {
              "text": "McKinney water is very hard, so scale builds inside tank heaters faster than in much of DFW. Rumbling, rusty hot water and a tank near the end of its expected life together mean replacement planning, not another repair. PlumbingHands is a free referral service; the independent provider who accepts your job sets arrival time and price, so confirm both directly."
            }
          ]
        ]
      },
      {
        "heading": "40 gallon or 50 gallon water heater: sizing the replacement under pressure",
        "paragraphs": [
          [
            {
              "text": "When a tank fails at night, the rushed question is usually size. A 40 gallon water heater suits many smaller McKinney homes, while a 50 gallon water heater fits larger households with soaking tubs or back-to-back showers. Matching the existing size keeps venting, gas line and space simple; upsizing without checking those can delay the job. Note the brand, size and age from the data plate before you call, and use our "
            },
            {
              "text": "water heater age lookup",
              "href": "/tools/water-heater-age-lookup"
            },
            {
              "text": " if the label is hard to read."
            }
          ]
        ]
      },
      {
        "heading": "New subdivision, new problem: warranty and settling",
        "paragraphs": [
          [
            {
              "text": "In newer McKinney developments, a leak in the first years may be a builder-warranty item or a settling stress on a fitting. Document it with photos before anything is opened up, and keep the paperwork. If sewage is backing up or water is spreading now, do not wait on warranty queues: shut the water off and use "
            },
            {
              "text": "emergency plumbing help across DFW",
              "href": "/services/24-hour-emergency-plumber"
            },
            {
              "text": ", then sort responsibility once the home is dry."
            }
          ]
        ]
      }
    ]
  },
  "/cities/frisco/24-hour-emergency-plumber": {
    "title": "Emergency plumber in Frisco: newer PEX homes, different failure points",
    "sections": [
      {
        "heading": null,
        "paragraphs": [
          [
            {
              "text": "An emergency plumber in Frisco rarely chases the aging-copper failures common in older DFW cities. Frisco's housing stock is overwhelmingly 2000s to 2020s construction with PEX supply lines, so overnight failures cluster at manifold valves, appliance connections, water heater fittings and settling stress in homes under five years old. A leak that appears after a freeze in a Frisco attic run is often a fitting that split, not a long pipe run, and isolating the manifold branch can stop the damage while you wait."
            }
          ],
          [
            {
              "text": "Dense HOA subdivisions add access questions: gate codes, shared shutoffs in townhome rows, and parking for a service vehicle. Have those ready. PlumbingHands connects you with an independent local provider by free referral; confirm arrival, scope and price with that provider directly."
            }
          ]
        ]
      },
      {
        "heading": "Tankless hot water heater lockouts on cold mornings",
        "paragraphs": [
          [
            {
              "text": "Tankless hot water heater systems are common in Frisco builds, and their emergency pattern is a lockout rather than a flood: scale restriction, a blocked condensate line, or gas supply issues on the coldest mornings when every home on the street calls for heat at once. If you are comparing the best tankless water heater options after a failure, size for simultaneous demand, not just bathroom count. For a unit actively leaking, shut its water and gas or power off and see "
            },
            {
              "text": "tankless water heater repair help",
              "href": "/services/tankless-water-heater-repair"
            },
            {
              "text": "."
            }
          ]
        ]
      },
      {
        "heading": "What can wait until morning in a newer Frisco home",
        "paragraphs": [
          [
            {
              "text": "A single slow drain, a running toilet you can isolate at its valve, or a drip contained in a bucket can usually wait for daylight. Spreading water, sewage indoors, or a manifold leak you cannot isolate cannot. If a split line is the problem, start with "
            },
            {
              "text": "burst pipe emergency help",
              "href": "/services/burst-pipe-emergency"
            },
            {
              "text": " and read "
            },
            {
              "text": "what to do when a pipe bursts",
              "href": "/services/burst-pipe-what-to-do"
            },
            {
              "text": " while the provider is on the way."
            }
          ]
        ]
      }
    ]
  },
  "/cities/carrollton/24-hour-emergency-plumber": {
    "title": "24 hour plumber in Carrollton: tract-built homes aging together",
    "sections": [
      {
        "heading": null,
        "paragraphs": [
          [
            {
              "text": "Carrollton was built fast in the 1970s and early 1980s by large tract developers, so whole streets share the same original plumbing materials — and reach failure age together. A 24 hour plumber in Carrollton often finds galvanised or early PVC piping, clay-soil slab movement, and neighbours who have already had the same repair. Mentioning your build era and any recent repairs on your street genuinely helps the independent provider who takes your job judge what they are walking into."
            }
          ],
          [
            {
              "text": "Water pooling near the foundation, a warm spot on flooring, or a shutoff valve that will not close during an active leak are tonight problems, not weekend problems. PlumbingHands is a free referral service, not the repair company; confirm credentials, timing and price directly with the matched provider."
            }
          ]
        ]
      },
      {
        "heading": "How to clean a shower drain in an older Carrollton bathroom",
        "paragraphs": [
          [
            {
              "text": "Slow shower drainage in tract-era homes is usually hair and mineral scale narrowing an already modest drain. Knowing how to clean shower drain traps mechanically — cover off, clog out, flush — restores flow without chemicals that attack older pipe. If several fixtures slow together, the problem is downstream in the main line; see "
            },
            {
              "text": "emergency drain cleaning help",
              "href": "/services/emergency-drain-cleaning"
            },
            {
              "text": " instead of treating each fixture separately."
            }
          ]
        ]
      },
      {
        "heading": "Yard drainage, french drains and storm water",
        "paragraphs": [
          [
            {
              "text": "Carrollton's flat lots and clay soil pond water after heavy rain, and french drain installation is a common long-term answer for yard flooding — but it is planned work, not a midnight emergency, and it does not fix a sewer backup. Sewage at a cleanout or floor drain is the urgent pattern: stop water use and use "
            },
            {
              "text": "sewer backup help",
              "href": "/services/sewer-backup-help"
            },
            {
              "text": ". Keep the two problems separate when you describe them, so the right crew and equipment are dispatched."
            }
          ]
        ]
      }
    ]
  },
  "/cities/arlington": {
    "title": "Clogged drains in Arlington: when a drain snake works and when it does not",
    "sections": [
      {
        "heading": null,
        "paragraphs": [
          [
            {
              "text": "Most Arlington drain calls start the same way: one fixture slows down, then a second one joins it. A single slow kitchen sink drain is usually grease, food residue and soap built up in the trap arm, and a homeowner drain snake worked gently through the trap often clears it. A clogged drain that affects a tub, a toilet and a sink at the same time is a different problem entirely — that pattern points past the fixture, toward the branch line or the main sewer, and no hand tool pushed through a sink will fix it."
            }
          ],
          [
            {
              "text": "Knowing how to unclog a drain safely matters as much as knowing how to unclog it at all. Start with a plunger and a wet rag over the overflow, then a hand auger if the clog is close. Skip chemical cleaners in older Arlington homes with aging cast iron or galvanized lines: they sit on top of a complete blockage, generate heat, and leave the next person to open the line facing a pipe full of caustic water."
            }
          ]
        ]
      },
      {
        "heading": "How to clean a sink drain without making it worse",
        "paragraphs": [
          [
            {
              "text": "To learn how to clean a sink drain properly, remove the P-trap over a bucket, clear it by hand, and run a small plumbing snake a short distance into the wall arm. If the cable comes back with black sludge and hair, you found it. If it comes back clean and the sink still fills, the restriction is deeper, and repeated snaking from the sink only risks scratching or puncturing older pipe."
            }
          ],
          [
            {
              "text": "A professional drain auger is longer, powered, and matched to the pipe diameter, which is why it reaches the clogs a hardware-store cable cannot. PlumbingHands is a free referral service connecting Arlington homeowners with independent local providers — describe which fixtures are affected and whether the lowest drain in the house is backing up, because that one detail separates a sink job from a sewer job. For the urgent version, see "
            },
            {
              "text": "emergency plumber in Arlington",
              "href": "/cities/arlington/24-hour-emergency-plumber"
            },
            {
              "text": "."
            }
          ]
        ]
      },
      {
        "heading": "Arlington housing stock and drain behaviour",
        "paragraphs": [
          [
            {
              "text": "Arlington mixes 1960s and 1970s ranch homes around the older central neighborhoods with newer slab construction toward the south and west. In the older stock, original cast-iron drains corrode from the inside and catch paper and grease; in newer homes, kitchen grease and flushable-wipe buildup are the usual culprits. Either way, a drain that clogs again within weeks of clearing is telling you something structural, and a camera inspection answers it faster than a third snaking."
            }
          ]
        ]
      }
    ]
  },
  "/cities/dallas": {
    "title": "Tankless water heaters in Dallas: sizing, fuel and what drives the quote",
    "sections": [
      {
        "heading": null,
        "paragraphs": [
          [
            {
              "text": "A tankless water heater heats water only when a tap opens, which suits Dallas households that run showers, laundry and a dishwasher in the same morning window and keep running a tank dry. The trade-off is flow: the unit must raise incoming water to shower temperature instantly, so sizing is about simultaneous demand and winter inlet temperature, not about gallons stored. Undersize it and the second shower goes lukewarm; oversize it and you paid for capacity the gas line may not even support."
            }
          ],
          [
            {
              "text": "That is why tankless water heater cost conversations in Dallas always start with infrastructure, not the box. A tankless gas water heater often needs a larger gas line, new venting through the roof or wall, and a condensate drain. An electric tankless water heater avoids venting but can demand panel capacity many older Lakewood, M Streets and Oak Cliff homes do not have spare. The honest quote itemises those three things separately."
            }
          ]
        ]
      },
      {
        "heading": "Tankless hot water heater, on demand, instant: same family, different fits",
        "paragraphs": [
          [
            {
              "text": "Searchers use tankless hot water heater, on demand water heater and instant hot water heater interchangeably, but installers distinguish whole-house units from point-of-use models under a sink. A point-of-use instant unit is a sensible fix for a distant bathroom that takes minutes to get hot water; it is not a whole-house replacement. Hard Dallas water also matters: tankless heat exchangers scale up and need periodic descaling, and skipping it is the most common reason a unit loses flow or throws error codes early."
            }
          ],
          [
            {
              "text": "PlumbingHands is a free referral service connecting Dallas homeowners with independent local providers. When you call, say how many bathrooms run at once, whether the home has gas, and where the current heater sits — attic, garage or closet — because venting and gas routing from that spot decide most of the scope. If the current heater is leaking now, start with "
            },
            {
              "text": "water heater emergency help",
              "href": "/services/water-heater-emergency"
            },
            {
              "text": "."
            }
          ]
        ]
      },
      {
        "heading": "Repair, replace, or convert?",
        "paragraphs": [
          [
            {
              "text": "If a tank heater is young and the failure is an element, igniter or valve, repair usually wins. Conversion to tankless makes most sense at natural replacement time, in a home staying long enough to use the efficiency, with gas and venting routes that do not fight the house. Ask any provider to separate equipment, gas work, venting and permits in writing before you compare quotes."
            }
          ]
        ]
      }
    ]
  },
  "/cities/plano": {
    "title": "Slow shower and tub drains in Plano: hair, soap and the deeper warning signs",
    "sections": [
      {
        "heading": null,
        "paragraphs": [
          [
            {
              "text": "A slow shower drain in Plano is, nine times out of ten, a mat of hair and soap scum caught on the drain cross or just below it. Lift the shower drain cover, pull the mat out with needle-nose pliers or a barbed plastic strip, and flush with hot water — that simple sequence resolves most cases without chemicals. If you are working out how to unclog shower drain lines that keep slowing every few weeks, the recurring mat is forming deeper, where a small hand cable reaches better than surface cleaning."
            }
          ],
          [
            {
              "text": "A clogged shower drain that leaves standing water around your ankles is worth clearing promptly, not just for comfort: standing water finds grout cracks and pan seams, and in Plano's many upstairs primary bathrooms a slow pan leak shows up as a ceiling stain below long before anyone connects it to the shower."
            }
          ]
        ]
      },
      {
        "heading": "Unclog shower drain problems vs. tub drain problems",
        "paragraphs": [
          [
            {
              "text": "Homeowners who search how to unclog shower drain and tub drain fixes together usually have both fixtures slowing, and that pairing matters. A tub drain has a trip-lever or lift-and-turn stopper mechanism inside the overflow that traps hair differently from a shower, so clearing one does not clear the other. When a shower, a bathtub drain and a toilet all misbehave together, stop thinking about hair: that is a branch or main-line restriction, and flushing adds water to the lowest fixture."
            }
          ],
          [
            {
              "text": "PlumbingHands is a free referral service connecting Plano homeowners with independent local providers. Tell the dispatcher whether it is one fixture or several, and whether the home is in the older east-side stock or a newer west-side build, because pipe material and access differ. For overnight backups, see "
            },
            {
              "text": "emergency plumber in Plano",
              "href": "/cities/plano/24-hour-emergency-plumber"
            },
            {
              "text": "."
            }
          ]
        ]
      },
      {
        "heading": "Keeping Plano drains clear between calls",
        "paragraphs": [
          [
            {
              "text": "A mesh cover over the shower drain, a monthly hot-water flush, and keeping cooking grease out of the kitchen sink prevent most repeat clogs. Avoid routine chemical cleaners in older Plano homes where drain lines may be aged cast iron; mechanical clearing is kinder to the pipe and tells you what actually caused the blockage."
            }
          ]
        ]
      }
    ]
  },
  "/cities/mckinney": {
    "title": "Choosing a water heater size in McKinney: 40 gallon, 50 gallon and leak warning signs",
    "sections": [
      {
        "heading": null,
        "paragraphs": [
          [
            {
              "text": "The 50 gallon water heater is the default in most McKinney family homes for a reason: two showers, a load of laundry and a dishwasher in the same hour is a normal morning, and a 40 gallon water heater serving that pattern runs tepid by the second shower. Smaller households, a guest suite, or a home with a soaking tub nobody fills can be perfectly served by the smaller tank, which also recovers faster and fits tighter closets and attic pans."
            }
          ],
          [
            {
              "text": "Fuel and footprint decide as much as gallons. A 50 gallon electric water heater and a 40 gallon electric water heater differ mainly in stored volume, while gas models recover faster between draws. Measure the closet or attic access before choosing: a taller tank that cannot make the turn at the top of the stairs is not an option no matter how good the specification looks."
            }
          ]
        ]
      },
      {
        "heading": "Water heater leaking: the observation that decides repair or replace",
        "paragraphs": [
          [
            {
              "text": "A water heater leaking from a fitting, the drain valve or the relief-valve discharge pipe is often a parts repair. A tank leaking from its body has corroded through and is a replacement, full stop. Note exactly where the water appears, shut off the cold inlet, and check the manufacture date on the data plate; our "
            },
            {
              "text": "water heater age lookup",
              "href": "/tools/water-heater-age-lookup"
            },
            {
              "text": " helps you read it. North Texas hard water consumes anode rods and builds sediment, so McKinney tanks frequently age faster than the same model in a soft-water region."
            }
          ],
          [
            {
              "text": "Two supporting parts deserve attention at replacement time. A water heater expansion tank absorbs thermal expansion in closed plumbing systems and protects valves and fixtures from pressure spikes. And knowing how to drain a water heater — hose on the drain valve, power or gas off first, hot tap open — is the maintenance step that slows sediment damage, though a heavily scaled older tank should be assessed before anyone disturbs it."
            }
          ]
        ]
      },
      {
        "heading": "What to tell the provider",
        "paragraphs": [
          [
            {
              "text": "PlumbingHands is a free referral service connecting McKinney homeowners with independent local providers. Say the tank size and fuel, where it sits, whether water is actively leaking, and the age if you can read it. Those four facts decide whether the visit is a repair, a same-day replacement, or a planned conversion conversation. For active leaks tonight, see "
            },
            {
              "text": "24 hour plumber in McKinney",
              "href": "/cities/mckinney/24-hour-emergency-plumber"
            },
            {
              "text": "."
            }
          ]
        ]
      }
    ]
  },
  "/cities/richardson": {
    "title": "Drain flies and drain cleaner in Richardson: treating the source, not the symptom",
    "sections": [
      {
        "heading": null,
        "paragraphs": [
          [
            {
              "text": "Tiny moth-like flies hovering over a Richardson bathroom or kitchen sink are almost certainly drain flies, and they are not coming from outside. Drain fly larvae live in the gelatinous biofilm that coats the inside of a drain pipe above the water line, feeding on the organic sludge that builds up in slow or rarely used drains. Pouring drain cleaner down the pipe kills some adults and leaves the breeding film largely intact, which is why the flies return within days."
            }
          ],
          [
            {
              "text": "Learning how to get rid of drain flies properly starts with mechanical cleaning: remove the stopper, scrub the pipe walls as far as a brush reaches, clear the trap, and flush with boiling water where the pipe material allows. An enzyme drain cleaner used over several nights then digests the remaining film that scrubbing missed. That sequence, repeated once, ends most infestations without harsh chemicals."
            }
          ]
        ]
      },
      {
        "heading": "Drain gnats, larvae and the drains nobody uses",
        "paragraphs": [
          [
            {
              "text": "People call them drain gnats interchangeably, and the distinction matters less than the habitat: guest-bathroom sinks, floor drains, condensate lines and overflow channels that stay damp but never flush. Drain fly larvae in an overflow channel explain flies that persist after the main drain is spotless. Cover suspect drains with tape overnight; flies stuck to the underside confirm which drain is breeding them."
            }
          ],
          [
            {
              "text": "The best drain cleaner for this job is the one matched to the cause — enzymatic for biofilm, mechanical for hair and grease mats, and a professional cable or camera when several fixtures slow together. PlumbingHands is a free referral service connecting Richardson homeowners with independent local providers; mention which fixtures are affected and whether any drain in the house is backing up, because a sewer-side problem changes the visit entirely. For urgent backups, see "
            },
            {
              "text": "emergency drain cleaning help",
              "href": "/services/emergency-drain-cleaning"
            },
            {
              "text": "."
            }
          ]
        ]
      },
      {
        "heading": "Richardson homes and repeat drain problems",
        "paragraphs": [
          [
            {
              "text": "Much of Richardson's housing dates to the 1960s through 1980s, and original cast-iron or galvanized drain lines in that stock roughen internally and hold biofilm better than smooth modern pipe. If flies or slow drains keep returning to the same fixture after proper cleaning, a camera look inside the line is cheaper than repeated treatments that never reach the cause."
            }
          ]
        ]
      }
    ]
  },
  "/cities/garland": {
    "title": "Electric, heat pump and hybrid water heaters in Garland: choosing the next tank",
    "sections": [
      {
        "heading": null,
        "paragraphs": [
          [
            {
              "text": "An electric water heater remains the straightforward replacement in many Garland homes: no venting, no gas line, and a like-for-like swap in a garage or utility closet is usually the fastest route back to hot water. An electric hot water heater sized correctly for the household, with a working expansion tank and a drain pan where the location demands one, is a dependable choice — the decision gets interesting only when efficiency or placement enters the picture."
            }
          ],
          [
            {
              "text": "A heat pump water heater pulls warmth from the surrounding air instead of making all of it with resistance elements, which suits Garland garages that stay warm most of the year. It needs air volume around it, produces condensate that must drain somewhere, and recovers more slowly in pure heat-pump mode, so households with back-to-back showers should ask how the hybrid modes behave on a cold morning."
            }
          ]
        ]
      },
      {
        "heading": "Hybrid, solar and gas: where each fits",
        "paragraphs": [
          [
            {
              "text": "A hybrid water heater is the same heat-pump concept with resistance backup for heavy demand, and it is usually the practical efficiency upgrade. A solar water heater is a bigger commitment — roof collectors, storage and freeze protection for North Texas cold snaps — and makes sense mainly where roof orientation and long tenure justify it. Where gas is already present, a gas hot water heater still recovers fastest, and a propane water heater serves homes beyond the gas main; fuel availability at the house usually settles the shortlist before efficiency does."
            }
          ],
          [
            {
              "text": "Chasing the best water heater on a spec sheet is less useful than matching recovery, footprint and fuel to the house. PlumbingHands is a free referral service connecting Garland homeowners with independent local providers. Say the current fuel and size, where the unit sits, and whether it is leaking or simply dead; if water is spreading now, start with "
            },
            {
              "text": "water heater emergency help",
              "href": "/services/water-heater-emergency"
            },
            {
              "text": "."
            }
          ]
        ]
      },
      {
        "heading": "Garland replacement details that matter",
        "paragraphs": [
          [
            {
              "text": "Garland's mix of 1960s ranch homes and newer construction means access varies from open garage corners to tight interior closets. Confirm the shutoff valve works, the pan drains somewhere safe, and the electrical circuit or gas line matches the new unit before installation day. Those checks prevent the common surprise of a new tank that cannot be connected without extra work."
            }
          ]
        ]
      }
    ]
  },
  "/tools/slab-leak-repair-cost-calculator": {
    "title": "Slab leak repair cost: detection decides the number before concrete is opened",
    "sections": [
      {
        "heading": null,
        "paragraphs": [
          [
            {
              "text": "A slab leak repair cost estimate means little until the leak is located. In DFW slab homes, hot-water lines routed under the foundation corrode from soil chemistry, abrasion where copper touches concrete, and years of pressure cycling — and the wet spot on the floor is often feet from the actual pinhole. Proper detection comes first: acoustic listening, pressure isolation between hot and cold sides, and sometimes a plumbing camera run through an accessible drain pipe to rule out a sewer-side failure masquerading as a supply leak. Each finding points to a different repair, which is why two neighbours with the same water bill can receive very different quotes."
            }
          ],
          [
            {
              "text": "Use this calculator as a planning range, not a promise. Whether the answer is a spot repair through a small access hole, relining the damaged run, or rerouting new pipe overhead depends on pipe material, leak location, flooring above the slab, and how much of the system is near end of life. PlumbingHands is a free referral service; confirm the written scope, method and price directly with the independent provider before any concrete is cut."
            }
          ]
        ]
      },
      {
        "heading": "What a thorough slab leak visit looks like",
        "paragraphs": [
          [
            {
              "text": "Expect the provider to arrive with leak-detection plumbing tools, not just a jackhammer: listening equipment, pressure gauges, and a plan for checking the floor drain and nearby fixtures for secondary damage. Ask how the leak location was confirmed, whether the rest of the under-slab system was pressure-tested, and what happens if a second weak point shows up once the first is repaired. A plumbing vent diagram for the home, if you have builder plans, helps the provider understand what runs where before rerouting is proposed."
            }
          ],
          [
            {
              "text": "Start with the "
            },
            {
              "text": "slab leak repair",
              "href": "/services/slab-leak-repair"
            },
            {
              "text": " service overview for the repair routes, and if high street pressure is part of your home's story, check the "
            },
            {
              "text": "water pressure regulator cost calculator",
              "href": "/tools/water-pressure-regulator-cost-calculator"
            },
            {
              "text": " too — sustained excess pressure is hard on every pipe under the slab."
            }
          ]
        ]
      }
    ]
  },
  "/tools/repipe-cost-calculator": {
    "title": "Whole-house repipe cost: what the scope questions decide before any quote",
    "sections": [
      {
        "heading": null,
        "paragraphs": [
          [
            {
              "text": "Whole-house repipe cost questions are really scope questions. A 1970s DFW ranch with two bathrooms and a slab foundation is a different project from a two-storey home with a manifold in the garage, even at the same square footage. Modern pex plumbing has made rerouting supply lines through attics and walls faster than the copper-only era, but access still rules: finished ceilings, tile showers, and a water heater in an interior closet each add labour that a square-footage calculator can only approximate."
            }
          ],
          [
            {
              "text": "Use this calculator to plan, then insist on a walk-through quote. The independent provider should count fixtures, note the existing pipe material — galvanised, copper, or early grey polybutylene each tell a different story — and explain whether drain pipe replacement is included or whether this is supply-side only. PlumbingHands is a free referral service, not the company that does the work, so the written scope and price come from the provider you choose."
            }
          ]
        ]
      },
      {
        "heading": "PEX, copper and the details inside the walls",
        "paragraphs": [
          [
            {
              "text": "PEX plumbing suits most DFW repipes: flexible runs mean fewer joints hidden in walls, and it tolerates the slight movement expansive clay soil imposes on a house. Copper still has defenders for exposed runs and water-heater connections. Either way, ask about shutoff valves at every fixture, supply lines to toilets and faucets, and whether bathroom plumbing traps and stops are renewed while walls are open — small items that are cheap during a repipe and annoying later. A provider carrying proper plumbing tools for pressure testing, and able to read the home's plumbing vent diagram before opening walls, is a good sign the job is planned rather than improvised."
            }
          ],
          [
            {
              "text": "Read the "
            },
            {
              "text": "whole-house repiping",
              "href": "/services/whole-house-repiping"
            },
            {
              "text": " overview for how the work is sequenced room by room, and if your water heater is ageing alongside the pipes, run the "
            },
            {
              "text": "water heater age lookup",
              "href": "/tools/water-heater-age-lookup"
            },
            {
              "text": " before deciding whether both projects belong in the same season."
            }
          ]
        ]
      }
    ]
  },
  "/tools/water-heater-age-lookup": {
    "title": "Reading your water heater age lookup result: manufacture date, tank size and what to do next",
    "sections": [
      {
        "heading": null,
        "paragraphs": [
          [
            {
              "text": "A water heater age lookup tells you when the tank left the factory, not the day it was installed, and that gap matters in DFW. A 40 gallon water heater or 50 gallon water heater can sit in a warehouse or on a builder's lot for months before it goes into a new Frisco or McKinney home, so the manufacture date this tool returns is the oldest the unit can be, not an exact birthday. If the result puts your tank near the end of the usual service window, treat it as a planning signal rather than a verdict: check for rust at the base, rumbling from sediment, and any sign of a water heater leaking at the drain valve or temperature-and-pressure relief pipe before you decide anything."
            }
          ],
          [
            {
              "text": "Age also frames the water heater replacement cost question honestly. Replacing a working tank early wastes remaining life; waiting until it leaks in an attic or garage closet risks flooring, drywall and stored belongings. Homeowners who know the age in advance can get written quotes in a calm week, compare tank and tankless options, and check whether a water heater expansion tank is present and correctly sized for a closed plumbing system. PlumbingHands is a free referral service connecting you with independent local providers; we do not install heaters ourselves, so confirm scope, warranty terms and price with the matched provider in writing."
            }
          ]
        ]
      },
      {
        "heading": "Maintenance that still helps an older tank",
        "paragraphs": [
          [
            {
              "text": "Knowing how to drain a water heater and flush sediment once a year can quiet popping noises and reduce strain on the heating elements or burner, but it does not reset the clock on a corroded tank or a spent anode rod. On an older unit that has never been flushed, ask a provider before draining it: disturbing heavy sediment in a weak tank can start the leak you were trying to prevent. The same caution applies to a water heater expansion tank that sounds solid when tapped or drips at its valve — it may no longer absorb thermal expansion, which pushes pressure back into fixtures and supply lines."
            }
          ]
        ]
      },
      {
        "heading": "When age becomes an emergency",
        "paragraphs": [
          [
            {
              "text": "If the lookup says the tank is old and you also see pooling water, a hissing relief valve, or no hot water at all, stop planning and act: shut off the cold-water inlet above the tank, switch off power or gas to the unit if you can do so safely, and use "
            },
            {
              "text": "water heater emergency help in DFW",
              "href": "/services/water-heater-emergency"
            },
            {
              "text": ". If the tank is dry and still heating, run the "
            },
            {
              "text": "water heater repair or replace calculator",
              "href": "/tools/water-heater-repair-or-replace-calculator"
            },
            {
              "text": " with the age from this page and any repair quote you receive, so the decision rests on numbers you can see rather than pressure at the door."
            }
          ]
        ]
      }
    ]
  },
  "/blog/how-to-verify-a-texas-plumbers-license": {
    "title": "After the tsbpe license search: reading the result like a homeowner, not a regulator",
    "sections": [
      {
        "heading": null,
        "paragraphs": [
          [
            {
              "text": "A tsbpe license search takes a minute, but reading the result well takes a little longer. The texas state board of plumbing examiners license search shows the person's rank, license status, expiration date and insurance certificate information; what it cannot show is whether that person will communicate clearly, protect your floors, or price the job fairly. Treat an active record as the entry ticket, then judge the written scope: what work is included, what is excluded, who pulls any required permit, and what happens if opening a wall reveals a second problem. PlumbingHands is a free referral service connecting homeowners with independent local providers, so the license check and the contract are both between you and the provider you choose."
            }
          ]
        ]
      },
      {
        "heading": "Rank, supervision and who actually shows up",
        "paragraphs": [
          [
            {
              "text": "Texas licensing is tiered, which is why searches for how to become a plumber and plumbing apprenticeship lead back to the same board. An apprentice works under supervision, a tradesman or journeyman works within defined limits, and a master plumber carries the broadest responsibility, including for work done under that master's license. When a company sends someone to your door, ask whose license the job runs under and whether that person will be on site or supervising. A mismatch between the name on the invoice, the name on the truck and the name in the search result is worth a direct question before work starts, not after."
            }
          ]
        ]
      },
      {
        "heading": "Using the check under time pressure",
        "paragraphs": [
          [
            {
              "text": "Emergencies are when verification gets skipped, and when it matters most: a burst pipe at midnight is exactly the moment an unqualified operator can charge panic prices. Run the search while you wait, screenshot the result, and keep the invoice with the license number on it. If you are weighing doing part of the work yourself instead, read "
            },
            {
              "text": "can homeowners legally do their own plumbing in Texas",
              "href": "/blog/can-homeowners-legally-do-their-own-plumbing-in-texas"
            },
            {
              "text": " first, because the homeowner exemption is narrower than most people assume. For urgent help tonight, start with "
            },
            {
              "text": "24 hour emergency plumber help in DFW",
              "href": "/services/24-hour-emergency-plumber"
            },
            {
              "text": " and verify the matched provider the same way."
            }
          ]
        ]
      }
    ]
  },
  "/tools/water-pressure-regulator-cost-calculator": {
    "title": "Water pressure regulator cost calculator: what the line size does and does not decide",
    "sections": [
      {
        "heading": null,
        "paragraphs": [
          [
            {
              "text": "This water pressure regulator cost calculator starts from line size because that is what sets the valve body, fittings and labour time for a like-for-like prv replacement. It cannot see where your pressure reducing valve actually sits — at the meter, in a garage wall, or buried in a yard box — and access is often what separates a straightforward swap from a longer job. It also cannot see street pressure: homes on higher-pressure DFW water mains cycle their regulators harder, and a valve that has spent years holding back excess pressure may have already stressed supply lines, toilet fill valves and the water heater expansion tank behind it."
            }
          ]
        ]
      },
      {
        "heading": "Signs the regulator, not the fixtures, is the problem",
        "paragraphs": [
          [
            {
              "text": "A failing regulator usually announces itself across the whole house rather than at one tap: banging when a valve closes, a toilet that refills on its own, dripping relief discharge at the water heater, or pressure that reads normal in the morning and climbs overnight when neighbourhood demand drops. In newer pex plumbing systems the pipe itself tolerates pressure swings better than the fittings and fixture cartridges connected to it, so repeated small failures at different fixtures are a pattern worth testing with a gauge at a hose bib before replacing parts one by one. PlumbingHands is a free referral service; the independent provider who takes your job confirms pressure readings, scope and price on site."
            }
          ]
        ]
      },
      {
        "heading": "What to confirm before you approve the swap",
        "paragraphs": [
          [
            {
              "text": "Ask for the static pressure reading before and after, the size and type of the new valve, and whether an expansion tank check is included, because a new regulator on a closed system without working expansion control trades one problem for another. If pressure has already split a fitting or a supply line is actively leaking, shut off the main and use "
            },
            {
              "text": "burst pipe emergency repair in DFW",
              "href": "/services/burst-pipe-emergency"
            },
            {
              "text": " first; for slower damage — stained ceilings, a meter that never stops — start with "
            },
            {
              "text": "water leak repair in DFW",
              "href": "/services/water-leak-repair"
            },
            {
              "text": " and mention the regulator readings when you call."
            }
          ]
        ]
      }
    ]
  },
  "/cities/frisco": {
  "title": "No hot water in Frisco: when an electric tankless water heater stops keeping up",
  "sections": [
    {
      "heading": null,
      "paragraphs": [
        [
          {
            "text": "Frisco's newer subdivisions north of Main Street and west toward the Dallas North Tollway were built with high-efficiency expectations, and many homes run an electric tankless water heater or a gas unit sized for the original household. Trouble usually shows up as a pattern, not a single cold shower: water that runs hot, then lukewarm when a second shower or the dishwasher starts, or an on demand water heater that fires, stops, and fires again. That cycling often points to scale on the heat exchanger, a flow sensor reading low, or demand that has simply outgrown the unit since a bathroom was added. An instant hot water heater can only raise incoming water so far in one pass, and North Texas winter inlet water is colder than summer inlet water, so a marginal unit fails first on January mornings."
          }
        ],
        [
          {
            "text": "Before assuming the unit is finished, check the simple causes: a tripped breaker on one leg of an electric model, a closed gas valve after other work, a clogged inlet filter, or a recirculation pump that has stopped. Note any error code on the display and photograph it. PlumbingHands is a free referral service connecting Frisco homeowners with independent local providers; we do not repair heaters ourselves, so the provider who takes your job confirms diagnosis, scope and price in writing."
          }
        ]
      ]
    },
    {
      "heading": "Repair, descale, or replace: what decides it",
      "paragraphs": [
        [
          {
            "text": "The honest comparison starts with age, fuel and access. A tankless gas water heater in a garage with a clear vent run is a different job from an electric unit in an interior closet that needs panel capacity checked. Searches for the best tankless water heater usually skip the sizing question that matters most in Frisco: simultaneous demand at winter inlet temperature. Tankless water heater cost likewise depends less on the box than on gas line size, venting, condensate handling and whether electrical work is needed, which is why no responsible figure exists before someone sees the installation. If the unit is leaking from the heat exchanger rather than a fitting, shut off water and power or gas to it and treat it as urgent, because even a small leak above finished flooring spreads fast."
          }
        ],
        [
          {
            "text": "If hot water is out completely tonight, start with "
          },
          {
            "text": "24 hour plumber in Frisco",
            "href": "/cities/frisco/24-hour-emergency-plumber"
          },
          {
            "text": "; if the tankless unit is leaking, see "
          },
          {
            "text": "water heater emergency help in DFW",
            "href": "/services/water-heater-emergency"
          },
          {
            "text": " and check the unit's age first with the "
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
    }
  ]
},
  "/cities/irving": {
  "title": "Drain backups in Irving: drain cleaner, a drain auger, or a main-line problem?",
  "sections": [
    {
      "heading": null,
      "paragraphs": [
        [
          {
            "text": "Irving housing spans several eras, from older homes near downtown and along Irving Boulevard to later subdivisions toward Las Colinas and Valley Ranch, and drain behaviour follows the pipe age. In older cast-iron and early PVC systems, a slow kitchen or bathroom drain is often grease and soap narrowing the pipe wall, while a backup that appears in the lowest tub or shower when a toilet flushes points further out, toward the main line. Learning how to unclog a drain safely starts with that distinction: a single slow fixture is a local clog, but several fixtures backing up together is a sewer-side problem that no bottle will fix, and running more water only adds to what returns through the floor drain."
          }
        ],
        [
          {
            "text": "Homeowners often ask for the best drain cleaner as if strength were the answer. In older Irving pipes, harsh chemical drain cleaner can sit against a complete blockage, generate heat, and damage weakened joints or seals, while doing nothing to roots or a collapsed section. An enzyme drain cleaner is gentler and can help with organic build-up in a slow-but-flowing drain, but it needs time and a drain that still moves water. If a plunger and a cleaned trap do not restore flow, stop adding chemicals and tell whoever comes exactly what was poured in, because that changes how safely the line can be opened."
          }
        ]
      ]
    },
    {
      "heading": "When a cable beats a chemical",
      "paragraphs": [
        [
          {
            "text": "A drain auger, also sold as a plumbing snake, physically breaks or retrieves the obstruction, which is why it succeeds where liquids fail on hair, wipes and compacted grease. Small hand augers suit a bathroom sink or tub; a kitchen line or main line needs a larger cable and someone who can feel the difference between a soft clog and a hard obstruction. If the cable comes back with roots, mud or scale, the clog will return until the pipe defect behind it is addressed. PlumbingHands is a free referral service connecting Irving homeowners with independent local providers; we do not clear drains ourselves, so confirm scope and price with the matched provider before work begins."
          }
        ],
        [
          {
            "text": "Sewage coming back inside is urgent: stop running water and see "
          },
          {
            "text": "emergency drain cleaning in DFW",
            "href": "/services/emergency-drain-cleaning"
          },
          {
            "text": "; for the overnight version, use "
          },
          {
            "text": "24 hour emergency plumber help in DFW",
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
  "/cities/houston": {
  "title": "Water heater leaking in Houston: what the leak location tells you",
  "sections": [
    {
      "heading": null,
      "paragraphs": [
        [
          {
            "text": "Houston humidity hides early water heater trouble. A tank in a garage or utility closet can weep at a fitting for weeks before the stain shows, because damp air slows drying and the concrete slab wicks moisture sideways. Where the water appears matters: moisture at the top usually means a supply fitting, anode port or relief valve discharge; moisture at the base with rust streaks more often means the tank itself is corroding from inside, and that kind of water heater leaking does not get better with a fitting change. Photograph the data plate and the leak point, shut off the cold-water inlet above the tank, and switch off power or gas to the unit if water is near electrical parts or the burner."
          }
        ],
        [
          {
            "text": "Size and type shape the next decision. A 50 gallon electric water heater serving a large Houston household works hard through laundry, showers and dishwasher cycles, and sediment from hard water collects faster when the tank is never flushed. Water heater maintenance \u2014 flushing sediment, checking the anode rod, testing the relief valve \u2014 extends service life, but it cannot reverse a rusted-through tank wall. Knowing how to drain a water heater safely matters before any removal, because a full tank is heavy, the water can scald, and Houston garages often have no floor drain where the heater sits."
          }
        ]
      ]
    },
    {
      "heading": "Replacement cost is a scope question, not a sticker",
      "paragraphs": [
        [
          {
            "text": "Water heater replacement cost depends on fuel, size, venting, code-required pan and drain work, and whether a water heater expansion tank is present and still working on a closed system. Ask for the full scope in writing: removal of the old tank, new pan, relief discharge routing, expansion control and permit handling where required. PlumbingHands is a free referral service connecting Houston homeowners with independent local providers; we do not install heaters ourselves. A leak inside the home is a provider job, while a leak at the meter or in the street is a city report \u2014 keeping that boundary clear saves a wasted trip."
          }
        ],
        [
          {
            "text": "If water is spreading now, see "
          },
          {
            "text": "24 hour plumber in Houston",
            "href": "/cities/houston/24-hour-emergency-plumber"
          },
          {
            "text": "; to date the tank before deciding, use the "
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
    }
  ]
},
  "/cities/san-marcos": {
  "title": "Slow shower drains in San Marcos: cleaning the drain vs. reading the warning sign",
  "sections": [
    {
      "heading": null,
      "paragraphs": [
        [
          {
            "text": "San Marcos water is hard, and hard water leaves mineral scale inside pipes and fixtures, so a shower drain that slows gradually is often a mix of hair, soap curd and scale narrowing the opening. Knowing how to clean shower drain build-up starts at the surface: remove the shower drain cover, pull out the hair mat that collects on the crossbars, and flush with hot water. If the water then drains freely, the problem was local. A clogged shower drain that returns within weeks, gurgles when the toilet flushes, or backs up when another fixture runs is telling a different story \u2014 the restriction sits deeper, in the branch line or beyond, and surface cleaning only resets the clock."
          }
        ],
        [
          {
            "text": "To unclog shower drain lines without damaging older pipe, avoid forcing a large cable through a small shower trap or pouring repeated chemical doses into standing water. A small hand auger or a plastic hair tool suits the trap; anything beyond that needs the right cable size and a feel for the pipe. Rental homes near the university see this pattern often, because several occupants, long hair and hard water load a single shower branch heavily. Keep a simple strainer over the drain after cleaning; it is the cheapest prevention there is."
          }
        ]
      ]
    },
    {
      "heading": "When one slow shower means a bigger problem",
      "paragraphs": [
        [
          {
            "text": "How to unclog shower drain back-ups that involve the toilet or tub at the same time is a main-line question, not a shower question. Stop running water, check whether the lowest fixture in the home is where water returns, and treat sewage in a tub as urgent. Limestone ground and shifting soil around San Marcos can stress buried lines, so repeated backups in the same home deserve a camera look rather than another clearing. PlumbingHands is a free referral service connecting San Marcos homeowners with independent local providers; we do not clear drains ourselves, so confirm scope and price with the matched provider in writing."
          }
        ],
        [
          {
            "text": "For a backup tonight, see "
          },
          {
            "text": "emergency drain cleaning in DFW and Texas",
            "href": "/services/emergency-drain-cleaning"
          },
          {
            "text": "; if several fixtures are involved, read "
          },
          {
            "text": "main sewer line clog signs",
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
  "/services/emergency-drain-cleaning": {
  "title": "Hydrojet drain cleaning vs. a drain snake: choosing by what is in the pipe",
  "sections": [
    {
      "heading": null,
      "paragraphs": [
        [
          {
            "text": "Emergency drain cleaning starts with a diagnosis, not a tool. A clogged drain caused by hair, wipes or a single foreign object usually clears with a drain snake, which breaks or retrieves the obstruction. Grease-coated kitchen lines, scale-narrowed cast iron and root-intruded sewer lines are different: a cable punches a hole through the build-up and flow returns for a while, but the coating remains and the clog rebuilds. That is where hydrojet drain cleaning earns its place, using high-pressure water to scour the full pipe wall rather than drilling through the middle of the problem."
          }
        ],
        [
          {
            "text": "Hydro jet drain cleaning is not automatically the right answer, though. Jetting a fragile, corroded or partially collapsed drain pipe can worsen a weak section, which is why a camera inspection before jetting matters on older DFW lines. The honest sequence is: clear the immediate backup, inspect, then decide whether jetting, spot repair or replacement solves the cause. Ask what the camera showed and keep the footage or stills with your invoice. PlumbingHands is a free referral service connecting homeowners with independent local providers; we do not clear drains ourselves, so the matched provider confirms method, scope and price on site."
          }
        ]
      ]
    },
    {
      "heading": "What to do while you wait",
      "paragraphs": [
        [
          {
            "text": "Stop running water to the affected fixtures, and if sewage is returning through a tub or floor drain, stop flushing and running laundry entirely \u2014 every gallon added has to go somewhere. Do not pour chemical cleaner into a fully blocked line before a cable or jet arrives; it creates a hazard for the person opening the cleanout and rarely reaches the obstruction. A drain auger in untrained hands can also kink or punch through weakened pipe, so if the first gentle attempt fails, leave it. Note which fixtures back up and in what order; that pattern tells the provider where the restriction sits before any tool comes off the truck."
          }
        ],
        [
          {
            "text": "If the camera shows roots or a failed section, compare "
          },
          {
            "text": "sewer line repair in DFW",
            "href": "/services/sewer-line-repair"
          },
          {
            "text": "; for a backup tonight, use "
          },
          {
            "text": "24 hour emergency plumber help in DFW",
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
  "/cities/mansfield/emergency-drain-cleaning": {
  "title": "Drain snake, auger or hydro jet: choosing the right clearing method in Mansfield",
  "sections": [
    {
      "heading": null,
      "paragraphs": [
        [
          {
            "text": "A clogged drain in one Mansfield bathroom is a different problem from sewage rising in the lowest tub, and the tool that fixes the first can waste money on the second. A drain snake \u2014 the coiled cable most people picture, sometimes sold as a plumbing snake \u2014 is built to punch through a local blockage in a single fixture line: hair and soap in a shower, food and grease near a kitchen sink. A drain auger is the shorter, hand-cranked version made for toilets and tight traps. Neither one cleans the walls of a main sewer line, and neither tells you why the line blocked in the first place."
          }
        ],
        [
          {
            "text": "That distinction is how to unclog a drain without turning a small job into a repeat visit. If only one fixture is slow and the rest of the house drains normally, the clog is almost certainly local. If flushing a toilet gurgles in the tub, or the washing machine pushes water up through a floor drain, the blockage sits in the shared main line and fixture-level tools will not reach it."
          }
        ]
      ]
    },
    {
      "heading": "When hydro jet drain cleaning earns its keep",
      "paragraphs": [
        [
          {
            "text": "Hydro jet drain cleaning uses high-pressure water to scour grease, scale and root hairs off the inside of the pipe instead of merely poking a hole through them. In older Mansfield homes on expansive clay soil, where shifting ground leaves bellies and offsets in buried lines, that wall-cleaning matters: a snake can open a channel through grease that closes again within weeks, while jetting resets the pipe diameter. Jetting is not right for every line, though \u2014 fragile or already-cracked pipe should be camera-inspected first, because pressure that cleans sound pipe can worsen a break. Ask the provider whether a camera check comes before or after clearing, and compare the wider route in our "
          },
          {
            "text": "emergency drain cleaning in DFW",
            "href": "/services/emergency-drain-cleaning"
          },
          {
            "text": " service overview."
          }
        ]
      ]
    },
    {
      "heading": "What to do while you wait, and what to ask",
      "paragraphs": [
        [
          {
            "text": "Stop running water into a backed-up main line, keep people and pets out of sewage, and note which fixtures are affected and when it started \u2014 that pattern is the fastest diagnostic clue a provider gets. PlumbingHands is a free referral service connecting you with an independent local provider; we do not clear drains ourselves. When the provider arrives, ask three things: is this a fixture clog or a main-line clog, will a snake, auger or jet be used and why, and what would make the problem come back. If backups repeat across the house, read the signs of a "
          },
          {
            "text": "main sewer line clog",
            "href": "/services/main-sewer-line-clog"
          },
          {
            "text": " before approving a second clearing."
          }
        ]
      ]
    }
  ]
},
  "/guides/dfw-emergency-plumbing-costs": {
  "title": "Why two emergency quotes for the same DFW home can differ so much",
  "sections": [
    {
      "heading": null,
      "paragraphs": [
        [
          {
            "text": "Homeowners comparing emergency quotes often assume the higher number is padding. Sometimes it is \u2014 but often the two quotes are not for the same scope. One provider may price diagnosis only, another diagnosis plus repair; one may include cutting and patching access, another may leave drywall repair to you. Equipment choices widen the gap further. A tankless water heater cost quote, for example, bundles the unit, gas-line and venting changes and condensate handling, while a like-for-like tank swap reuses most of what is already there. Comparing totals without comparing scope is how the cheaper quote becomes the expensive job."
          }
        ],
        [
          {
            "text": "The same applies to water heater replacement cost generally: capacity, fuel type and location drive the number more than brand. A 50-gallon electric unit in a garage is a different job from a gas unit in an attic over a finished ceiling, where a leak during the swap is a ceiling repair as well. An electric water heater with failed elements may need parts, not replacement at all \u2014 which is why a written diagnosis before a replacement quote protects you."
          }
        ]
      ]
    },
    {
      "heading": "Efficiency choices change the quote, not just the bill",
      "paragraphs": [
        [
          {
            "text": "A heat pump water heater, a high-efficiency tankless water heater and a standard tank sit at very different price points and suit different homes. Heat pump models need air volume and condensate drainage; tankless models need gas capacity and venting; standard tanks are simplest where space and budget are tight. Ask which constraint is driving the recommendation in your home, and whether water heater maintenance on the existing unit \u2014 flushing sediment, checking the anode and expansion tank \u2014 could safely extend its life instead. The "
          },
          {
            "text": "water heater age lookup",
            "href": "/tools/water-heater-age-lookup"
          },
          {
            "text": " helps you judge whether repair money is going into a unit near the end of its service life."
          }
        ]
      ]
    },
    {
      "heading": "Getting a quote you can actually compare",
      "paragraphs": [
        [
          {
            "text": "Ask every provider for the same four lines: call-out or diagnostic fee and whether it is credited toward repair, labor, parts or equipment, and access or restoration work. Ask what could change the total after opening a wall or pulling a unit, and get that trigger in writing. PlumbingHands is a free referral service \u2014 we connect you with an independent local provider and do not set their prices \u2014 so the itemised quote is your contract, not our estimate. If the emergency is happening now, start with "
          },
          {
            "text": "24 hour emergency plumber help in DFW",
            "href": "/services/24-hour-emergency-plumber"
          },
          {
            "text": " and use the checklist above when the provider arrives."
          }
        ]
      ]
    }
  ]
},
  "/blog/can-homeowners-legally-do-their-own-plumbing-in-texas": {
  "title": "Where Texas homeowner plumbing ends and permitted pro work begins",
  "sections": [
    {
      "heading": null,
      "paragraphs": [
        [
          {
            "text": "Texas homeowners can legally do a surprising amount of their own bathroom plumbing \u2014 replacing a faucet, a toilet, supply lines, traps and many fixture-level repairs in a home they own and live in. The line is crossed when work changes the plumbing system itself: moving drain or vent lines, adding a bathroom, replacing a sewer line, or work on gas piping and water-heater venting. Those jobs generally need a permit and inspection, and many Texas cities require them to be done by, or under, a person holding a Texas plumbing license. Rules vary by city, so the permit counter in Dallas, Fort Worth, Plano or your own city is the authority \u2014 not a video, and not this page."
          }
        ],
        [
          {
            "text": "That is also why plumbing tools alone do not settle the question. Owning a torch, a press tool or a drain machine says nothing about whether the job needs inspection. A plumbing vent diagram will show you why vent sizing and slope matter, but a vent installed to a diagram and never inspected can still fail a home sale inspection years later, when unpermitted work surfaces and has to be opened up, corrected and documented under time pressure."
          }
        ]
      ]
    },
    {
      "heading": "The three risks DIY scope creep creates",
      "paragraphs": [
        [
          {
            "text": "First, safety: gas, venting and scald protection are unforgiving of small errors. Second, water damage: a slow leak inside a wall in Texas humidity does more harm than the repair you avoided paying for. Third, paperwork: insurers and buyers ask about permits, and pex plumbing or a repipe done without documentation can complicate both. None of that means every job needs a pro \u2014 it means the permit question should be asked before the wall is opened, not after. If you do hire out, "
          },
          {
            "text": "verify a Texas plumber's license",
            "href": "/guides/how-to-verify-a-texas-plumber-license"
          },
          {
            "text": " before anyone starts."
          }
        ]
      ]
    },
    {
      "heading": "A practical way to decide",
      "paragraphs": [
        [
          {
            "text": "Ask three questions. Does the work change pipe routes, sizes or fixtures count? Does it touch gas, venting or the sewer line? Would my city want to inspect it? A yes to any of them means call the permit office or get a provider quote first. PlumbingHands is a free referral service connecting homeowners with independent local providers; we do not perform plumbing work or issue permits. For urgent problems that cannot wait for a permit-office answer, see "
          },
          {
            "text": "24 hour emergency plumber help in DFW",
            "href": "/services/24-hour-emergency-plumber"
          },
          {
            "text": " and confirm scope and licensing directly with the provider."
          }
        ]
      ]
    }
  ]
},
  "/problems/kitchen-sink-backing-up": {
  "title": "Kitchen sink drain anatomy: where the clog actually sits",
  "sections": [
    {
      "heading": null,
      "paragraphs": [
        [
          {
            "text": "A kitchen sink drain fails in predictable places. The strainer and tailpiece catch food scraps first; the P-trap below holds grease that cools and narrows the passage; and the horizontal drain pipe running to the wall collects years of cooking fat that liquid drain cleaner rarely reaches in strength. That is why how to clean a sink drain properly starts with mechanical removal \u2014 clearing the trap and snaking the line \u2014 rather than repeated chemical pours that sit on top of a grease plug and can damage older pipe and disposal seals."
          }
        ],
        [
          {
            "text": "The dishwasher drain hose is the clue many homeowners miss. If the sink fills when the dishwasher drains, or dirty water appears in the dishwasher after the sink backs up, the shared section of drain below the hose connection is restricted. A clogged drain plug or a stuck disposal can mimic the same symptom, so check that the disposal runs and the stopper lifts fully before assuming a deep clog."
          }
        ]
      ]
    },
    {
      "heading": "Reading the pattern before you call",
      "paragraphs": [
        [
          {
            "text": "One slow kitchen sink with bathrooms draining normally points to a local grease clog. A kitchen sink that backs up when the washing machine runs, or gurgling in a nearby bathroom, points past the kitchen to the main line. The best drain cleaner for the first case is often patience plus a trap cleaning; for the second case no cleaner fixes a main-line blockage, and pouring more in only adds chemicals to water that may come back up. Compare the wider pattern in "
          },
          {
            "text": "emergency drain cleaning in DFW",
            "href": "/services/emergency-drain-cleaning"
          },
          {
            "text": " if more than the kitchen is affected."
          }
        ]
      ]
    },
    {
      "heading": "Keeping it from coming back",
      "paragraphs": [
        [
          {
            "text": "Scrape plates before rinsing, keep cooking grease out of the sink entirely, and run hot water after greasy washing-up so fat does not set in the trap. If backups return within weeks of a clearing, the line likely has a belly, heavy scale or root intrusion that clearing alone will not solve \u2014 ask for a camera look rather than a third clearing. PlumbingHands is a free referral service connecting you with an independent local provider; we do not clear drains ourselves. If sewage is rising elsewhere in the house, treat it as a main-line problem and read about an "
          },
          {
            "text": "outdoor cleanout overflowing",
            "href": "/problems/outdoor-cleanout-overflowing"
          },
          {
            "text": " before running more water."
          }
        ]
      ]
    }
  ]
},
  "/problems/outdoor-cleanout-overflowing": {
  "title": "Cleanout overflow vs yard drainage: two different water problems",
  "sections": [
    {
      "heading": null,
      "paragraphs": [
        [
          {
            "text": "An overflowing outdoor cleanout means the main sewer drain pipe leaving the house is blocked or surcharging \u2014 wastewater is taking the lowest exit it can find. That is a different problem from yard water that will not drain after a storm, which belongs to surface drainage: a storm drain, trench drain or french drain pipe moving rainwater away from the foundation. Confusing the two wastes money, because no amount of yard drainage work clears a blocked sewer line, and no sewer clearing fixes a yard that ponds against the slab every time it rains in DFW clay soil."
          }
        ],
        [
          {
            "text": "The contents tell you which problem you have. Sewage smell, toilet paper or grey water at the cleanout cap means sewer. Clear rainwater pooling in the yard with fixtures draining normally inside means surface drainage. A floor drain backing up indoors at the same time as the cleanout overflows confirms the main line, not the yard."
          }
        ]
      ]
    },
    {
      "heading": "Why cleanouts overflow in DFW homes",
      "paragraphs": [
        [
          {
            "text": "Roots seek the moisture at pipe joints, grease narrows older lines, and expansive clay movement leaves bellies where solids settle. A drain tile or french drain installation near the foundation can also mask the early signs, carrying away the first seepage until the blockage is complete. If the overflow repeats, clearing without a camera inspection is guesswork \u2014 ask whether the provider will camera the line and show you the cause, and compare routes with the "
          },
          {
            "text": "sewer line repair cost calculator",
            "href": "/tools/sewer-line-repair-cost-calculator"
          },
          {
            "text": " before approving excavation."
          }
        ]
      ]
    },
    {
      "heading": "What to do first",
      "paragraphs": [
        [
          {
            "text": "Stop running water inside, keep children and pets away from the overflow, and do not open a pressurised cleanout cap yourself \u2014 surcharging lines can release suddenly. Note whether neighbours have the same problem, which can point to a city main issue your provider or city utility needs to know about. PlumbingHands is a free referral service connecting you with an independent local provider; we do not clear or repair sewer lines ourselves. For a backup affecting fixtures inside as well, see "
          },
          {
            "text": "emergency drain cleaning in Mansfield",
            "href": "/cities/mansfield/emergency-drain-cleaning"
          },
          {
            "text": " for how main-line clearing is scoped, or the signs of a "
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
  // 22 Dec 2026 preview winner upgrades (bathtub + sewer camera).
  "/blog/bathtub-backing-up-when-toilet-flushes-what-causes-it": {
  "title": "Tub drain or shower drain: which one is really blocked?",
  "sections": [
      {"heading": "Septic tank or city main surcharge: the two causes outside the house", "paragraphs": [[{"text": "Two causes sit outside the bathroom entirely. On a septic system, a full tank, a clogged effluent filter, or a saturated drain field after heavy rain can push water back toward the lowest fixture, and the tub is often where it shows first; pumping records and the tank level decide that question, not a drain snake. On city sewer, a surcharged municipal main during a storm can do the same to a whole street at once, which is why neighbours backing up at the same time points away from your own line. Either way, stop flushing, keep wastewater contained, and say septic or street-wide on the call to 1-844-397-8298 so the matched provider brings the right equipment. PlumbingHands is a referral service and does not carry out the work."}]]},
    {
      "heading": null,
      "paragraphs": [
        [
          {
            "text": "In a lot of DFW homes the tub and shower sit back to back or share a bathroom group with the toilet, so the first question is which drain is actually holding water. A tub drain that gurgles, burps air, or lets dirty water rise when the toilet flushes is usually not blocked at the tub itself — the flush is pushing water and air against a restriction further down the shared line, and the tub is simply the lowest opening for it to show up in. Hair and soap build-up right under the bathtub drain stopper behaves differently: the tub drains slowly on its own, every time, but a toilet flush does not change anything. The shower drain tells the same story from the other side. If the shower pools around your ankles but the tub and toilet behave, the blockage is likely local to the shower branch. If shower, tub and toilet all react together — gurgling, slow drainage, a sewer smell in the bathroom — think shared line or main sewer first, especially in older Dallas and Fort Worth neighbourhoods where tree roots find ageing clay or cast-iron lines. That pattern is the one to treat as urgent, because each flush adds water the line cannot move. PlumbingHands can match you with a provider for a "
          },
          {
            "text": "sink and shower drain backup",
            "href": "/services/sink-and-shower-drain-backup"
          },
          {
            "text": ", and if more than one fixture is backing up, "
          },
          {
            "text": "emergency drain cleaning",
            "href": "/services/emergency-drain-cleaning"
          },
          {
            "text": " is the service to request rather than waiting it out."
          }
        ]
      ]
    },
    {
      "heading": "How to unclog a shower drain — and when to stop and call",
      "paragraphs": [
        [
          {
            "text": "If the shower is the only slow fixture, start at the surface: lift the shower drain cover, pull out the hair and soap mat underneath with gloves on, and flush with hot water. A cup plunger over the drain, with the overflow covered, can shift a shallow clog. Stop there if the water still will not move, if plunging makes the tub gurgle, or if dirty water appears anywhere else — those signs say the restriction is deeper than the shower branch, and forcing it can push wastewater into the tub. Chemical unclogging products are a poor bet once water is standing: they can splash back, sit in the trap, and still leave the shared-line blockage untouched. When the tub is the fixture backing up, start from the "
          },
          {
            "text": "bathtub drain backing up",
            "href": "/problems/bathtub-drain-backing-up"
          },
          {
            "text": " checks instead, and if a "
          },
          {
            "text": "main sewer line clog",
            "href": "/services/main-sewer-line-clog"
          },
          {
            "text": " is suspected, say so when you call 1-844-397-8298 so the matched provider arrives expecting a line problem, not a single-fixture one."
          }
        ]
      ]
    }
    ,{
      "heading": "Branch line or main sewer? Read the pattern before you call",
      "paragraphs": [[{"text": "Use the pattern, not guesswork. Only this bathroom affected and the sink still drains: likely a shared branch restriction past the sink tie-in. Several bathrooms, laundry or kitchen reacting together, gurgling in more than one room, or an outdoor cleanout holding water: treat it as a main drain or sewer problem until proven otherwise. Sewage in the tub is the stop line: stop flushing, stop laundry and dishwasher use, keep people and pets out of the water, and request urgent help. A blocked vent can gurgle and slow drainage, but venting alone rarely pushes wastewater up into the lowest fixture; dirty water rising means a physical restriction downstream. Tell the matched provider exactly which fixtures react, whether sewage appeared, and whether the cleanout was checked, so the visit starts at the right access point. PlumbingHands is a referral service and does not carry out the work."}]]
    }
  ]
},
  "/blog/sewer-camera-inspection-cost-dallas-fort-worth-what-it-finds": {
  "title": "What a sewer camera finds in a clogged drain — and what it cannot",
  "sections": [
      {"heading": "Sonde locating and clay-pipe joints: pin the spot before anyone digs", "paragraphs": [[{"text": "Ask whether the camera head carries a sonde (locator transmitter) and whether the provider will mark the line path and depth on the surface, not just show video. That mark is what turns footage into a dig plan: depth decides trench versus trenchless, and the spot decides whether the repair sits under a slab, a driveway, or open yard. In older DFW clay pipe, roots enter at joints between short pipe sections, so roots at one joint is a local question while roots at joint after joint usually means the line itself is at end of life. Get the video file, the marked location, and the depth in writing from the provider; PlumbingHands connects you with independent providers and does not carry out the inspection itself."}]]},
    {
      "heading": null,
      "paragraphs": [
        [
          {
            "text": "A sewer camera earns its keep when the same clogged drain keeps coming back. Snaking a line open tells you water is moving again; it does not tell you why it stopped. Run through a cleanout, the camera shows the inside of the drain pipe as it actually is: grease coating the walls of a kitchen line, roots feathering in at a joint, a cracked or offset section, scale narrowing an old cast-iron pipe, or a belly where the line sags and holds water. In DFW that picture matters because the causes stack up differently by neighbourhood — roots in older, tree-lined streets, shifting clay soils moving joints, and long runs under slabs where nobody wants to guess. The camera also has honest limits. It cannot see through standing water, it cannot judge pipe hidden behind a blockage it cannot pass, and a clear run today does not promise the line will stay clear if roots were only trimmed back. That is why the recording and a written report matter as much as the visit itself: ask the matched provider, before booking, whether video, defect locations and depths are included, so the next decision rests on evidence rather than a verbal summary. If roots are part of the picture, the "
          },
          {
            "text": "DFW sewer root intrusion",
            "href": "/guides/dfw-sewer-root-intrusion"
          },
          {
            "text": " guide explains how they get in and why they return."
          }
        ]
      ]
    },
    {
      "heading": "When the camera points to trenchless sewer line replacement",
      "paragraphs": [
        [
          {
            "text": "Sometimes the footage settles the argument in one pass. A collapsed section, repeated root entry at several joints, or a pipe wall that has lost its shape can make another cleaning a short-term rental rather than a repair — and that is when trenchless sewer line replacement enters the conversation, because it can renew the line with far less digging across a yard, driveway or slab edge. The camera findings decide whether that route is even suitable: the existing pipe’s condition, the line’s path and access points all have to support it, which is exactly what the inspection is for. Homeowners working out how to unclog a drain for the third time in a year should read that pattern plainly — repeated clogging is the line asking for diagnosis, not another temporary clearing. Before approving any replacement, compare the "
          },
          {
            "text": "trenchless sewer line repair cost guide",
            "href": "/cost-guides/sewer-line-repair-trenchless-cost"
          },
          {
            "text": ", run the numbers through the "
          },
          {
            "text": "sewer line repair cost calculator",
            "href": "/tools/sewer-line-repair-cost-calculator"
          },
          {
            "text": ", and confirm what "
          },
          {
            "text": "sewer line repair",
            "href": "/services/sewer-line-repair"
          },
          {
            "text": " options the matched provider can actually offer at your address. PlumbingHands connects you with providers and does not carry out the inspection or repair itself, so get the scope, the video and the price in writing from the provider you choose."
          }
        ]
      ]
    }
    ,{
      "heading": "Findings table: what each picture usually means next",
      "paragraphs": [[{"text": "Roots at joints: cutting or jetting clears today, joint repair or lining is the lasting question. Grease or scale with pipe still round: cleaning or descaling first. Standing water in one stretch: a belly or sag holding solids, re-grading may be needed. Offset joint: a ledge catching paper and wipes, spot repair territory. Cracks with shape kept: lining may fit. Flattened, collapsed or crumbling pipe: replacement routes, not another cleaning. Ask for access point used (cleanout, pulled toilet or roof vent), distance and depth of each defect, pipe material, video file, and whether the line was cleared before filming, because a camera cannot judge what standing water hides. Get scope and price in writing from the provider; PlumbingHands does not inspect or repair."}]]
    }
  ]
},
  "/services/sink-and-shower-drain-backup": {
    "title": "How to clean a shower drain without making a clogged shower drain worse",
    "sections": [
      {"heading": "Identify the shower drain cover first", "paragraphs": [[{"text": "How to clean shower drain problems starts with the drain type, not a pour-in product. A flat grid with screws is a strainer, a knob you push or twist is a pop-up stopper, and a lever on the overflow plate is a trip lever. Hair and soap scum usually mat together just below that cover, which is why a shower drain can slow down while every other fixture in the DFW home still drains normally."}]]},
      {"heading": "How to unclog a shower drain in the right order", "paragraphs": [[{"text": "Remove the cover, keep screws out of the drain, and pull the hair mat out with gloves or a barbed plastic drain tool. Flush with hot tap water, not boiling water, then plunge with the overflow covered if water still stands. A hand auger is the next step for a clog past the trap. Skip chemical drain cleaners where you can: they pool against a hair clog, can damage thin plastic pipe, and make later auger work hazardous. If you already used one, tell the provider before work starts."}]]},
      {"heading": "When a clogged shower drain is not a shower problem", "paragraphs": [[{"text": "Stop DIY and get help when the backup returns within days, several fixtures drain slowly together, a toilet gurgles when the shower runs, or sewage appears at the lowest drain. That pattern points past the shower branch toward the main line, and repeated plunging will not fix it. Compare the signs in our "},{"text": "main sewer line clog guide","href": "/services/main-sewer-line-clog"},{"text": " before paying for repeated drain clearing. PlumbingHands is a referral service connecting DFW homeowners with independent local providers; it does not perform the work itself."}]]}
    ]
  },
  "/blog/shower-water-suddenly-scalding-or-freezing-what-it-means": {
    "title": "60-second triage: scalding, freezing, or fading shower water",
    "sections": [
      {"heading": "Anti-scald protection: ASSE 1016 valves and the 120-degree check", "paragraphs": [[{"text": "Pressure-balancing and thermostatic shower valves built to ASSE 1016 are designed to limit temperature swings when pressure changes elsewhere in the house; a valve that no longer does that has lost its anti-scald protection, whatever the water heater setting says. As a household check, many plumbing codes and manufacturers treat about 120 degrees Fahrenheit at the fixture as the upper target for shower water, so a shower that runs well above that, or swings toward it without warning, needs the valve and the heater setting checked together. Confirm the exact requirement for your city and valve model with the matched provider; PlumbingHands is a referral service, not the plumber who opens the wall."}]]},
      {"heading": "Match the trigger to the cause", "paragraphs": [[{"text": "Scalding when a toilet flushes or a washer fills usually means cold pressure dropped and the pressure-balance spool in the shower valve is jammed or worn. Turning cold after three to five minutes and staying cold points more toward the water heater: sediment, a broken dip tube, or a failed lower element. Alternating hot and cold every 15 to 30 seconds on a tankless unit is the classic cold-water sandwich or a scaled heat exchanger and flow sensor. Timing is the diagnostic, so note the trigger, how fast the swing happens, and whether other fixtures were running."}]]},
      {"heading": "Scald risk comes before diagnosis", "paragraphs": [[{"text": "If the shower can swing to genuinely scalding water, stop using it for children or anyone with reduced sensation until the valve is checked. A working pressure-balancing valve should hold temperature within a small change when a toilet flushes; a wild swing means anti-scald protection is not doing its job. Homes with original pre-1990s valves may have no anti-scald protection at all. Check the water heater setting as part of the visit, and read our "},{"text": "water heater age lookup","href": "/tools/water-heater-age-lookup"},{"text": " if the tank age is unknown. PlumbingHands is a referral service, not the plumber who opens the wall."}]]}
    ]
  },
  "/guides/dfw-polybutylene-pipe-replacement": {
    "title": "Confirm polybutylene in ten minutes: PB2110, fittings, and where to look",
    "sections": [
      {"heading": "The markings decide, not the colour alone", "paragraphs": [[{"text": "Polybutylene supply pipe in DFW homes built roughly from 1978 to 1995 is usually gray and flexible, but colour alone proves nothing. Look for the PB2110 stamp on exposed runs at the water heater, near the main shutoff and meter entry, under sinks where stubs enter the wall, behind toilets, and in attic runs above the garage in slab homes. Copper stub-outs under a sink can hide polybutylene inside the wall, so follow the pipe to where it disappears. Photograph markings and fittings before any repipe quote."}]]},
      {"heading": "Why fittings and attic heat matter in North Texas", "paragraphs": [[{"text": "Chlorine and chloramine in city water slowly embrittle polybutylene from the inside, while acetal plastic fittings and crimp bands fail on their own schedule. Hot attic runs age faster, and a fitting failure overhead can release water through ceilings before anyone notices. Warning signs include repeated small leak repairs, ceiling stains under attic lines, blistering or flaking pipe, and insurer or inspector flags at resale. One failed section means the rest of the system is the same age and saw the same water. Compare routes in the "},{"text": "repipe cost calculator","href": "/tools/repipe-cost-calculator"},{"text": " and verify any provider in the "},{"text": "Texas plumber license lookup guide","href": "/guides/how-to-verify-a-texas-plumber-license"},{"text": ". PlumbingHands connects homeowners with independent local providers and does not repipe homes itself."}]]}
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
  "/cities/plano/24-hour-emergency-plumber": [
    {
      "question": "Does east Plano versus west Plano change the emergency call?",
      "answer": "Yes. Older east and central Plano homes more often have aging copper, galvanised lines and root-prone laterals, while west Plano's newer PEX and tankless systems fail at fittings and valves. Naming your side of the city and build year helps the provider arrive prepared."
    },
    {
      "question": "My Plano home was built in the early 1990s. What should I mention?",
      "answer": "Mention the build year. Homes from that era may have grey polybutylene supply pipe that fails at fittings, so a sudden leak should be checked with that in mind before assuming a fixture problem."
    },
    {
      "question": "Is a tankless lockout in Plano an emergency?",
      "answer": "Not usually, unless water is leaking. A lockout with no leak can often wait for a daytime slot; spreading water cannot. Shut off water to the unit if it is leaking and call for emergency help."
    },
    {
      "question": "How does the free referral work in Plano?",
      "answer": "PlumbingHands connects you with an independent local provider and does not do the repair itself. Confirm arrival time, scope and price directly with that provider before work begins."
    }
  ],
  "/cities/arlington/24-hour-emergency-plumber": [
    {
      "question": "Why do Arlington homes get copper pinhole leaks?",
      "answer": "Much of Arlington was built in the 1970s to 1990s slab boom, so original copper is now at an age where pinholes appear. Several leaks close together suggest broader line thinning rather than isolated bad luck."
    },
    {
      "question": "Should I use drain cleaner on a backed-up Arlington drain?",
      "answer": "Avoid it once a backup has started. It rarely reaches a main-line blockage, can harm older pipe, and makes the job hazardous for whoever opens the line next."
    },
    {
      "question": "What slab leak signs should I act on tonight?",
      "answer": "A meter moving with fixtures closed, warm flooring, or running-water sounds with nothing on. A pressurised slab leak erodes soil continuously, so arrange location help rather than waiting for visible damage."
    },
    {
      "question": "How does the free referral work in Arlington?",
      "answer": "PlumbingHands connects you with an independent local provider and does not perform the repair. Confirm credentials, arrival and price directly with that provider."
    }
  ],
  "/cities/mckinney/24-hour-emergency-plumber": [
    {
      "question": "Does historic downtown McKinney differ from the subdivisions?",
      "answer": "Yes. Downtown homes have older lines and root-prone laterals; newer subdivisions run PEX where fitting failures and settling are likelier. Naming your area and build year speeds diagnosis."
    },
    {
      "question": "Why do McKinney water heaters fail early?",
      "answer": "Very hard water builds scale inside tanks faster, insulating the bottom and shortening anode life. Rumbling plus rusty hot water near end of expected life points to replacement planning."
    },
    {
      "question": "40 gallon or 50 gallon replacement tank?",
      "answer": "Match household demand and the existing installation where possible. A 40 gallon unit suits many smaller homes; 50 gallon fits larger households. Note size and age from the data plate before calling."
    },
    {
      "question": "How does the free referral work in McKinney?",
      "answer": "PlumbingHands connects you with an independent local provider and does not do the work itself. Confirm arrival, scope and price directly with that provider."
    }
  ],
  "/cities/frisco/24-hour-emergency-plumber": [
    {
      "question": "What plumbing emergencies are common in newer Frisco homes?",
      "answer": "PEX manifold and fitting failures, appliance connection leaks, tankless lockouts and settling stress in homes under five years old, rather than aging-copper failures."
    },
    {
      "question": "My tankless heater locked out on a cold morning. Emergency?",
      "answer": "Usually not, unless it is leaking. Scale, condensate or gas supply issues commonly cause lockouts. If water is spreading, shut off water to the unit and call for emergency help."
    },
    {
      "question": "What should I have ready in an HOA subdivision?",
      "answer": "Gate codes, shutoff location, parking access and whether your row shares a shutoff. Those details remove the most common arrival delays in dense Frisco developments."
    },
    {
      "question": "How does the free referral work in Frisco?",
      "answer": "PlumbingHands connects you with an independent local provider and does not perform the repair. Confirm arrival time, scope and price directly with that provider."
    }
  ],
  "/cities/carrollton/24-hour-emergency-plumber": [
    {
      "question": "Why do Carrollton plumbing problems cluster by street?",
      "answer": "The city was tract-built rapidly in the 1970s and early 1980s, so neighbouring homes share original materials and reach failure age together. Mention build era and recent street repairs when you call."
    },
    {
      "question": "Is yard flooding after rain a plumbing emergency?",
      "answer": "Standing yard water is usually drainage work such as a french drain, planned in daylight. Sewage at a cleanout or floor drain is the emergency pattern and needs immediate help."
    },
    {
      "question": "How should I clear a slow shower drain?",
      "answer": "Mechanically: remove the cover, pull the hair and scale clog, and flush. Chemicals can harm older tract-era pipe and rarely clear the mat causing the slowdown."
    },
    {
      "question": "How does the free referral work in Carrollton?",
      "answer": "PlumbingHands connects you with an independent local provider and does not do the repair itself. Confirm credentials, timing and price directly with that provider."
    }
  ],
  "/cities/arlington": [
    {
      "question": "Can I clear a clogged drain myself in Arlington?",
      "answer": "A single slow sink or shower usually responds to a plunger, trap cleaning or a short hand snake. Several fixtures backing up together, or sewage at the lowest drain, needs a professional cable or camera instead."
    },
    {
      "question": "Is chemical drain cleaner safe in older Arlington homes?",
      "answer": "Use caution with aging cast iron or galvanized lines. Chemicals sit on complete blockages, generate heat, and make opening the line hazardous. Mechanical clearing is safer and shows what caused the clog."
    },
    {
      "question": "How do I know if it is a main sewer problem?",
      "answer": "Multiple fixtures affected at once, gurgling toilets when other fixtures drain, or backup at a floor drain or cleanout all point beyond one fixture toward the branch or main line."
    },
    {
      "question": "What should I tell PlumbingHands when I call?",
      "answer": "Which fixtures are affected, whether the lowest drain is backing up, and your Arlington neighborhood. PlumbingHands is a free referral service, so the independent provider who accepts the job confirms scope and timing."
    }
  ],
  "/cities/dallas": [
    {
      "question": "Is a tankless water heater worth it in Dallas?",
      "answer": "It suits high simultaneous demand and long tenure, provided gas, venting or panel capacity support it. At natural replacement time the conversion case is strongest; mid-life, repair often wins."
    },
    {
      "question": "Why does tankless water heater cost vary so much?",
      "answer": "Equipment is only part of it. Gas-line upsizing, venting, condensate drainage and electrical work differ by house, so itemised written quotes are the only fair comparison."
    },
    {
      "question": "Do tankless units need maintenance in Dallas water?",
      "answer": "Yes. Hard water scales the heat exchanger, so periodic descaling protects flow and efficiency. Skipping it is a common cause of early error codes."
    },
    {
      "question": "What details help when I call?",
      "answer": "Bathrooms running at once, gas or electric, and where the current heater sits. PlumbingHands is a free referral service connecting you with an independent local provider."
    }
  ],
  "/cities/plano": [
    {
      "question": "How do I unclog a shower drain without chemicals?",
      "answer": "Remove the cover, pull the hair mat from the drain cross, flush with hot water, and use a barbed strip or small hand cable if it recurs. That clears most Plano shower clogs."
    },
    {
      "question": "Why does my shower drain keep slowing down?",
      "answer": "Hair and soap rebuild the mat, or the restriction sits deeper in the branch line. Recurrence within weeks after proper clearing deserves a cable or camera look."
    },
    {
      "question": "Shower, tub and toilet all slow — what does that mean?",
      "answer": "That pattern points past individual fixtures to a branch or main-line restriction. Stop adding water and get the line checked rather than snaking each fixture."
    },
    {
      "question": "What should I tell the provider?",
      "answer": "One fixture or several, and whether the home is older east-side or newer west-side Plano stock. PlumbingHands is a free referral service; the independent provider confirms scope."
    }
  ],
  "/cities/mckinney": [
    {
      "question": "40 gallon or 50 gallon water heater for a McKinney family?",
      "answer": "Most family homes running showers, laundry and dishes together suit 50 gallons. Smaller households or tight closets can do well with 40 gallons and faster recovery."
    },
    {
      "question": "My water heater is leaking from the bottom. Repair or replace?",
      "answer": "Leaks from fittings or valves are often repairable. A tank body leaking through corrosion is a replacement. Shut off the cold inlet and note exactly where water appears."
    },
    {
      "question": "Do I need a water heater expansion tank?",
      "answer": "In a closed plumbing system, yes — it absorbs thermal expansion and protects valves and fixtures from pressure spikes. Ask the provider to check yours at replacement."
    },
    {
      "question": "What should I have ready when I call?",
      "answer": "Tank size, fuel, location, age from the data plate, and whether water is actively leaking. PlumbingHands is a free referral service connecting you with an independent provider."
    }
  ],
  "/cities/richardson": [
    {
      "question": "Why do drain flies keep coming back after drain cleaner?",
      "answer": "Cleaner rarely removes the biofilm where larvae breed. Scrub the pipe walls and trap, clear overflow channels, then use an enzyme treatment over several nights."
    },
    {
      "question": "How do I find which drain is breeding flies?",
      "answer": "Tape over suspect drains overnight. Flies stuck to the underside confirm the source, including guest sinks and floor drains that rarely flush."
    },
    {
      "question": "Are drain gnats a sewer problem?",
      "answer": "Usually they are a local biofilm problem. Several fixtures backing up together is different — that suggests a branch or main-line issue needing a cable or camera."
    },
    {
      "question": "When should I call instead of treating it myself?",
      "answer": "When cleaning and enzyme treatment fail, drains are also slow, or backups appear. PlumbingHands is a free referral service connecting Richardson homeowners with independent providers."
    }
  ],
  "/cities/garland": [
    {
      "question": "Is a heat pump water heater a good fit in Garland?",
      "answer": "Often yes in a warm garage with enough air volume and a condensate drain. Ask about recovery speed on cold mornings if your household runs back-to-back showers."
    },
    {
      "question": "Electric or gas water heater — which should I choose?",
      "answer": "Fuel already at the house usually decides. Electric is the simplest like-for-like swap; gas recovers faster where a suitable line and venting exist."
    },
    {
      "question": "What is a hybrid water heater?",
      "answer": "A heat-pump unit with resistance backup for heavy demand. It is usually the practical efficiency upgrade over a standard electric tank."
    },
    {
      "question": "What should I tell PlumbingHands?",
      "answer": "Current fuel and size, where the unit sits, and whether it leaks or is simply dead. PlumbingHands is a free referral service; the independent provider confirms scope and timing."
    }
  ],
  "/cities/frisco": [
  {
    "question": "Why does my tankless water heater run lukewarm when two showers run?",
    "answer": "Simultaneous demand may exceed what the unit can heat in one pass, especially with cold winter inlet water, or scale may be limiting the heat exchanger. A provider can test flow, error codes and sizing before recommending repair or replacement."
  },
  {
    "question": "Does PlumbingHands repair tankless heaters in Frisco?",
    "answer": "No. PlumbingHands is a free referral service connecting you with independent local providers. The matched provider confirms diagnosis, scope and price in writing."
  }
],
  "/cities/houston": [
  {
    "question": "My water heater leaks at the base. Can it be repaired?",
    "answer": "Base leaks with rust usually mean the tank wall is corroding and replacement is the honest answer. Leaks at top fittings or the relief valve may be repairable. Shut off the inlet and photograph the data plate."
  },
  {
    "question": "Does PlumbingHands install water heaters in Houston?",
    "answer": "No. PlumbingHands is a free referral service connecting you with independent local providers, who confirm scope, warranty and price in writing."
  }
],
  "/services/emergency-drain-cleaning": [
  {
    "question": "Is hydrojetting better than snaking?",
    "answer": "It depends on the cause. A snake suits hair, wipes and single obstructions; hydrojetting scours grease, scale and roots from the full pipe wall. Fragile or collapsed pipe should be camera-inspected first."
  },
  {
    "question": "Does PlumbingHands perform drain cleaning?",
    "answer": "No. PlumbingHands is a free referral service connecting you with independent local providers, who confirm method, scope and price on site."
  }
],
  "/cities/irving": [
  {
    "question": "Is chemical drain cleaner safe in older Irving homes?",
    "answer": "Harsh chemicals can damage weakened joints and do nothing for roots or collapsed pipe. Enzyme products suit slow-but-flowing drains; a full backup or several fixtures backing up together needs a cable and a diagnosis."
  },
  {
    "question": "Does PlumbingHands clear drains in Irving?",
    "answer": "No. PlumbingHands is a free referral service connecting you with independent local providers, who confirm scope and price before work begins."
  }
],
  "/cities/san-marcos": [
  {
    "question": "Why does my shower drain clog again weeks after cleaning?",
    "answer": "The restriction likely sits deeper than the trap, or hard-water scale keeps narrowing the branch. Repeated clogs, gurgling or backups in other fixtures deserve a camera inspection rather than another surface cleaning."
  },
  {
    "question": "Does PlumbingHands clear drains in San Marcos?",
    "answer": "No. PlumbingHands is a free referral service connecting you with independent local providers, who confirm scope and price before work begins."
  }
],
  "/cities/mansfield/emergency-drain-cleaning": [
  {
    "question": "Is a drain snake enough for a Mansfield main-line backup?",
    "answer": "Usually not. A drain snake or plumbing snake clears a local fixture clog; a main-line backup affecting several fixtures needs main-line clearing, often hydro jet drain cleaning after a camera check. PlumbingHands is a free referral service \u2014 confirm the method and scope with the independent local provider."
  },
  {
    "question": "When is hydro jet drain cleaning the wrong choice?",
    "answer": "When the pipe is cracked, collapsed or fragile. High-pressure water cleans sound pipe well but can worsen a break, so ask for a camera inspection first if the line is old or backups keep returning."
  },
  {
    "question": "How do I know if my clogged drain is local or main-line?",
    "answer": "One slow fixture with the rest of the house draining normally is local. Gurgling, sewage in the lowest tub or backups when the washer runs point to the main line \u2014 stop running water and get it scoped."
  }
],
  "/guides/dfw-emergency-plumbing-costs": [
  {
    "question": "Why do emergency plumbing quotes differ between providers?",
    "answer": "Scope differs: diagnosis only versus diagnosis plus repair, access and patching included or excluded, and equipment choices such as tankless versus tank. Ask for the same itemised lines from every provider. PlumbingHands is a free referral service and does not set provider prices."
  },
  {
    "question": "Is a tankless water heater cost quote comparable to a tank swap?",
    "answer": "Not directly. Tankless quotes often bundle gas-line, venting and condensate work, while a like-for-like tank replacement reuses existing connections. Compare scope line by line, not just totals."
  },
  {
    "question": "Could maintenance avoid a water heater replacement cost?",
    "answer": "Sometimes. Flushing sediment and checking the anode and expansion tank can extend a sound unit's life, but age and tank condition decide. Check the unit's age first, then ask the provider to justify repair versus replacement in writing."
  },
  {
    "question": "What should an emergency plumbing quote itemise?",
    "answer": "Diagnosis, parts, labour, access and patching, after-hours terms, warranty, and the provider licence number, each as its own line. PlumbingHands is a free referral service and does not set provider prices, so compare the same lines from every provider before approving work."
  },
  {
    "question": "Is the call-out fee included in the repair price?",
    "answer": "It depends on the provider: some credit the diagnostic fee toward the repair, others charge it separately. Ask before dispatch, and get the answer with the written scope so the total you approve is the total you expect."
  },
  {
    "question": "Does patching drywall or flooring come with the plumbing price?",
    "answer": "Usually not. The plumbing scope stops the leak and repairs the pipe; drywall, flooring and cabinet restoration is normally a separate contractor and a separate line. Confirm who patches what before work starts, not after."
  }
],
  "/blog/can-homeowners-legally-do-their-own-plumbing-in-texas": [
  {
    "question": "Can a Texas homeowner replace their own toilet and faucets?",
    "answer": "Generally yes, in a home you own and live in, fixture-level bathroom plumbing like toilets, faucets, traps and supply lines is typically homeowner work. City rules vary, so confirm with your local permit office. PlumbingHands is a free referral service, not a permit authority."
  },
  {
    "question": "What plumbing work usually needs a permit in Texas?",
    "answer": "Work that changes the system: moving drain or vent lines, adding fixtures or a bathroom, sewer-line replacement, and gas or water-heater venting work. Many cities require a Texas plumbing license for that scope."
  },
  {
    "question": "Do plumbing tools or a plumbing vent diagram make DIY work legal?",
    "answer": "No. Tools and diagrams do not replace permit and inspection requirements. Unpermitted system changes can surface at home sale or insurance review and have to be corrected and documented then."
  }
],
  "/problems/kitchen-sink-backing-up": [
  {
    "question": "Why does my kitchen sink back up when the dishwasher runs?",
    "answer": "The dishwasher drain hose joins the sink drain, so a restriction below that connection pushes dishwasher water up into the sink. The shared drain section, often grease-narrowed, needs mechanical clearing. PlumbingHands is a free referral service \u2014 confirm scope with the local provider."
  },
  {
    "question": "Is drain cleaner the best way to clean a sink drain?",
    "answer": "Rarely for grease clogs. Cleaner sits on top of a grease plug in the trap or horizontal line and can harm older pipe and seals. Trap cleaning and snaking remove the blockage instead."
  },
  {
    "question": "When is a kitchen sink backup a main-line problem?",
    "answer": "When other fixtures gurgle or back up too, or the sink fills as the washing machine drains. That pattern points past the kitchen to the main line and needs main-line clearing, not sink-level fixes."
  }
],
  "/problems/outdoor-cleanout-overflowing": [
  {
    "question": "What does an overflowing outdoor cleanout mean?",
    "answer": "The main sewer drain pipe is blocked or surcharging and wastewater is exiting at the lowest point. Stop running water inside and keep people and pets away. PlumbingHands is a free referral service connecting you with an independent local provider."
  },
  {
    "question": "Is a cleanout overflow the same as a yard drainage problem?",
    "answer": "No. Sewage at the cleanout is a sewer-line blockage; clear rainwater ponding in the yard is surface drainage handled by a storm drain, trench drain or french drain pipe. The fix and the provider scope differ."
  },
  {
    "question": "Should I open the cleanout cap myself?",
    "answer": "No. A surcharging line can release suddenly when the cap is loosened. Note which fixtures are affected, check whether neighbours have the same issue, and let the provider open and scope it."
  }
],
  // 22 Dec 2026 preview winner FAQs (bathtub + sewer camera).
  "/blog/bathtub-backing-up-when-toilet-flushes-what-causes-it": [
  {
    "question": "Why does my tub drain back up when the toilet flushes?",
    "answer": "The tub, toilet and often the shower share a drain line. If that shared line or the main sewer is partly blocked, a flush pushes water and air back toward the lowest opening — usually the tub. Gurgling, sewer smell or several slow fixtures confirm it is a line problem, not just the tub."
  },
  {
    "question": "Is a slow shower drain the same problem as a tub backing up?",
    "answer": "Not always. A shower that pools on its own is often hair and soap under the shower drain cover. A tub that rises when the toilet flushes points deeper, to the shared line. If both happen together, treat it as one shared blockage."
  },
  {
    "question": "How do I unclog a shower drain safely at home?",
    "answer": "Lift the shower drain cover, remove the hair mat with gloves, flush with hot water, and try a cup plunger with the overflow covered. If the tub gurgles while you plunge or dirty water appears, stop — the clog is deeper than the shower branch."
  },
  {
    "question": "When is a bathtub drain backup an emergency?",
    "answer": "When wastewater is rising, more than one fixture is affected, the only toilet in the home cannot be used, or water is spreading where it can damage flooring. Stop using the affected bathroom and request help rather than flushing again to test it."
  },
  {
    "question": "Can I keep using the toilet if only the tub backs up?",
    "answer": "No. The tub rising on a flush means the shared line is already restricted, and each extra flush pushes more wastewater toward the tub. Stop using that bathroom until the line level is diagnosed."
  },
  {
    "question": "Does a septic system change what a tub backup means?",
    "answer": "It can. On septic, several fixtures reacting together can point to a full tank or a blocked outlet as well as a house line blockage. Tell the provider the home is on septic and when the tank was last pumped, so the diagnosis starts at the right level."
  }
],
  "/blog/sewer-camera-inspection-cost-dallas-fort-worth-what-it-finds": [
  {
    "question": "Should I book a sewer camera inspection before or after unclogging a drain?",
    "answer": "If the drain is fully backed up, clearing it first may be the only way to get the camera through. If it drains but keeps clogging, camera first is usually smarter — you see the cause before paying to clear the same blockage again."
  },
  {
    "question": "What does a sewer camera show inside a drain pipe?",
    "answer": "Grease build-up, root entry at joints, cracks, offsets, scale, bellies holding water, and where each defect sits along the line. It cannot see through standing water or past a blockage it cannot pass, which is why the video and written report should be part of the booking."
  },
  {
    "question": "When does a camera inspection lead to trenchless sewer line replacement?",
    "answer": "When the footage shows damage cleaning cannot fix — a collapsed section, roots entering at several joints, or a pipe that has lost its shape — and the line’s condition and access suit a trenchless method. The inspection findings, not a sales pitch, should make that call."
  },
  {
    "question": "My drain keeps clogging after cleaning. Is a camera worth it?",
    "answer": "Yes — repeat clogging is the strongest reason to look. Cleaning restores flow; a camera explains why flow keeps failing, so you can choose between maintenance, repair or replacement with evidence instead of guessing."
  }
],
  "/services/sink-and-shower-drain-backup": [
    {"question": "How do I clean a shower drain safely?", "answer": "Identify the cover type, remove it, pull hair out mechanically with gloves or a barbed plastic tool, flush with hot tap water, then plunge with the overflow covered if needed. Avoid boiling water in plastic drains and avoid chemical cleaners where possible."},
    {"question": "Why does my shower drain keep clogging after cleaning?", "answer": "A clog that returns within days, or slow drainage at several fixtures, usually sits deeper than the shower trap or in the main line. That pattern needs auger or camera diagnosis, not repeated surface cleaning."},
    {"question": "Does a shower drain cover stop clogs?", "answer": "A hair catcher over the drain cover reduces how much hair enters the trap. Empty it after showers and clean below the cover monthly to keep flow normal."}
  ],
  "/blog/shower-water-suddenly-scalding-or-freezing-what-it-means": [
    {"question": "Why does shower water get scalding when a toilet flushes?", "answer": "Cold pressure drops during the flush. If the pressure-balance spool is jammed by mineral scale, hot flow is not reduced to match, so temperature spikes. That is a scald risk and a valve repair, not a water heater setting alone."},
    {"question": "Why does the shower turn cold after a few minutes?", "answer": "A shower that starts hot then stays cold after three to five minutes often points to the water heater: sediment, a broken dip tube, or a failed lower element, rather than the shower handle."}
  ],
  "/guides/dfw-polybutylene-pipe-replacement": [
    {"question": "How can I confirm polybutylene pipe in my DFW home?", "answer": "Look for gray flexible supply pipe stamped PB2110 at the water heater, main shutoff, under sinks, behind toilets, and in attic runs. Photograph the markings and fitting type before getting repipe quotes."},
    {"question": "Must polybutylene pipe be replaced immediately?", "answer": "No law cited here requires immediate replacement, but leak, insurance, and resale risk are why many owners plan a repipe. A prior fitting failure is a stronger warning because the remaining pipe is the same age."},
    {"question": "How do I tell polybutylene from PEX or PVC?", "answer": "Polybutylene supply pipe is usually gray and flexible with a PB2110 stamp; PEX is commonly red, blue, or white with PEX markings, and PVC is rigid white drain or supply pipe with printed size and schedule. The stamp decides, not colour alone, so photograph any markings before a quote."},
    {"question": "Will insurance cover a polybutylene leak in Texas?", "answer": "Coverage depends on the policy wording, the cause, and whether damage was sudden or gradual; some insurers also ask about polybutylene at renewal or resale. Ask your insurer in writing what is covered and keep photos of markings, fittings, and any prior repairs with the answer."},
    {"question": "Can I replace only the failed section?", "answer": "A spot repair can stop one leak, but the remaining pipe and fittings are the same age and saw the same water and attic heat. Compare a spot repair against a full repipe route in writing, including how walls and ceilings are opened and restored."},
    {"question": "What should a repipe quote itemise?", "answer": "Ask for the pipe material, fixture count, access and patching scope, water heater and shutoff work, permit responsibility, warranty terms, and the provider licence number, each as a separate line. Confirm the total in writing before work starts; PlumbingHands is a referral service and does not repipe homes itself."}
  ],
};

export const contextualInterlinks: Record<string, ContextualLink[]> = {
  "/cities/garland": [
    {
      "prefix": "For the overnight version, see ",
      "anchor": "emergency plumber help across DFW",
      "href": "/services/24-hour-emergency-plumber"
    }
  ],
  "/cities/richardson": [
    {
      "prefix": "For the overnight version, see ",
      "anchor": "emergency plumber help across DFW",
      "href": "/services/24-hour-emergency-plumber"
    },
    {"prefix": "Neighbouring Irving backup tonight? See ", "anchor": "emergency plumber in Irving, TX", "href": "/cities/irving"}
  ],
  "/cities/dallas": [
    {
      "prefix": "North Dallas homeowners also use ",
      "anchor": "emergency plumber in Richardson, TX",
      "href": "/cities/richardson"
    },
    {
      "prefix": "For the overnight version, see ",
      "anchor": "24 hour emergency plumber in Dallas",
      "href": "/cities/dallas/24-hour-emergency-plumber"
    }
  ],
  "/blog/can-homeowners-legally-do-their-own-plumbing-in-texas": [
    {
      "prefix": "For a city-level starting point, see ",
      "anchor": "emergency plumber in Dallas, TX",
      "href": "/cities/dallas"
    },
    {
      "prefix": "Homeowners comparing options also use ",
      "anchor": "emergency plumber in Garland, TX",
      "href": "/cities/garland"
    },
    {"prefix": "Suspect a leak under the foundation? Price the routes first with the ", "anchor": "slab leak repair cost calculator", "href": "/tools/slab-leak-repair-cost-calculator"}
  ,
    {"prefix": "Hiring the permitted scope out? First ", "anchor": "verify a Texas plumber's license", "href": "/guides/how-to-verify-a-texas-plumber-license"}
  ],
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
    },
    {
      "prefix": "South Tarrant County backup tonight? See ",
      "anchor": "emergency drain cleaning in Mansfield",
      "href": "/cities/mansfield/emergency-drain-cleaning"
    },
    {"prefix": "Camera shows roots or a failed section? Compare ", "anchor": "sewer line repair in DFW", "href": "/services/sewer-line-repair"}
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
  ,
    {"prefix": "Comparing equipment routes first? Check the ", "anchor": "water heater age lookup", "href": "/tools/water-heater-age-lookup"}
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
    },
    {
      "prefix": "Hard-water scale shortens tank life fastest in Collin County. If yours fails overnight, see ",
      "anchor": "24 hour plumber in McKinney",
      "href": "/cities/mckinney/24-hour-emergency-plumber"
    },
    {
      "prefix": "Sizing a replacement in Collin County? See ",
      "anchor": "emergency plumber in McKinney, TX",
      "href": "/cities/mckinney"
    },
    {"prefix": "Replacing ageing pipework in the same season? Estimate it with the ", "anchor": "whole-house repipe cost calculator", "href": "/tools/repipe-cost-calculator"},
    {"prefix": "Considering tankless instead of another tank? See ", "anchor": "tankless water heater repair in DFW", "href": "/services/tankless-water-heater-repair"},
    {"prefix": "Houston tank leaking at the base? See ", "anchor": "emergency plumber in Houston, TX", "href": "/cities/houston"}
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
    },
    {"prefix": "Ready to scope the project itself? See ", "anchor": "whole-house repiping", "href": "/services/whole-house-repiping"},
    {"prefix": "Ageing pipes often mean an ageing tank too. Run the ", "anchor": "water heater age lookup", "href": "/tools/water-heater-age-lookup"}
  ],
  "/cities/arlington": [
    {
      "prefix": "A connected next step is ",
      "anchor": "Arlington slab leak repair cost estimator",
      "href": "/tools/slab-leak-repair-cost-calculator"
    },
    {
      "prefix": "A pinhole spraying at midnight cannot wait for morning. See ",
      "anchor": "24 hour plumber in Arlington",
      "href": "/cities/arlington/24-hour-emergency-plumber"
    }
  ],
  "/cities/plano": [
    {
      "prefix": "Before you approve any work, compare ",
      "anchor": "Plano homeowners' slab leak cost calculator",
      "href": "/tools/slab-leak-repair-cost-calculator"
    },
    {
      "prefix": "Leaks and backups do not wait for office hours. For overnight help, see ",
      "anchor": "24 hour plumber in Plano",
      "href": "/cities/plano/24-hour-emergency-plumber"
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
  "/cities/houston": [
    { prefix: "Houston leaks do not wait for office hours. For overnight help, see ", anchor: "24 hour plumber in Houston", href: "/cities/houston/24-hour-emergency-plumber" },
    {"prefix": "Date the tank before deciding with the ", "anchor": "water heater age lookup", "href": "/tools/water-heater-age-lookup"}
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
    { prefix: "An overflowing cleanout can mean a repair, not just a clearing. First ", anchor: "estimate sewer line repair cost", href: "/tools/sewer-line-repair-cost-calculator" },
    {
      "prefix": "In south Arlington, start with ",
      "anchor": "emergency plumber in Arlington, TX",
      "href": "/cities/arlington"
    }
  ,
    {"prefix": "Main-line clearing scope explained: ", "anchor": "emergency drain cleaning in Mansfield", "href": "/cities/mansfield/emergency-drain-cleaning"}
  ],
  "/blog/sewer-line-repair-quote-dallas-fort-worth": [
    { prefix: "A written quote is easier to judge with a planning number first. Use the ", anchor: "sewer line repair quote calculator", href: "/tools/sewer-line-repair-cost-calculator" }
  ],
  "/blog/how-to-verify-a-texas-plumbers-license": [
    {
      "prefix": "Verified the credentials and still need help tonight? In Collin County, see ",
      "anchor": "emergency plumber in Plano",
      "href": "/cities/plano/24-hour-emergency-plumber"
    },
    {
      "prefix": "On the mid-cities side, the overnight route is ",
      "anchor": "emergency plumber in Arlington",
      "href": "/cities/arlington/24-hour-emergency-plumber"
    },
    {
      "prefix": "Before you book in Plano, see ",
      "anchor": "emergency plumber in Plano, TX",
      "href": "/cities/plano"
    },
    {"prefix": "Verified and still need help tonight? Start with ", "anchor": "24 hour emergency plumber in DFW", "href": "/services/24-hour-emergency-plumber"},
    {"prefix": "For a main-line failure, compare providers for ", "anchor": "sewer line repair in DFW", "href": "/services/sewer-line-repair"},
    {"prefix": "San Marcos homeowner checking before a backup? See ", "anchor": "emergency plumber in San Marcos, TX", "href": "/cities/san-marcos"}
  ,
    {"prefix": "Credentials checked and comparing quotes? Read the ", "anchor": "emergency plumber cost in DFW", "href": "/guides/dfw-emergency-plumbing-costs"}
  ],
  "/tools/water-pressure-regulator-cost-calculator": [
    {
      "prefix": "High pressure that splits a fitting overnight in a newer PEX home needs ",
      "anchor": "emergency plumber in Frisco",
      "href": "/cities/frisco/24-hour-emergency-plumber"
    },
    {
      "prefix": "In tract-era homes the same failure calls for a ",
      "anchor": "24 hour plumber in Carrollton",
      "href": "/cities/carrollton/24-hour-emergency-plumber"
    },
    {
      "prefix": "For Richardson homes, see ",
      "anchor": "emergency plumber in Richardson, TX",
      "href": "/cities/richardson"
    },
    {"prefix": "Pressure already split a fitting? Use ", "anchor": "burst pipe emergency repair in DFW", "href": "/services/burst-pipe-emergency"},
    {"prefix": "Slow pressure damage showing as stains or a running meter? See ", "anchor": "water leak repair in DFW", "href": "/services/water-leak-repair"},
    {"prefix": "Newer Frisco home with no hot water? See ", "anchor": "emergency plumber in Frisco, TX", "href": "/cities/frisco"}
  ],
  "/cities/mckinney": [
    {
      "prefix": "Downtown lateral or subdivision fitting, overnight help starts with ",
      "anchor": "emergency plumber in McKinney",
      "href": "/cities/mckinney/24-hour-emergency-plumber"
    }
  ],
  "/cities/frisco": [
    {
      "prefix": "Manifold leak after hours? Start with ",
      "anchor": "24 hour plumber in Frisco",
      "href": "/cities/frisco/24-hour-emergency-plumber"
    },
    {"prefix": "Leaking instead of just cold? See ", "anchor": "water heater emergency help in DFW", "href": "/services/water-heater-emergency"}
  ],
  "/cities/carrollton": [
    {
      "prefix": "Tract-era pipes fail at night too. See ",
      "anchor": "emergency plumber in Carrollton",
      "href": "/cities/carrollton/24-hour-emergency-plumber"
    }
  ],
  "/tools/sewer-line-repair-cost-calculator": [
    {
      "prefix": "If the camera shows the line qualifies, compare ",
      "anchor": "trenchless sewer line replacement",
      "href": "/services/sewer-line-repair"
    },
    {
      "prefix": "Sewage backing up in Tarrant County tonight? See ",
      "anchor": "emergency plumber in Fort Worth",
      "href": "/cities/fort-worth"
    },
    {"prefix": "Sewage backing up inside now? Get ", "anchor": "sewer backup help in DFW", "href": "/services/sewer-backup-help"}
  ],
  "/tools/slab-leak-repair-cost-calculator": [
    {
      "prefix": "Compare the repair routes in the ",
      "anchor": "slab leak repair",
      "href": "/services/slab-leak-repair"
    },
    {
      "prefix": "High street pressure hard on under-slab pipe? Check the ",
      "anchor": "water pressure regulator cost calculator",
      "href": "/tools/water-pressure-regulator-cost-calculator"
    }
  ],
  "/cities/irving": [
  {
    "prefix": "Several fixtures backing up together? See ",
    "anchor": "emergency drain cleaning in DFW",
    "href": "/services/emergency-drain-cleaning"
  },
  {
    "prefix": "Overnight backup in Irving? Use ",
    "anchor": "24 hour emergency plumber help in DFW",
    "href": "/services/24-hour-emergency-plumber"
  }
],
  "/cities/san-marcos": [
  {
    "prefix": "Sewage in the tub tonight? See ",
    "anchor": "emergency drain cleaning in DFW and Texas",
    "href": "/services/emergency-drain-cleaning"
  },
  {
    "prefix": "Repeated backups in the same home? Read ",
    "anchor": "main sewer line clog signs",
    "href": "/services/main-sewer-line-clog"
  }
],
  "/cities/mansfield/emergency-drain-cleaning": [{"prefix": "Main-line backup beyond one city? See ", "anchor": "emergency drain cleaning in DFW", "href": "/services/emergency-drain-cleaning"},
    {"prefix": "Backups repeating across the house? Read the signs of a ", "anchor": "main sewer line clog", "href": "/services/main-sewer-line-clog"}
  ],
  "/problems/kitchen-sink-backing-up": [{"prefix": "More than the kitchen backing up? See ", "anchor": "emergency drain cleaning in DFW", "href": "/services/emergency-drain-cleaning"}, {"prefix": "Sewage showing outside too? Read about an ", "anchor": "outdoor cleanout overflowing", "href": "/problems/outdoor-cleanout-overflowing"}],
  "/services/sink-and-shower-drain-backup": [{"prefix": "Water backing up in tub and toilet together? Read ", "anchor": "bathtub drain backing up when toilet flushes", "href": "/blog/bathtub-backing-up-when-toilet-flushes-what-causes-it"}, {"prefix": "Repeated clogs across the house? See ", "anchor": "emergency drain cleaning in DFW", "href": "/services/emergency-drain-cleaning"}],
  "/blog/shower-water-suddenly-scalding-or-freezing-what-it-means": [{"prefix": "Unknown tank age behind the swings? Use the ", "anchor": "water heater age lookup", "href": "/tools/water-heater-age-lookup"}, {"prefix": "Pressure too high for the valve? Check the ", "anchor": "water pressure regulator cost calculator", "href": "/tools/water-pressure-regulator-cost-calculator"}],
  "/guides/dfw-polybutylene-pipe-replacement": [{"prefix": "Planning the repipe route? Start with the ", "anchor": "repipe cost calculator", "href": "/tools/repipe-cost-calculator"}, {"prefix": "Before hiring, use the ", "anchor": "Texas plumber license lookup guide", "href": "/guides/how-to-verify-a-texas-plumber-license"}, {"prefix": "Old polybutylene can split without warning. If it has, see ", "anchor": "burst pipe repair in Dallas-Fort Worth", "href": "/services/burst-pipe-emergency"}],
  "/services": [{"prefix": "Water spreading now? Use the ", "anchor": "24 hour emergency plumber in DFW", "href": "/services/24-hour-emergency-plumber"}, {"prefix": "Before hiring anyone, read the ", "anchor": "Texas plumber license lookup guide", "href": "/guides/how-to-verify-a-texas-plumber-license"}],
  "/cities/fort-worth": [{"prefix": "Freeze night coming? Use the ", "anchor": "DFW water shutoff and freeze checklist", "href": "/guides/dfw-water-shutoff-freeze-checklist"}, {"prefix": "Backups repeating? Price the diagnosis with ", "anchor": "sewer camera inspection cost in Dallas-Fort Worth", "href": "/blog/sewer-camera-inspection-cost-dallas-fort-worth-what-it-finds"}, {"prefix": "For the wider DFW picture, see ", "anchor": "DFW-wide 24-hour emergency plumber service", "href": "/services/24-hour-emergency-plumber"}, {"prefix": "Before approving a sewer repair quote, run the ", "anchor": "sewer line repair cost calculator", "href": "/tools/sewer-line-repair-cost-calculator"}],
  "/blog/drain-backup-in-a-restaurant-what-owners-should-do-first": [{"prefix": "Sewage rising in floor drains? See ", "anchor": "emergency drain cleaning in DFW", "href": "/services/emergency-drain-cleaning"}, {"prefix": "Repeat backups after clearing? Read ", "anchor": "sewer camera inspection cost in Dallas-Fort Worth", "href": "/blog/sewer-camera-inspection-cost-dallas-fort-worth-what-it-finds"}],
  "/blog/bathtub-backing-up-when-toilet-flushes-what-causes-it": [{"prefix": "Pattern points to the main line? See ", "anchor": "emergency drain cleaning in DFW", "href": "/services/emergency-drain-cleaning"}, {"prefix": "Before approving digging, read ", "anchor": "sewer camera inspection cost in Dallas-Fort Worth", "href": "/blog/sewer-camera-inspection-cost-dallas-fort-worth-what-it-finds"}],
  "/blog/sewer-camera-inspection-cost-dallas-fort-worth-what-it-finds": [{"prefix": "Camera shows a failed section? Compare ", "anchor": "sewer line repair in DFW", "href": "/services/sewer-line-repair"}, {"prefix": "Sewage backing up tonight? Use the ", "anchor": "24 hour emergency plumber in DFW", "href": "/services/24-hour-emergency-plumber"}, {"prefix": "For the wider DFW picture, see ", "anchor": "trenchless lining quote factors after a camera inspection", "href": "/blog/sewer-line-repair-quote-dallas-fort-worth"}],
  "/guides": [{"prefix": "Start with the seasonal owner page: ", "anchor": "DFW water shutoff and freeze checklist", "href": "/guides/dfw-water-shutoff-freeze-checklist"}, {"prefix": "Need a pro tonight instead? Use the ", "anchor": "24 hour emergency plumber in DFW", "href": "/services/24-hour-emergency-plumber"}],
  "/guides/dfw-water-shutoff-freeze-checklist": [{"prefix": "Pipe already split? See ", "anchor": "burst pipe emergency help in DFW", "href": "/services/burst-pipe-emergency"}, {"prefix": "Water spreading tonight? Use the ", "anchor": "24 hour emergency plumber in DFW", "href": "/services/24-hour-emergency-plumber"}]
};
