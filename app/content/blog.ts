/**
 * Blog posts. Ported verbatim from the previous (Lovable-hosted) removepest.in
 * so the existing URLs keep working and keep their content when the domain
 * moves to this codebase. Inline internal links use [text](/path).
 */
export type BlogBlock =
  | { type: 'h2'; text: string }
  | { type: 'p'; text: string }
  | { type: 'table'; caption: string; head: string[]; rows: string[][] };

export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  datePublished: string;
  dateModified?: string;
  image: string;
  imageAlt: string;
  service: { name: string; path: string };
  blocks: BlogBlock[];
  sources: { name: string; url: string }[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: 'cockroach-control-at-home',
    title: 'Cockroach control at home: a practical prevention checklist',
    description:
      'Where to look for cockroaches at home, how to remove the food, water and hiding places they rely on, and when monitoring suggests an inspection.',
    datePublished: '2026-10-21',
    image: '/images/services/cockroach-control.png',
    imageAlt: 'Cockroach control in a Mumbai kitchen',
    service: { name: 'Cockroach control in Mumbai', path: '/services/cockroach-control' },
    blocks: [
      { type: 'p', text: 'Seeing a cockroach is a reason to inspect, not a reason to spray every surface. A useful first response is to find where activity is happening, remove food and water sources, and monitor whether the problem continues. These steps support control, but they do not guarantee that an established infestation will disappear.' },
      { type: 'h2', text: 'Start with the places that provide food and moisture' },
      { type: 'p', text: 'Use a torch to inspect beneath the sink, around the refrigerator, behind accessible appliances and inside cupboard corners. Do not move heavy appliances alone or reach into electrical equipment. Look for insects, droppings and hiding gaps; University of California IPM guidance describes kitchens and warm, moist areas as typical cockroach locations. Make a simple note of the room and location rather than treating the whole home as one problem.' },
      { type: 'p', text: "Clean crumbs and greasy residues, including accessible spaces beside cooking appliances. Put dry food in closed containers, close rubbish bins, and avoid leaving dirty dishes or pet food out overnight. Repair leaks or report them to your landlord. Dry damp surfaces where practical. Food, water and shelter are the prevention priorities described in EPA's integrated pest management guidance." },
      { type: 'h2', text: 'Reduce hiding places without spreading the problem' },
      { type: 'p', text: 'Remove unnecessary cardboard and clutter from the affected area. Check incoming boxes before storing them beside food. Seal accessible cracks around cupboards and pipe penetrations using materials appropriate to the surface. Do not block required ventilation or alter shared building services.' },
      { type: 'p', text: 'In an apartment, cockroaches can move between units, so persistent activity near shared pipework may need coordination with building management. Cleaning one kitchen cannot address every possible source elsewhere in a building.' },
      { type: 'h2', text: 'Monitor first; use products only as labelled' },
      { type: 'p', text: 'University of California IPM guidance recommends sticky traps for monitoring cockroach populations. If using a monitoring trap, follow its instructions and place it where children and pets cannot reach it. Record its location and check it consistently. A reduction at one trap is useful information, but does not prove that the entire home is pest-free.' },
      { type: 'p', text: 'Only use pest-control products that are authorised for the intended use in your location. Follow the label for placement, precautions and disposal. Never mix pesticides with cleaners, apply outdoor products indoors, or scatter unlabelled powders around food preparation areas. More product is not automatically more effective. Home remedies should not be presented as a guaranteed treatment.' },
      { type: 'h2', text: 'When an inspection is the better next step' },
      { type: 'p', text: 'As a practical rule of thumb rather than a fixed standard, consider help if activity continues despite prevention, appears in several rooms, or involves areas you cannot safely access. Tell the inspector where you have seen insects and which products you have already used. That information is more useful than a guess about the severity of the infestation.' },
      { type: 'p', text: 'For professional assessment, see [RemovePest cockroach control in Mumbai](/services/cockroach-control) or [contact RemovePest](/contact). Ask about preparation, product-specific precautions and follow-up before treatment.' },
    ],
    sources: [
      { name: 'EPA: Smart pest control to protect your health', url: 'https://www.epa.gov/pesticides/smart-pest-control-protect-your-health' },
      { name: 'University of Kentucky: Cockroach elimination in homes and apartments', url: 'https://entomology.mgcafe.uky.edu/ef614' },
      { name: 'University of California IPM: Cockroaches', url: 'https://ipm.ucanr.edu/PMG/PESTNOTES/pn7467.html' },
    ],
  },
  {
    slug: 'rat-control-at-home',
    title: 'Rat control at home: entry checks, food storage and safe next steps',
    description:
      'How to record rat activity safely, check entry gaps and food sources, avoid sweeping droppings, and choose a control plan instead of improvised poison.',
    datePublished: '2026-10-21',
    image: '/images/services/rats-control.png',
    imageAlt: 'Rat control for homes in Mumbai',
    service: { name: 'Rat control in Mumbai', path: '/services/rats-control' },
    blocks: [
      { type: 'p', text: 'Rat control is not just about catching the animal you saw. If food and entry points remain available, activity can continue. Begin by keeping people and pets away from contaminated areas, noting the evidence and checking how rodents could be entering.' },
      { type: 'h2', text: 'Record signs without handling them' },
      { type: 'p', text: 'Droppings, gnaw marks, damaged food packaging and sightings can indicate rodent activity, as University of California IPM guidance describes. Sounds alone do not identify a species. Photograph evidence from a safe distance and note where it appeared. Do not pick up droppings to compare their shape, and do not open wall cavities or electrical equipment to investigate a noise.' },
      { type: 'p', text: 'If you are unsure whether the animal is a rat or a mouse, keep the identification tentative. [Rodent control services](/services/rodent-control) cover both; knowing the likely species helps plan a more appropriate response.' },
      { type: 'h2', text: 'Check the boundary of the home' },
      { type: 'p', text: 'Inspect accessible gaps around doors, pipes, vents and service openings. Also check food storage, rubbish areas and clutter near the building. Report defects in shared spaces to building management rather than attempting repairs to shared drains or services yourself.' },
      { type: 'p', text: 'Use suitable durable materials for repairs and preserve ventilation and fire-safety requirements. If activity is inside an inaccessible cavity, consider getting professional advice before closing the suspected opening, so that sealing and control can be planned together.' },
      { type: 'h2', text: 'Remove dependable food sources' },
      { type: 'p', text: 'Keep food in closed containers, promptly clean spills, secure rubbish lids and avoid leaving pet food out overnight. Store items so that accessible edges can be checked rather than hidden behind piles of clutter. These measures make the home less attractive; they do not establish that all rodents have gone.' },
      { type: 'h2', text: 'Do not sweep or vacuum droppings' },
      { type: 'p', text: 'CDC advises against dry sweeping or vacuuming rodent urine, droppings and nesting material. Doing so can disturb contaminated material. Isolate the affected area and consult its cleanup guidance before starting.' },
      { type: 'p', text: 'For the full step-by-step method, including protective gloves and wetting contamination with disinfectant before removal, follow the CDC page directly rather than this summary. Never mix disinfectants. Heavy contamination, ventilation systems or spaces you cannot safely access require professional advice. This article is not a complete cleanup protocol.' },
      { type: 'h2', text: 'Use a control plan, not improvised poison' },
      { type: 'p', text: 'Traps and rodenticides have different hazards and placement requirements; EPA restricts how some rodenticide products may be sold and used to protect children, pets and wildlife. Keep any device or product away from children and pets and follow instructions. Do not prepare homemade poison or place loose bait around kitchens or shared areas. Ask a professional how risks to people, pets and other animals will be managed.' },
      { type: 'p', text: 'Arrange an inspection if fresh evidence continues, activity involves several areas, or you cannot locate the entry route. See [RemovePest rat control in Mumbai](/services/rats-control) and [contact RemovePest](/contact). Request an inspection-based plan rather than a promised result from a single product.' },
    ],
    sources: [
      { name: 'CDC: Controlling wild rodent infestations', url: 'https://www.cdc.gov/healthy-pets/rodent-control/' },
      { name: 'CDC: Seal up to prevent rodents', url: 'https://www.cdc.gov/healthy-pets/rodent-control/seal-up.html' },
      { name: 'CDC: How to clean up after rodents', url: 'https://www.cdc.gov/healthy-pets/rodent-control/clean-up.html' },
      { name: 'University of California IPM: Rats', url: 'https://ipm.ucanr.edu/PMG/PESTNOTES/pn74106.html' },
      { name: 'EPA: Restrictions on rodenticide products', url: 'https://www.epa.gov/rodenticides/restrictions-rodenticide-products' },
    ],
  },
  {
    slug: 'rat-vs-mouse',
    title: 'Rat vs mouse: what household signs can tell you',
    description:
      'Size, ears, droppings and gnaw marks can hint at a rat or a mouse, but none settles it alone. Learn what to record safely and why prevention overlaps.',
    datePublished: '2026-10-21',
    image: '/images/services/rodent-control.png',
    imageAlt: 'Telling rats and mice apart at home',
    service: { name: 'Rodent control in Mumbai', path: '/services/rodent-control' },
    blocks: [
      { type: 'p', text: 'Rats and mice are different rodents, but a brief sighting is not always enough to distinguish them. A young rat may look similar to a mouse, and both can leave evidence without being seen. Identification helps choose the next step; it should not depend on touching an animal or its droppings.' },
      { type: 'h2', text: 'Compare clues, not one feature' },
      { type: 'p', text: 'University of California IPM guidance describes house mice as small rodents with relatively large ears, and its rat guidance describes considerably larger adult rats. Use these as clues, not a species test. The limits in the table are practical cautions, not formal identification rules. Avoid exact size rules based on a single photograph.' },
      {
        type: 'table',
        caption: 'Clues that may help distinguish rats from mice',
        head: ['Clue', 'What it may suggest', 'Why it is not conclusive'],
        rows: [
          ['Body size', 'An adult rat is generally larger than an adult house mouse.', 'Age, distance and a partial view can mislead.'],
          ['Ears', 'House mice have relatively large ears for their small bodies.', 'Appearance varies, and a rushed sighting hides proportions.'],
          ['Droppings', 'Droppings can help an inspector assess rodent activity.', 'Photographs need context and scale; shape alone is not a dependable household diagnosis.'],
          ['Gnaw marks', 'Damaged packaging or fresh gnawing can indicate activity.', 'They do not reliably establish species on their own.'],
        ],
      },
      { type: 'h2', text: 'Gather useful evidence safely' },
      { type: 'p', text: 'Write down where and when you saw the animal, what food or packaging was affected, and whether evidence reappears. If safe, photograph the area from a distance. Do not handle droppings or put a household object beside them for scale. Do not approach a live rodent, corner it or ask a child to help identify it.' },
      { type: 'p', text: 'A clear photograph of an animal or its activity can help a professional, but it may still not settle the identification. Tracking repeated activity and inspecting accessible entry points are often more useful than arguing over one uncertain sighting.' },
      { type: 'h2', text: 'Prevention priorities are similar' },
      { type: 'p', text: 'Both rats and mice benefit from available food and shelter. Secure food and rubbish, clean spills, reduce clutter and check accessible gaps around the home. Small openings should not be ignored simply because you suspect a large animal: University of California IPM guidance notes that mice can enter through openings as small as 1/4 inch (about 6 mm).' },
      { type: 'p', text: 'Do not block ventilation or alter electrical installations during gap repairs. Shared-building problems may need coordinated inspection and maintenance.' },
      { type: 'h2', text: 'Do not let uncertainty delay safe cleanup' },
      { type: 'p', text: 'Treat rodent contamination cautiously regardless of whether you think it came from a rat or a mouse. CDC advises against sweeping or vacuuming droppings before appropriate wet cleanup. Follow its current cleanup guidance, including disinfectant label precautions, and seek help for heavy contamination or inaccessible areas.' },
      { type: 'h2', text: 'Which service page is relevant?' },
      { type: 'p', text: 'For confirmed rat activity, [rat control in Mumbai](/services/rats-control) is the more specific service. If identification is uncertain or the concern includes mice, [rodent control in Mumbai](/services/rodent-control) is broader. These are existing services, not a claim that you can identify a species from this article alone. [Contact RemovePest](/contact) for an inspection-based assessment.' },
    ],
    sources: [
      { name: 'University of California IPM: House mouse', url: 'https://ipm.ucanr.edu/PMG/PESTNOTES/pn7483.html' },
      { name: 'CDC: Controlling wild rodent infestations', url: 'https://www.cdc.gov/healthy-pets/rodent-control/' },
      { name: 'CDC: Seal up to prevent rodents', url: 'https://www.cdc.gov/healthy-pets/rodent-control/seal-up.html' },
      { name: 'CDC: How to clean up after rodents', url: 'https://www.cdc.gov/healthy-pets/rodent-control/clean-up.html' },
      { name: 'University of California IPM: Rats', url: 'https://ipm.ucanr.edu/PMG/PESTNOTES/pn74106.html' },
    ],
  },
  {
    slug: 'early-termite-signs',
    title: 'Early termite signs: what to check and when to arrange an inspection',
    description:
      'How to tell winged termites from flying ants, what mud tubes and damaged timber may mean, and why a visual check cannot rule out hidden termites.',
    datePublished: '2026-10-21',
    image: '/images/services/fly-termite.png',
    imageAlt: 'Checking for early termite signs in a Mumbai home',
    service: { name: 'Termite control in Mumbai', path: '/services/termite-control' },
    blocks: [
      { type: 'p', text: 'Termite activity can be hidden. A visible clue is a reason to investigate, but the absence of obvious damage does not prove a building is termite-free. The practical goal is to record suspicious signs and arrange a qualified assessment before attempting treatment.' },
      { type: 'h2', text: 'Winged insects or shed wings' },
      { type: 'p', text: 'EPA explains that a swarm or visible damage may be the first indication of termites. Winged termites can be confused with flying ants. Termites typically have straight antennae, a broadly joined body rather than a pinched waist, and wings of similar length. Ants typically have elbowed antennae, a narrow waist and front wings longer than the rear wings.' },
      { type: 'p', text: 'These are identification clues, not a guarantee from a blurry photo. Photograph insects or wings if you can do so safely; do not handle unfamiliar insects or disturb a nest.' },
      { type: 'h2', text: 'Mud tubes and suspicious wood damage' },
      { type: 'p', text: 'Mud tubes on accessible surfaces can be associated with subterranean termite activity. Damaged timber may also warrant investigation. University of California IPM guidance describes subterranean, drywood and dampwood termites separately; they live and feed differently, so not every infestation produces a visible mud tube.' },
      { type: 'p', text: 'Look at accessible door frames, skirting, timber near moisture and areas where wood meets masonry. Do not dismantle fittings, probe structural timber, climb into unsafe roof spaces or break tubes to conduct a home test. Photograph the location and ask an inspector to interpret it.' },
      { type: 'h2', text: 'Distinguish a clue from a diagnosis' },
      { type: 'p', text: 'Blistering paint, a sticking door or damaged wood can have causes other than termites; moisture is a common one, and moist wood itself attracts some termite types. One symptom cannot identify the cause. Likewise, as a practical caution, tapping timber and hearing a hollow sound should not be treated as proof either way.' },
      { type: 'p', text: 'Record when you noticed the change, whether there is a leak nearby and whether it appears to be progressing. Existing photographs, repair records and safely visible evidence may help an inspection. Do not claim a building is structurally safe based on a pest check; suspected structural problems need an appropriately qualified assessment.' },
      { type: 'h2', text: 'Reduce avoidable moisture and access' },
      { type: 'p', text: 'Repair or report leaks, maintain drainage and avoid storing timber directly against the building where practical; reducing moisture and wood-to-soil contact are prevention measures described by University of California IPM. Preserve necessary ventilation. These are prevention measures, not a replacement for treatment when active infestation is confirmed.' },
      { type: 'p', text: 'Do not pour household chemicals into suspected termite pathways or use unlabelled products. Treatment depends on the pest, building and extent of activity; product choice and application should follow an inspection and applicable local requirements.' },
      { type: 'h2', text: 'When to get help' },
      { type: 'p', text: 'Arrange an assessment for suspicious wings, tubes or timber damage rather than waiting for a larger problem. Ask the inspector what evidence was found, what areas were checked, what could not be accessed and whether follow-up is needed. A useful report explains uncertainty as well as findings.' },
      { type: 'p', text: 'See [RemovePest termite control in Mumbai](/services/termite-control) or [contact RemovePest](/contact) for inspection enquiries.' },
    ],
    sources: [
      { name: 'EPA: Termites—how to identify and control them', url: 'https://www.epa.gov/safepestcontrol/termites-how-identify-and-control-them' },
      { name: 'University of California IPM: Termites', url: 'https://ipm.ucanr.edu/PMG/PESTNOTES/pn7415.html' },
    ],
  },
  {
    slug: 'reducing-mosquitoes-at-home',
    title: 'Reducing mosquitoes at home: a weekly water and screen checklist',
    description:
      'A practical routine for emptying or covering standing water, keeping drains clear, repairing screens and using repellents by their labels to reduce mosquitoes.',
    datePublished: '2026-10-21',
    image: '/images/services/mosquito-control.png',
    imageAlt: 'Reducing mosquitoes around a Mumbai home',
    service: { name: 'Mosquito control in Mumbai', path: '/services/mosquito-control' },
    blocks: [
      { type: 'p', text: 'The most useful household starting point is to look for water that mosquitoes can use for breeding and gaps that let them indoors. Prevention can reduce opportunities around your home, but it cannot remove every source in the surrounding area or guarantee that bites stop.' },
      { type: 'h2', text: 'Make a regular standing-water check' },
      { type: 'p', text: 'Walk through accessible indoor and outdoor areas regularly. Checking about once a week, and again after rain, is a practical routine because water can collect quickly. Look at plant saucers, buckets, unused containers, discarded packaging and other items that can collect water. Empty, clean, cover or remove them as appropriate. Do not empty contaminated water somewhere it will create another pool.' },
      { type: 'p', text: "WHO's household guidance recommends covering water-storage containers, maintaining drains and gutters, and disposing of unused items that collect water. A small container should not be dismissed simply because it does not look like a pond." },
      { type: 'h2', text: 'Cover stored water and maintain accessible drainage' },
      { type: 'p', text: 'Use suitable tight-fitting covers on water storage where practical. Clean containers according to their purpose and safe maintenance requirements. Keep accessible drains clear and report persistent pooling, damaged covers or blocked shared drains to building management.' },
      { type: 'p', text: 'Do not climb onto roofs or enter tanks to do a quick mosquito check. As a safety precaution, never add pesticide, oil or improvised chemicals to drinking-water storage. If water cannot be emptied or properly covered, seek locally appropriate advice rather than improvising a treatment.' },
      { type: 'h2', text: 'Keep mosquitoes from entering' },
      { type: 'p', text: 'Check window and door screens for holes and gaps and repair them where practical. Close unscreened openings when doing so is safe and compatible with necessary ventilation. Screens help limit entry, but cannot address mosquitoes already indoors or breeding sources elsewhere.' },
      { type: 'p', text: 'For bite prevention, clothing that covers exposed skin and repellents used according to their labels can help. EPA advises reading the label and following its directions, including any precautions for children. Do not apply products near eyes or mouth, and do not assume a product is suitable for everyone just because it is marketed as natural.' },
      { type: 'h2', text: 'Coordinate problems beyond your home' },
      { type: 'p', text: 'Repeated activity may involve shared courtyards, drains or water-storage areas. Note where water accumulates and report accessible evidence to the person responsible for maintenance. Do not enter neighbouring property or shared infrastructure to treat it yourself.' },
      { type: 'p', text: 'Mosquito control is not the same as diagnosing illness. If you feel unwell after bites, seek medical advice; do not infer the cause from the number or appearance of bites.' },
      { type: 'h2', text: 'When professional advice is useful' },
      { type: 'p', text: 'Seek assessment when breeding sources are inaccessible, persistent pooling cannot be resolved or activity remains substantial despite prevention. Ask what source was identified, what non-chemical measures are recommended and what precautions apply to any proposed product.' },
      { type: 'p', text: 'See [RemovePest mosquito control in Mumbai](/services/mosquito-control) or [contact RemovePest](/contact). An inspection should guide the response; this checklist is not a promise of complete elimination.' },
    ],
    sources: [
      { name: 'PAHO/WHO: Preventing mosquito breeding at home', url: 'https://www.who.int/docs/default-source/infographics-pdf/preventing-mosquitoes-breeding.pdf' },
      { name: 'EPA: Smart pest control to protect your health', url: 'https://www.epa.gov/pesticides/smart-pest-control-protect-your-health' },
      { name: 'EPA: Using insect repellents safely and effectively', url: 'https://www.epa.gov/insect-repellents/using-insect-repellents-safely-and-effectively' },
    ],
  },
];

export const blogMap: Record<string, BlogPost> = Object.fromEntries(blogPosts.map((p) => [p.slug, p]));
