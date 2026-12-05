import type { Article } from './types';
import { moreServiceSections1 } from './services-more-1';
import { moreServiceSections2 } from './services-more-2';

export const serviceArticles: Record<string, Article> = {
  'cockroach-control': {
    heading: 'Cockroach Control in Mumbai: Signs, Risks and Lasting Solutions',
    intro:
      'Cockroaches are the single most common reason Mumbai households call a pest control company. Two species do most of the damage: the small, light-brown German cockroach that lives inside kitchen cabinets and appliances, and the large, reddish American cockroach that climbs up from drains, gutters and sewer lines.',
    sections: [
      {
        h: 'How to tell you have a cockroach problem',
        p: ['Cockroaches hide during the day, so by the time you see one in daylight the population is usually large. Look for these signs:'],
        list: [
          'Pepper-like droppings in drawers, behind the fridge or under the sink.',
          'Brown, capsule-shaped egg cases (oothecae) in corners and hinges.',
          'A musty, oily smell in closed cupboards.',
          'Cockroaches running when you switch on the kitchen light at night.',
          'Shed skins near the microwave, water purifier or gas cylinder.',
        ],
      },
      {
        h: 'Why sprays alone do not solve it',
        p: [
          'Over-the-counter sprays kill the cockroaches they touch but rarely reach the nest inside a hinge, motor housing or wall crack. German cockroaches also breed extremely fast — one female can produce several hundred offspring in her lifetime — so survivors rebuild the colony within weeks. Many populations have also become resistant to common household sprays.',
          'Professional treatment relies on gel baits. The bait is placed in tiny dots exactly where cockroaches travel; they eat it, return to the harbourage and pass the active ingredient to others. This "domino effect" reaches insects that a spray never touches. For American cockroaches, we combine bait with a residual treatment of drains, chambers and ducts.',
        ],
      },
      {
        h: 'Our cockroach treatment for flats, societies and restaurants',
        p: [
          'In a flat, the visit usually takes one to two hours and needs no evacuation when only gel is used. For housing societies, treating the shared ducts and garbage areas at the same time as individual flats stops cockroaches from simply moving next door. Restaurants and cloud kitchens get a monthly or fortnightly schedule with service reports for FSSAI audits.',
          'If heavy infestation is found, we also treat with a low-odour residual spray in non-food areas. A follow-up visit about two to three weeks later catches nymphs hatching from egg cases that survived the first round.',
        ],
      },
      {
        h: 'Keeping cockroaches out after treatment',
        p: [
          'Avoid spraying insecticide over gel bait — it repels cockroaches from the bait. Wipe kitchen counters dry at night, fix leaking traps under the sink, keep drain covers closed and do not leave pet food out overnight. Cardboard boxes are a favourite hiding place, so recycle them rather than storing them in the kitchen. For whole-home coverage, see our [general pest control](/services/general-pest-control) plan.',
        ],
      },
    ],
  },

  'termite-control': {
    heading: 'Termite Treatment in Mumbai: Protecting Wood, Walls and Property Value',
    intro:
      'Termites (often called white ants, although they are not ants) cause silent damage. Subterranean termites travel from the soil through tiny cracks in floors and walls to reach wardrobes, door frames, modular kitchens and books. By the time damage is visible, they have often been feeding for months.',
    sections: [
      {
        h: 'Early warning signs of termites',
        p: ['Check these areas at least twice a year, especially after the monsoon:'],
        list: [
          'Thin mud tubes running up walls, skirting boards or behind cupboards.',
          'Wood that sounds hollow when tapped, or paint that bubbles and cracks.',
          'Small piles of soil-like debris near door frames.',
          'Swarms of winged insects near lights after the first rains, followed by discarded wings on window sills.',
          'Doors and windows that suddenly become tight or hard to close.',
        ],
      },
      {
        h: 'Why Mumbai buildings are vulnerable',
        p: [
          'Humid air, seepage from neighbouring flats and the heavy use of plywood and particle board in modern interiors create ideal conditions. Termites in a ground-floor or podium slab can travel through concrete joints, electrical conduits and plumbing shafts to upper floors, so high-rise apartments are not automatically safe.',
        ],
      },
      {
        h: 'Post-construction and pre-construction treatment',
        p: [
          'For existing buildings we use post-construction treatment: holes are drilled at regular intervals along the junction of the floor and walls, and a registered termiticide is injected to form a chemical barrier in the soil and masonry. Infested woodwork is treated directly, and mud tubes are removed so new activity is easy to spot.',
          'For new projects, pre-construction anti-termite treatment is applied to the soil at foundation, plinth and floor levels before concreting, following the method in Indian Standard IS 6313. It is the most cost-effective protection a builder can give a building, and it is far easier than treating after the interiors are finished.',
        ],
      },
      {
        h: 'Warranty and inspections',
        p: [
          'Termite work comes with a longer warranty than most pest treatments, with scheduled inspections during the warranty period. If activity is found, re-treatment is free. To protect furniture already affected by boring beetles rather than termites, see our [wood borer treatment](/services/wood-borer-control).',
        ],
      },
    ],
  },

  'rodent-control': {
    heading: 'Rodent Control for Mumbai Homes: Getting Rid of Rats and Mice for Good',
    intro:
      'Rodents are a health hazard and a fire risk. They contaminate food, spread diseases such as leptospirosis, and gnaw through electrical wiring, internet cables and car wires. This page covers rodent control for homes and housing societies, including both house mice and rats; for heavy rat infestations in commercial and industrial sites, see our dedicated [rat control service](/services/rats-control).',
    sections: [
      {
        h: 'Signs of rats or mice in your home',
        list: [
          'Droppings along walls, inside drawers or behind appliances.',
          'Gnaw marks on doors, plastic pipes, food packets or cables.',
          'Scratching sounds in false ceilings or wall cavities at night.',
          'Shredded paper or cloth used as nesting material.',
          'Greasy smudge marks along the routes rodents use.',
        ],
        p: ['Mice and rats are mostly active at night, so physical signs are often the first clue:'],
      },
      {
        h: 'Mice and rats need different approaches',
        p: [
          'House mice are small, curious and can squeeze through gaps the size of a pencil. They nest inside furniture, kitchen cabinets and false ceilings and rarely travel far from food. Rats are larger, more cautious and usually come in from outside through drains, gutters, shafts and gaps around pipes. Using the wrong trap or bait placement is the main reason DIY efforts fail.',
        ],
      },
      {
        h: 'Our integrated rodent management',
        p: [
          'We combine three steps. First, inspection to find entry points and runways. Second, control using glue boards, snap traps and tamper-proof bait stations placed where children and pets cannot reach them. Third, exclusion — sealing gaps around pipes, fitting mesh on drain outlets and closing openings in false ceilings — so new rodents cannot get in.',
          'We avoid scattering loose poison inside homes. Rodents that eat it can die inside walls and cause a strong odour; bait stations and traps let us monitor and remove them safely.',
        ],
      },
      {
        h: 'Prevention tips',
        p: [
          'Store grains and pet food in hard containers, keep garbage covered, trim creepers that touch windows, and keep the area around the building\'s garbage collection point clean. Housing societies benefit from treating the compound, parking and basement together with individual flats.',
        ],
      },
    ],
  },

  'bed-bugs-control': {
    heading: 'Bed Bug Treatment in Mumbai: How to Get Rid of Bed Bugs Completely',
    intro:
      'Bed bugs are small, flat, reddish-brown insects that feed on human blood at night. They do not spread disease, but the itchy bites, sleepless nights and stress they cause make them one of the most distressing pests to deal with. They spread easily through luggage, second-hand furniture, hostels, PG accommodation and public transport.',
    sections: [
      {
        h: 'How to confirm bed bugs',
        p: ['Bites alone are not proof — many people do not react to them. Check your mattress and bed frame for:'],
        list: [
          'Tiny rust-coloured or black spots on sheets and mattress seams.',
          'Pale, empty shells shed by growing bed bugs.',
          'Live bugs in mattress piping, bed-frame joints, sofa seams and behind headboards.',
          'Small white eggs in cracks and screw holes of wooden furniture.',
          'A sweet, musty smell in heavy infestations.',
        ],
      },
      {
        h: 'Why bed bugs are hard to eliminate',
        p: [
          'Bed bugs can survive for months without feeding, hide in the narrowest cracks and lay eggs that are protected from most sprays. Treating only the bed, or using a household spray, scatters them into sofas, curtains and neighbouring rooms. That is why bed bug control always needs a thorough, room-by-room approach and at least one follow-up.',
        ],
      },
      {
        h: 'Our bed bug treatment process',
        p: [
          'Our technicians inspect every bed, sofa, chair and wardrobe in the affected rooms, then treat seams, joints and cracks with a registered residual insecticide. Steam treatment can be added for mattresses and upholstery. A second visit about 10 to 15 days later kills nymphs that hatch from eggs after the first treatment.',
        ],
      },
      {
        h: 'How to prepare and avoid re-infestation',
        p: [
          'Before the visit, wash bed linen, pillow covers and curtains in hot water and dry them in strong sunlight. Do not move furniture or belongings to other rooms. After travel, check suitcase seams before unpacking, and inspect any second-hand bed or sofa carefully. Hostels and hotels should consider a regular inspection schedule as part of a [general pest control](/services/general-pest-control) contract.',
        ],
      },
    ],
  },

  'mosquito-control': {
    heading: 'Mosquito Control in Mumbai: Protecting Your Family from Dengue and Malaria',
    intro:
      'Mumbai records a sharp rise in dengue and malaria cases every monsoon. The Aedes mosquito, which spreads dengue and chikungunya, breeds in clean stored water — in flower pots, overhead tanks, coolers and discarded containers — and bites during the day. Anopheles mosquitoes, which spread malaria, also breed in clean water such as wells and construction-site tanks.',
    sections: [
      {
        h: 'Where mosquitoes breed around your building',
        p: ['Most mosquito problems begin within a few metres of where people live:'],
        list: [
          'Flower-pot trays, money-plant bottles and decorative fountains.',
          'Uncovered overhead and underground water tanks.',
          'Terraces and balconies where rainwater collects.',
          'Construction debris, tyres and plastic sheets that hold water.',
          'Blocked gutters, drains and AC drip trays.',
        ],
      },
      {
        h: 'Larvae control plus adult control',
        p: [
          'Fogging alone gives only short-term relief because new mosquitoes keep emerging from breeding sites. Effective mosquito control works on two levels: larviciding to kill larvae in water that cannot be emptied, and fogging or misting to reduce the adult population. We also apply residual spray on walls and resting surfaces in stairwells, parking areas and garden borders.',
        ],
      },
      {
        h: 'Programmes for societies, offices and campuses',
        p: [
          'For housing societies and commercial campuses we recommend a scheduled programme through the monsoon, with treatment of the compound, terrace, basement and drains, and a checklist for residents. Construction sites and factories in particular are inspected by municipal teams for breeding, and regular treatment helps avoid penalties.',
        ],
      },
      {
        h: 'Everyday prevention',
        p: [
          'Empty and scrub water containers once a week, cover tanks tightly, use mesh on windows, and keep terraces free of water. If you also see flies around garbage or drains, our [fly control service](/services/fly-control) can be combined with mosquito treatment.',
        ],
      },
    ],
  },

  'fly-control': {
    heading: 'Fly Control for Mumbai Homes, Restaurants and Food Businesses',
    intro:
      'House flies breed in garbage, food waste and moist organic matter, and carry bacteria on their legs and mouthparts that can cause food poisoning, diarrhoea and typhoid. In a commercial kitchen, a fly problem can also lead to failed inspections and bad reviews.',
    sections: [
      {
        h: 'Common causes of fly infestations',
        list: [
          'Garbage bins without lids, or bins emptied only every few days.',
          'Food waste trapped in floor drains and grease traps.',
          'Wet waste stored near kitchen entrances or loading bays.',
          'Open doors and windows without fly screens or air curtains.',
          'Nearby markets, slaughterhouses or compost areas.',
        ],
        p: ['Flies are a symptom of a breeding source close by. Typical sources we find are:'],
      },
      {
        h: 'How we control flies',
        p: [
          'We start by finding and fixing the breeding source, because killing adult flies without removing larvae only gives temporary relief. Larvicide is applied to drains and waste areas, and fly baits are placed outdoors where flies gather. Indoors, insect light traps (ILTs) with glue boards catch flies without spraying over food areas — the recommended method for kitchens and food processing units.',
        ],
      },
      {
        h: 'Fly control and food safety audits',
        p: [
          'FSSAI\'s food safety guidelines require food businesses to keep premises free of pests. We provide trap-placement maps, ILT catch records and service reports that auditors look for. Combining fly control with [cockroach control](/services/cockroach-control) and rodent monitoring gives a complete pest management programme for restaurants.',
        ],
      },
      {
        h: 'Tips for households',
        p: [
          'Cover food, empty kitchen bins daily, rinse recyclable packaging before storing it, and fix mesh on kitchen windows. Fruit flies, which gather around ripe fruit and sink drains, are best controlled by cleaning drains and removing overripe fruit.',
        ],
      },
    ],
  },

  'ants-control': {
    heading: 'Ant Control in Mumbai: Removing the Colony, Not Just the Trail',
    intro:
      'Ants find sugar, oil and pet food remarkably quickly, and a single trail can bring thousands of workers into a kitchen within hours. In Mumbai homes the most common species are small black ants, sugar ants, pharaoh ants and the larger carpenter ants that nest in damp wood.',
    sections: [
      {
        h: 'Why ants keep coming back',
        p: [
          'Wiping away a trail or spraying visible ants does not affect the queen and nest, which are often hidden in wall cavities, under tiles, in electrical boxes or in plant pots. Spraying can even cause some species, like pharaoh ants, to split into several new colonies. Lasting ant control means reaching the nest.',
        ],
      },
      {
        h: 'Our ant treatment',
        p: [
          'Our technician identifies the species and follows trails to find nesting sites. Slow-acting gel or granular bait is placed along the trails; worker ants carry it back and share it with the queen and larvae, which eliminates the colony from inside. Where nests are outdoors, a perimeter barrier treatment stops new ants from entering.',
          'You may see more ants at the bait for a day or two after treatment — this is a good sign. Do not wipe the bait points or spray over them.',
        ],
      },
      {
        h: 'Carpenter ants and damp wood',
        p: [
          'Large black carpenter ants do not eat wood, but they hollow out damp or decaying timber to nest. Their presence often points to a leak in a bathroom, window frame or roof. We treat the nest and recommend repairing the moisture problem; if wood is already damaged, an inspection for [termites](/services/termite-control) is advisable.',
        ],
      },
      {
        h: 'Prevention',
        list: [
          'Store sugar, honey and snacks in airtight containers.',
          'Wipe counters and dining tables after meals.',
          'Do not leave pet food bowls out all day.',
          'Seal cracks in tiles and gaps around pipes.',
          'Keep plants and pots away from window sills that touch the house.',
        ],
        p: [],
      },
    ],
  },

  'spider-control': {
    heading: 'Spider Control in Mumbai: Safe Web Removal and Long-Term Prevention',
    intro:
      'Most spiders found in Mumbai homes are harmless to people and even eat other insects. But webs on ceilings, balconies and window grills look untidy, and large populations can be unsettling, especially in homes that stay closed for long periods, warehouses and office storerooms.',
    sections: [
      {
        h: 'Where spiders settle',
        p: [
          'Spiders prefer quiet, undisturbed corners with a steady supply of insects. Common spots include ceiling corners, behind furniture, window grills, balconies near outdoor lights, shoe racks, storerooms, garages and false ceilings. Outdoor lights attract moths and flies, which in turn attract spiders.',
        ],
      },
      {
        h: 'Why spider control needs insect control too',
        p: [
          'Because spiders follow their food, removing webs without dealing with the insects they feed on gives short-lived results. Our treatment combines web removal with a residual spray on resting surfaces and, where needed, control of the flies, mosquitoes and other insects that attract spiders in the first place.',
        ],
      },
      {
        h: 'What our spider treatment includes',
        list: [
          'Removal of webs and egg sacs from ceilings, corners, grills and balconies.',
          'Targeted residual spray on walls, skirting, window frames and storage areas.',
          'Perimeter treatment around doors, windows and outdoor walls.',
          'Advice on lighting and clutter to reduce return visits.',
        ],
        p: ['A typical visit covers:'],
      },
      {
        h: 'Keeping spiders away',
        p: [
          'Declutter storage areas, keep cardboard boxes off the floor, use yellow or LED lights outdoors that attract fewer insects, and dust ceiling corners regularly. Spider treatment is included in our [general pest control](/services/general-pest-control) package along with cockroach and ant control.',
        ],
      },
    ],
  },

  'wood-borer-control': {
    heading: 'Wood Borer Treatment in Mumbai: Saving Furniture, Doors and Antiques',
    intro:
      'Wood borers are beetles whose larvae tunnel through wood for months or even years before emerging as adults. The tell-tale sign is fine, flour-like powder (frass) falling from small round holes in furniture, doors, window frames or wooden flooring. They are often confused with termites, but the damage and treatment are different.',
    sections: [
      {
        h: 'Wood borer or termite?',
        p: [
          'Wood borers leave neat round or oval exit holes and fine powder below them. Termites leave mud tubes and soil-like debris and hollow wood from inside without exit holes. Wood borers commonly attack seasoned furniture, plywood, bamboo and antique wood, while termites come in from the soil and walls. If you see mud tubes, book a [termite inspection](/services/termite-control) instead.',
        ],
      },
      {
        h: 'Why Mumbai furniture is at risk',
        p: [
          'High humidity keeps wood moisture levels up, which helps borer larvae survive. Furniture made from untreated or poorly seasoned wood, second-hand pieces and items stored in damp storerooms are particularly vulnerable. Heritage homes in South Mumbai with teak and rosewood furniture often see repeated infestations.',
        ],
      },
      {
        h: 'Our wood borer treatment',
        p: [
          'Because larvae live deep inside the wood, surface spraying is not enough. We inject a wood-penetrating insecticide into the exit holes with a fine nozzle so it reaches the tunnels, then brush or spray treatment on all exposed and unpolished surfaces. Holes can be filled with wax or putty after treatment so new activity is easy to spot.',
          'For new furniture and interiors, a preventive treatment of plywood and timber before polishing or lamination protects the investment for years.',
        ],
      },
      {
        h: 'After treatment',
        p: [
          'Keep treated furniture away from damp walls and allow ventilation. Check for fresh powder over the following weeks; old holes do not mean active infestation, but new powder does. Our treatment includes a follow-up inspection within the warranty period.',
        ],
      },
    ],
  },

  'honey-bee-control': {
    heading: 'Honey Bee Hive Removal in Mumbai: Safe, Humane and Professional',
    intro:
      'Rock bees and other honey bees often build large hives on high-rise balconies, water tanks, window ledges, trees and building facades in Mumbai. A disturbed hive can lead to mass stinging, which is dangerous for children, the elderly and anyone with an allergy. Bees are also vital pollinators, so removal should be done carefully and only when needed.',
    sections: [
      {
        h: 'When a hive needs to be removed',
        p: [
          'A hive far from people may be safe to leave alone. Removal is advisable when it is close to windows, doors, balconies, play areas, staircases or water tanks, when residents have been stung, or when the hive is on a building that is being repaired or painted. Never try to burn, spray or knock down a hive yourself.',
        ],
      },
      {
        h: 'How we remove bee hives',
        p: [
          'Our technicians wear full protective suits and use specialised equipment for high-rise work. Wherever possible, we use smoke to calm the colony and relocate the bees rather than destroying them. The comb and honey are removed completely, and the site is cleaned and treated so that scout bees are not attracted back to the same spot.',
          'For hives at height on building exteriors, we work with rope access or ladders depending on the location, and coordinate with the housing society for safe access.',
        ],
      },
      {
        h: 'Wasps and hornets',
        p: [
          'Wasp and hornet nests are treated differently from honey bee hives, because these insects are more aggressive and do not produce honey. We treat and remove paper wasp and hornet nests from balconies, AC units, ducts and garden areas.',
        ],
      },
      {
        h: 'Preventing bees from returning',
        p: [
          'Bees prefer the same sheltered spots year after year. After removal, scraping and cleaning the surface, sealing openings in ledges and installing [bird netting](/services/bird-nesting-control) across exposed corners can discourage new swarms.',
        ],
      },
    ],
  },

  'bird-nesting-control': {
    heading: 'Pigeon and Bird Control in Mumbai: Netting, Spikes and Humane Deterrents',
    intro:
      'Pigeons are the biggest bird problem in Mumbai. They nest on balconies, AC outdoor units, window ledges, ducts and parapets, and their droppings damage paint and stone, block drains and can carry fungal spores and bacteria linked to respiratory illness. Feeding pigeons near buildings makes the problem worse.',
    sections: [
      {
        h: 'Health and property risks from pigeon droppings',
        p: [
          'Dried pigeon droppings can release dust containing fungi and bacteria that are harmful when inhaled, particularly for people with asthma or weak immunity. Droppings are also acidic and stain or corrode surfaces, while nests block rainwater pipes and AC drains. Cleaning should be done wearing masks and gloves, with surfaces dampened first to avoid dust.',
        ],
      },
      {
        h: 'Our bird control methods',
        list: [
          'Bird netting: UV-stabilised nylon or HDPE nets that close off balconies, ducts and shafts while letting light and air through.',
          'Anti-bird spikes: polycarbonate or stainless steel spikes fixed on ledges, parapets, signboards and AC units.',
          'Bird wire and deterrents for beams and narrow ledges where netting is impractical.',
          'Nest removal and cleaning of affected areas.',
        ],
        p: ['All our methods are humane — they stop birds from landing or nesting without harming them:'],
      },
      {
        h: 'High-rise and commercial installations',
        p: [
          'For towers and commercial buildings, our team installs netting and spikes on facades, ducts and terraces using safe working-at-height practices. We take measurements during the inspection and give a quote based on the actual area to be covered.',
        ],
      },
      {
        h: 'Keeping balconies bird-free',
        p: [
          'Avoid feeding birds near the building, do not leave grain or food on balconies, and remove the first signs of nesting material immediately. If bees are also settling on ledges, see our [honey bee removal service](/services/honey-bee-control).',
        ],
      },
    ],
  },

  'weed-control': {
    heading: 'Weed Control for Societies, Industrial Plots and Open Land in Mumbai',
    intro:
      'Unwanted weeds grow quickly in Mumbai\'s monsoon, cracking paved compounds, choking gardens, blocking drains and providing cover for snakes, rodents and mosquitoes. Housing societies, factories, warehouses, schools and plot owners all face the same problem every year.',
    sections: [
      {
        h: 'Why weeds are more than an eyesore',
        p: [
          'Overgrown vegetation hides rodent burrows and holds stagnant water, creating breeding sites for mosquitoes. Weeds growing through compound walls and paving widen cracks and let water seep into foundations. On industrial sites, dry weeds after the monsoon can also become a fire hazard.',
        ],
      },
      {
        h: 'Selective and non-selective weed treatment',
        p: [
          'Selective herbicides remove broadleaf weeds from lawns and gardens without harming grass. Non-selective herbicides are used on paved areas, compound edges, railway sidings and open plots where all vegetation needs to be cleared. Pre-emergent treatment, applied before the rains, stops many weed seeds from germinating in the first place.',
        ],
      },
      {
        h: 'Responsible application',
        p: [
          'We use registered herbicides at the recommended dose, apply them on dry days so they are not washed into drains, and avoid spraying near vegetable gardens, water bodies and play areas. Where chemical use is not suitable, manual removal or cutting is carried out instead.',
        ],
      },
      {
        h: 'Combining weed control with pest control',
        p: [
          'Clearing vegetation makes [rodent control](/services/rodent-control) and [mosquito control](/services/mosquito-control) much more effective. For large compounds, a seasonal plan with treatment before and after the monsoon keeps sites tidy throughout the year.',
        ],
      },
    ],
  },

  sanitization: {
    heading: 'Disinfection and Sanitization Services in Mumbai',
    intro:
      'Sanitization reduces bacteria, viruses and fungi on surfaces and in the air of homes, offices, schools, clinics and vehicles. It is useful after an illness in the family, before moving into a new home, after renovation or flooding, and as a routine part of hygiene in high-traffic workplaces.',
    sections: [
      {
        h: 'Cleaning, sanitizing and disinfecting are different',
        p: [
          'Cleaning removes visible dirt. Sanitizing lowers the number of germs to a safer level. Disinfecting kills a much higher share of microorganisms on hard surfaces. A professional service combines cleaning of high-touch points with a disinfectant applied by fogging or spraying so it reaches surfaces that are missed in routine housekeeping.',
        ],
      },
      {
        h: 'How we sanitize a property',
        p: [
          'We use hospital-grade disinfectants and ULV (ultra-low volume) fogging machines that produce a fine mist to cover rooms evenly, along with targeted wiping or spraying of door handles, switches, lift buttons, railings, desks and washrooms. Electronics are covered or treated with suitable products. The area can usually be re-occupied after a short ventilation period, which our team will advise on.',
        ],
      },
      {
        h: 'Who uses our sanitization service',
        list: [
          'Families after illness, before a newborn arrives, or when moving into a new flat.',
          'Offices, co-working spaces and banks with heavy footfall.',
          'Schools, coaching centres and daycare facilities.',
          'Clinics, diagnostic labs and pharmacies.',
          'Gyms, hotels, restaurants and vehicles.',
        ],
        p: [],
      },
      {
        h: 'Sanitization and pest control together',
        p: [
          'Rodent droppings, cockroaches and flies all spread germs, so sanitization is often booked alongside [general pest control](/services/general-pest-control). For businesses, a scheduled sanitization plan with service certificates supports hygiene audits.',
        ],
      },
    ],
  },

  'general-pest-control': {
    heading: 'General Pest Control in Mumbai: One Treatment for Everyday Pests',
    intro:
      'General pest control is a single treatment that covers the crawling insects most Mumbai homes deal with — cockroaches, ants, spiders, silverfish, centipedes and other small insects. It is the most popular choice for families moving into a new flat, for routine protection two or three times a year, and for offices and shops.',
    sections: [
      {
        h: 'What general pest control covers (and what it does not)',
        p: [
          'The treatment targets crawling insects in the kitchen, bathrooms, bedrooms, living areas and balconies. It does not include specialised treatments such as termite drilling, bed bug treatment, rodent trapping or mosquito fogging, because those pests need different methods and chemicals. If you are unsure which you need, a free inspection will tell you.',
        ],
      },
      {
        h: 'How the treatment is done',
        p: [
          'Our technician applies odourless gel bait in the kitchen and around appliances, and a residual spray along skirting, under sinks, inside bathroom drains, behind furniture and in balconies. The spray leaves a thin film that keeps working for weeks. Most families can return home about two hours after spraying; gel-only treatment needs no evacuation.',
        ],
      },
      {
        h: 'How often should you get it done?',
        p: [
          'For most flats, treatment every three to four months keeps pests under control, with one visit timed before the monsoon. Homes near markets or restaurants, ground-floor flats and older buildings may need more frequent visits. An Annual Maintenance Contract (AMC) schedules these visits automatically and includes free service calls in between.',
        ],
      },
      {
        h: 'Before and after the visit',
        list: [
          'Empty kitchen counters and cover food, utensils and water.',
          'Keep children, elderly family members and pets in another room or outside during spraying.',
          'Do not mop sprayed areas for at least a few days.',
          'Do not spray household insecticide over gel bait points.',
        ],
        p: ['A few simple steps make the treatment more effective:'],
      },
    ],
  },

  'rats-control': {
    heading: 'Rat Control for Buildings, Shops and Warehouses in Mumbai',
    intro:
      'Large rats — mainly the brown (Norway) rat and the bandicoot rat — are a serious problem in Mumbai\'s drains, markets, godowns, restaurants and building compounds. They dig burrows, undermine paving and compound walls, damage stock and wiring, and are a major source of leptospirosis during the monsoon. This page covers heavy rat infestations; for mice and occasional rats inside homes, see our [rodent control service](/services/rodent-control).',
    sections: [
      {
        h: 'Signs of a serious rat infestation',
        list: [
          'Burrows in gardens, compound edges, under paving or near drains.',
          'Large droppings (12–20 mm) near stock, bins or kitchen areas.',
          'Gnawed packaging, sacks, doors and plastic pipes.',
          'Rats seen during daylight — a sign of a large, crowded population.',
          'Damaged wiring in basements, parking areas and vehicles.',
        ],
        p: [],
      },
      {
        h: 'Why rats are hard to control',
        p: [
          'Rats are wary of new objects, so traps and bait stations placed without planning are often avoided for days. They breed quickly, travel long distances through drains and return to the same buildings if entry points stay open. A one-time treatment rarely solves a commercial rat problem; it needs a monitored programme.',
        ],
      },
      {
        h: 'Our commercial rat control programme',
        p: [
          'We map the site, identify burrows, runways and entry points, then install numbered, tamper-resistant bait stations around the perimeter and heavy-duty traps inside sensitive areas such as kitchens and stores. Burrows are treated and closed. Every station is checked on each visit and the activity recorded, so the client and auditors can see the trend over time.',
          'Proofing is the long-term fix: fitting grills on drain outlets, sealing gaps under doors and around pipes, and repairing broken chambers so rats cannot get back in.',
        ],
      },
      {
        h: 'Housekeeping that supports rat control',
        p: [
          'Keep stock on pallets away from walls, clear spilled grain and food waste daily, use closed bins and keep loading areas clean. Combining rat control with [weed control](/services/weed-control) on open land removes cover that rats use to move around.',
        ],
      },
    ],
  },
};

// Append the extra, in-depth sections to each service article.
for (const [slug, extra] of Object.entries({ ...moreServiceSections1, ...moreServiceSections2 })) {
  const article = serviceArticles[slug];
  if (article) article.sections = [...article.sections, ...extra];
}
