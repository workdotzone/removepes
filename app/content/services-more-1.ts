import type { ArticleSection } from './types';

/**
 * Extra sections appended to the service-page articles in services.ts.
 * Each list adds practical, Mumbai-specific detail so every service page
 * answers the questions customers actually ask before booking.
 */
export const moreServiceSections1: Record<string, ArticleSection[]> = {
  'cockroach-control': [
    {
      h: 'German or American cockroach: why the species matters',
      p: [
        'The small, light-brown German cockroach almost never leaves the building. It lives in kitchen hinges, the warm space behind the refrigerator, inside the microwave and in switchboards, and it breeds inside the flat. The large, reddish American cockroach lives mainly in drains, chambers, sewer lines and garbage areas, and comes inside through gully traps, bathroom drains and gaps around pipes, especially at night and during the monsoon.',
        'A treatment aimed at one will not fully solve the other. German cockroaches respond best to gel baiting inside the kitchen, while American cockroaches need the drains, chambers and entry routes treated. That is why our technicians identify the species before deciding where and how to treat, and why a treatment in one flat of a building with infested drains often needs the society to treat common areas as well.',
      ],
    },
    {
      h: 'What to expect in the first two weeks',
      p: [
        'For the first few days, it is normal to see more cockroaches, not fewer. Cockroaches that have eaten bait or touched a treated surface often wander into the open before they die. Activity usually falls clearly within one to two weeks. Leave the small gel dots where they are, avoid household sprays, and keep food sealed and the kitchen dry overnight so the bait is the easiest food available.',
        'If you still see regular activity after two weeks, call us. A follow-up within the warranty period is part of the service, and it is far better to treat a remaining pocket early than to let a new generation hatch from egg cases.',
      ],
    },
    {
      h: 'Questions to ask before booking',
      p: ['When you speak to any pest control company about cockroaches, these questions help you compare properly:'],
      list: [
        'Will you use gel bait, spray or both, and in which rooms?',
        'Do we need to empty the kitchen cabinets or leave the house?',
        'How many visits are included, and is there a warranty?',
        'Will you treat the drains and ducts, or only inside the flat?',
        'What precautions do you recommend for children, pets and fish tanks?',
      ],
    },
    {
      h: 'Cockroach control across Mumbai, Thane and Navi Mumbai',
      p: [
        'We treat flats, bungalows, offices, restaurants, cloud kitchens, hostels and housing societies across the city, from older buildings in South Mumbai with ageing drains to new towers in the western and eastern suburbs. Inspection is free, and you get a clear price before any work begins. If you want to understand the two main methods in more detail, read our guide on [cockroach gel vs spray](/blog/cockroach-gel-vs-spray), or see [how to prepare your home](/blog/how-to-prepare-home-for-pest-control) before the visit.',
      ],
    },
  ],

  'termite-control': [
    {
      h: 'Termites or wood borers: how to tell the difference',
      p: [
        'Both damage wood, but they are different insects and need different treatments. Subterranean termites come from the soil, travel in mud tubes and hollow wood from the inside, so damaged wood sounds papery and often has soil packed into it. Wood borers are beetle larvae that live inside the wood itself, leave small round exit holes, and push out fine, flour-like powder that collects under furniture.',
        'If you see mud lines on walls or in cupboards, it is termites. If you see neat pinholes and powder, it is probably wood borer. When in doubt, a free inspection settles it, because treating the wrong problem wastes money. See our [wood borer treatment](/services/wood-borer-control) if the signs point that way.',
      ],
    },
    {
      h: 'How long the treatment takes and what to prepare',
      p: [
        'A typical post-construction treatment for a flat is done room by room and usually finishes in a day, depending on the number of affected walls and fixtures. You do not need to leave the house, but wardrobes and cupboards along affected walls must be emptied so that the technician can drill and treat behind them. Holes are drilled along the joint between the floor and the wall, treated, and sealed afterwards.',
        'Keep children and pets away from the rooms being treated, and point out every place where you have seen mud tubes, damage or swarming wings. The more complete the picture, the better the barrier.',
      ],
    },
    {
      h: 'Termites in housing societies and bungalows',
      p: [
        'In buildings, termites often enter through the ground floor, the compound, gardens close to walls, and old wooden window frames. When several flats are affected, a treatment of the building perimeter and common areas gives individual flat treatments a much better chance of lasting. Bungalows with gardens and trees close to the walls need the soil around the structure treated as well as the woodwork inside.',
      ],
    },
    {
      h: 'Before you renovate or buy',
      p: [
        'If you are planning a new modular kitchen, wardrobes or wooden flooring, treat the walls before the carpenter starts. It is much easier, and cheaper, to treat bare walls than to empty and repair finished woodwork later. If you are buying a resale flat, ask for a termite inspection before you finalise. Read our detailed guide on [termites in Mumbai flats](/blog/termite-treatment-for-flats) for more.',
      ],
    },
  ],

  'rodent-control': [
    {
      h: 'Where rats and mice get in',
      p: [
        'Mice can squeeze through gaps the width of a pencil, and rats through gaps not much larger. In Mumbai buildings the usual entry points are drain pipes and gully traps, gaps around AC and plumbing pipes, broken ventilator grills, open garbage chutes, gaps under main doors, and false ceilings connected to shafts. Rats also climb drainpipes and cables to reach upper floors.',
        'Finding and closing these routes is as important as baiting or trapping. Otherwise, new rodents simply replace the ones removed.',
      ],
    },
    {
      h: 'Traps, bait stations and why we avoid loose poison',
      p: [
        'Loose poison scattered around a home is risky for children and pets, and a rat that dies inside a wall or false ceiling leaves a smell that can last for days. We use tamper-resistant bait stations placed outdoors, in compounds, basements and garbage areas, where children and pets cannot reach them. Inside homes, offices and food areas we generally prefer traps and glue boards placed along runways, so that rodents can be removed and counted.',
      ],
    },
    {
      h: 'Health and damage risks',
      p: [
        'Rats and mice contaminate food and surfaces with urine and droppings, and rats are associated with diseases such as leptospirosis, which is a particular concern in Mumbai during the monsoon when floodwater mixes with drains. They also gnaw electrical wiring, pipes, car cables and stored goods. For restaurants and warehouses, a single sighting can lead to failed audits or lost stock.',
      ],
    },
    {
      h: 'A rodent plan for your property',
      p: ['A practical rodent programme usually includes:'],
      list: [
        'An inspection to find runways, droppings, burrows and entry points.',
        'Bait stations outside and traps inside, placed where activity is highest.',
        'Proofing advice and, where possible, sealing of gaps with mesh or cement.',
        'Follow-up visits to check stations and traps and adjust placements.',
        'For societies and businesses, a regular monitoring schedule with reports.',
      ],
    },
  ],

  'bed-bugs-control': [
    {
      h: 'Where bed bugs come from in Mumbai',
      p: [
        'Bed bugs are hitchhikers. They arrive in luggage after travel, in second-hand mattresses and furniture, from a guest’s bag, or from a neighbouring flat through cracks and shared walls. They are common in rented flats, PGs, hostels and hotels where people and furniture move frequently. Cleanliness does not keep them out: they feed on blood, not on dirt or food.',
      ],
    },
    {
      h: 'Why a second visit is part of the treatment',
      p: [
        'Bed bug eggs are tiny, stuck firmly in cracks, and protected from most treatments. Bugs that hatch after the first visit can restart the infestation. A second visit about two weeks later treats them before they mature and lay eggs of their own. In heavy infestations, a third visit may be needed. Any provider that promises to remove bed bugs completely in a single visit is promising more than the biology allows.',
      ],
    },
    {
      h: 'For PGs, hostels, hotels and rented flats',
      p: [
        'In properties with many beds, a fast response matters. Inspect beds whenever a room becomes vacant, treat at the first sign, and keep a record of treatments. Metal bed frames with fewer joints, mattress encasements and fewer items stored under beds make inspection and treatment much easier. Tenants and owners should agree quickly on treatment, because a delay lets bugs spread to sofas and neighbouring rooms.',
      ],
    },
    {
      h: 'Myths that make bed bugs worse',
      p: ['These common beliefs often make an infestation bigger:'],
      list: [
        'Sleeping in another room: the bugs follow you and the problem spreads to a second room.',
        'Throwing out the mattress: the bed frame, walls and sofas still have bugs, and the new mattress gets infested.',
        'Using kerosene or household spray: it scatters bugs into walls and is a fire and health risk.',
        'Waiting to see if they go away: numbers grow steadily, and treatment gets harder.',
      ],
    },
    {
      h: 'More help',
      p: [
        'Read our guide to [bed bugs in rented flats and PGs](/blog/bed-bugs-rented-flats-pg-mumbai) for a step-by-step check you can do before moving in, and see our [preparation checklist](/blog/how-to-prepare-home-for-pest-control) before the treatment visit.',
      ],
    },
  ],

  'mosquito-control': [
    {
      h: 'Which mosquitoes are a problem in Mumbai',
      p: [
        'Different mosquitoes breed in different places. Aedes mosquitoes, which can spread dengue and chikungunya, breed in small amounts of clean, stagnant water: flower vases, plant saucers, coolers, overhead tank lids, discarded containers and tyres. They often bite during the day. Anopheles mosquitoes, which can spread malaria, prefer clean standing water, and Culex mosquitoes, the common night-time biters, breed in dirty water in drains and gutters.',
        'Knowing which mosquitoes are around tells us where to look for breeding, and it explains why a society can have a mosquito problem even when the drains are clean.',
      ],
    },
    {
      h: 'Why fogging alone does not work',
      p: [
        'Fogging kills adult mosquitoes that are flying at the time it is done. It does not touch the larvae developing in water, and a new generation emerges within days. Fogging is useful when adult activity is high, but lasting control comes from finding and removing breeding sites and treating water that cannot be removed with an anti-larval treatment.',
      ],
    },
    {
      h: 'Monsoon planning',
      p: [
        'The best time to start is before the monsoon, when terraces, tanks and drains can be cleared and treated before water collects. During the monsoon, regular visits keep breeding under control. Our [pre-monsoon checklist for housing societies](/blog/pre-monsoon-checklist-housing-societies) covers terraces, tanks, drains, basements and construction areas in detail.',
      ],
    },
    {
      h: 'What residents can do every week',
      p: ['A ten-minute weekly routine removes most household breeding sites:'],
      list: [
        'Empty and scrub flower vases, plant saucers and pet water bowls.',
        'Cover stored water drums and buckets tightly.',
        'Clean the tray at the back of the refrigerator and the water in air coolers.',
        'Remove containers, coconut shells and plastic that collect rainwater on balconies and terraces.',
        'Use mosquito nets and window mesh, especially for infants and elderly family members.',
      ],
    },
  ],

  'fly-control': [
    {
      h: 'House flies, drain flies and fruit flies',
      p: [
        'Not every fly problem is the same. House flies breed in garbage, food waste and animal waste and are drawn into kitchens and dining areas. Small, moth-like drain flies breed in the slime inside drains, sink pipes and bathroom gullies. Fruit flies breed on ripening fruit, spilt juice and fermenting waste, and are common in juice shops, fruit stalls, bars and home kitchens.',
        'Each has a different source, so each needs a different fix. Spraying the air kills flies that are present but does nothing about the place they are breeding.',
      ],
    },
    {
      h: 'Finding the source',
      p: [
        'Our technicians start by finding where the flies are breeding: garbage areas, drains, food storage, wash areas, or nearby open spaces. For drain flies, the drain has to be cleaned of the organic slime where larvae live. For house flies, garbage handling and screening make the biggest difference. For fruit flies, removing over-ripe produce and cleaning spills is the first step.',
      ],
    },
    {
      h: 'Fly control equipment for businesses',
      p: [
        'Restaurants, hotels, hospitals and food factories often use insect light traps with glue boards, placed away from food preparation areas and out of the line of sight of doors so that flies are not drawn in from outside. Air curtains at entrances, screens on windows and self-closing doors also reduce entry. Glue boards are checked and changed on each visit, which also shows whether activity is rising or falling.',
      ],
    },
    {
      h: 'When to call a professional',
      p: [
        'If flies remain after garbage and drains have been cleaned, if you see small flies coming from drains, or if you run a food business that needs documented pest control, a professional inspection will find the source faster. See our guide to [pest control for restaurants and cloud kitchens](/blog/restaurant-pest-control-mumbai) for more on commercial kitchens.',
      ],
    },
  ],

  'ants-control': [
    {
      h: 'Common ants in Mumbai homes',
      p: [
        'Most indoor ant problems in Mumbai involve small sugar ants that trail along kitchen counters and walls, larger ants that nest in damp wood and wall voids, and red ants that nest in gardens and pots and can sting. Small trailing ants are particularly difficult because a single colony can have several queens and many nests, so killing the ants you see barely affects the colony.',
      ],
    },
    {
      h: 'Why spraying a trail makes it worse',
      p: [
        'Spraying a line of ants kills the workers on the trail, but the colony can respond by splitting into new nests, a behaviour called budding. Instead of one trail you may end up with several. Baiting works with ant behaviour: workers carry the bait back to the nest and share it with the queens and young, which reduces the colony itself.',
      ],
    },
    {
      h: 'What to expect after treatment',
      p: [
        'In the first few days you may see more ants around bait placements. This is a good sign: they are carrying bait back to the nest. Do not wipe the bait away or spray it. Activity usually falls within one to two weeks. Keep sugary food, syrups and pet food sealed so the bait is the most attractive food available.',
      ],
    },
    {
      h: 'Ants in offices, hospitals and food businesses',
      p: [
        'In commercial buildings, ants often follow cable trays, false ceilings and plumbing lines between floors. A building-wide approach that treats the main nesting areas, rather than individual desks or pantries, gives better results. Hospitals and food businesses need treatments that keep products out of patient, food and preparation areas, which is another reason baits are preferred over sprays.',
      ],
    },
  ],

  'spider-control': [
    {
      h: 'Are spiders in Mumbai homes dangerous?',
      p: [
        'Most spiders found in Mumbai homes, such as house spiders, cellar spiders and jumping spiders, are harmless to people and actually eat other insects. The problem is usually the webs, which collect dust and make ceilings, corners, balconies and storage areas look neglected, and the fact that many spiders indicate plenty of other insects for them to feed on. If you are bitten and develop unusual symptoms, see a doctor.',
      ],
    },
    {
      h: 'Where we treat',
      p: ['A spider treatment focuses on the places spiders build webs and hide:'],
      list: [
        'Ceiling corners, behind curtains and behind large furniture.',
        'Balcony ceilings, grills and window frames.',
        'Lofts, storerooms, garages and basements.',
        'Building exteriors, staircases and lift lobbies in societies.',
        'Gardens, compound walls and outdoor lighting, which attracts insects at night.',
      ],
    },
    {
      h: 'Lighting and the insects spiders follow',
      p: [
        'Bright outdoor lights attract moths and flies at night, and spiders build webs nearby to catch them. Switching off unnecessary outdoor lights, using warmer or yellow lights, and keeping lights away from doors and windows reduces insects and, over time, the spiders that follow them.',
      ],
    },
    {
      h: 'For offices, warehouses and showrooms',
      p: [
        'In commercial spaces, webs in high ceilings, signage and racking spoil the appearance and collect dust over stored goods. Regular web removal combined with a treatment of perimeter and high-risk areas keeps spaces presentable. We can schedule this together with [general pest control](/services/general-pest-control) so that one visit covers both.',
      ],
    },
  ],
};
