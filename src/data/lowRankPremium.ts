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
  }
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
  ]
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
  ]
};
