export type RegionKey =
  | 'south-mumbai'
  | 'central-mumbai'
  | 'western-suburbs'
  | 'eastern-suburbs'
  | 'thane'
  | 'navi-mumbai'
  | 'mira-vasai-virar'
  | 'raigad'
  | 'outstation';

export type Region = {
  key: RegionKey;
  label: string;
  /** City shown in titles, e.g. "Pest Control in Vashi, Navi Mumbai". */
  city: string;
  /** Administrative district, used in schema. */
  district: string;
  /** Region-specific, factual context so location pages are not near-duplicates. */
  context: string;
  /** Pests we most often treat in this region, with the matching service slug. */
  commonPests: { pest: string; slug: string; why: string }[];
};

export const regions: Record<RegionKey, Region> = {
  'south-mumbai': {
    key: 'south-mumbai',
    label: 'South Mumbai',
    city: 'Mumbai',
    district: 'Mumbai City',
    context:
      'South Mumbai has many heritage and cessed buildings with timber beams, old shared drainage lines and dense market lanes. That combination makes termites, wood borer, cockroaches and rodents the most frequent problems we treat here, along with pest audits for offices, banks and restaurants.',
    commonPests: [
      { pest: 'Termites', slug: 'termite-control', why: 'old timber, wooden flooring and heritage furniture' },
      { pest: 'Cockroaches', slug: 'cockroach-control', why: 'shared ducts and old drainage lines' },
      { pest: 'Rodents', slug: 'rodent-control', why: 'markets, godowns and restaurant lanes' },
      { pest: 'Wood borer', slug: 'wood-borer-control', why: 'antique and teak furniture' },
    ],
  },
  'central-mumbai': {
    key: 'central-mumbai',
    label: 'Central Mumbai',
    city: 'Mumbai',
    district: 'Mumbai City',
    context:
      'Central Mumbai mixes older chawls and low-rise buildings with redeveloped towers and mill-compound offices. Cockroaches and bed bugs spread easily between closely packed flats, and the many commercial kitchens here need regular, FSSAI-compliant pest management.',
    commonPests: [
      { pest: 'Cockroaches', slug: 'cockroach-control', why: 'closely packed flats and commercial kitchens' },
      { pest: 'Bed bugs', slug: 'bed-bugs-control', why: 'hostels, PGs and shared accommodation' },
      { pest: 'Rodents', slug: 'rodent-control', why: 'redevelopment sites and old buildings' },
      { pest: 'Mosquitoes', slug: 'mosquito-control', why: 'construction sites holding monsoon water' },
    ],
  },
  'western-suburbs': {
    key: 'western-suburbs',
    label: 'Western Suburbs',
    city: 'Mumbai',
    district: 'Mumbai Suburban',
    context:
      'The Western Suburbs are dominated by high-rise housing societies, restaurants and offices, with creeks and mangroves along the coast. Mosquitoes peak during the June–September monsoon, cockroaches are common in society ducts, and termites often attack modular wardrobes and kitchens.',
    commonPests: [
      { pest: 'Cockroaches', slug: 'cockroach-control', why: 'society ducts and restaurant kitchens' },
      { pest: 'Mosquitoes', slug: 'mosquito-control', why: 'creeks, mangroves and monsoon water-logging' },
      { pest: 'Termites', slug: 'termite-control', why: 'modular furniture and wooden wardrobes' },
      { pest: 'Bed bugs', slug: 'bed-bugs-control', why: 'rented flats and frequent travel' },
    ],
  },
  'eastern-suburbs': {
    key: 'eastern-suburbs',
    label: 'Eastern Suburbs',
    city: 'Mumbai',
    district: 'Mumbai Suburban',
    context:
      'The Eastern Suburbs combine residential societies with industrial estates, warehouses and areas near the Mithi river, Powai lake and Thane creek. Rodents in godowns, mosquitoes near water bodies and cockroaches in older buildings are the main issues we handle here.',
    commonPests: [
      { pest: 'Rodents', slug: 'rodent-control', why: 'warehouses, industrial estates and nullahs' },
      { pest: 'Mosquitoes', slug: 'mosquito-control', why: 'lakes, creeks and open drains' },
      { pest: 'Cockroaches', slug: 'cockroach-control', why: 'older buildings and food outlets' },
      { pest: 'Flies', slug: 'fly-control', why: 'food processing units and markets' },
    ],
  },
  thane: {
    key: 'thane',
    label: 'Thane District',
    city: 'Thane',
    district: 'Thane',
    context:
      'Thane district has fast-growing townships next to green belts and hills, plus the industrial and warehousing hub of Bhiwandi. New buildings here benefit from pre-construction anti-termite treatment, while mosquitoes and rodents are common in areas near forests, creeks and godowns.',
    commonPests: [
      { pest: 'Termites', slug: 'termite-control', why: 'new construction near green belts' },
      { pest: 'Mosquitoes', slug: 'mosquito-control', why: 'creeks, lakes and monsoon rains' },
      { pest: 'Rodents', slug: 'rodent-control', why: 'warehouses and logistics parks' },
      { pest: 'Honey bees', slug: 'honey-bee-control', why: 'hives on high-rise balconies and trees' },
    ],
  },
  'navi-mumbai': {
    key: 'navi-mumbai',
    label: 'Navi Mumbai',
    city: 'Navi Mumbai',
    district: 'Thane / Raigad',
    context:
      'Navi Mumbai is a planned city of residential nodes, the TTC MIDC industrial belt and wetlands along Thane creek. We regularly treat mosquitoes near wetlands, rodents and flies in MIDC units, and termites in both new and older CIDCO buildings.',
    commonPests: [
      { pest: 'Mosquitoes', slug: 'mosquito-control', why: 'wetlands and Thane creek' },
      { pest: 'Rodents', slug: 'rodent-control', why: 'MIDC factories and warehouses' },
      { pest: 'Termites', slug: 'termite-control', why: 'CIDCO buildings and new projects' },
      { pest: 'Cockroaches', slug: 'cockroach-control', why: 'housing societies and eateries' },
    ],
  },
  'mira-vasai-virar': {
    key: 'mira-vasai-virar',
    label: 'Mira-Bhayandar & Vasai-Virar',
    city: 'Mira-Bhayandar / Vasai-Virar',
    district: 'Thane / Palghar',
    context:
      'Mira-Bhayandar and Vasai-Virar are coastal, fast-growing areas with salt pans, creeks and many new residential projects. Mosquito control, pre-construction termite treatment and rodent control are the most requested services here.',
    commonPests: [
      { pest: 'Mosquitoes', slug: 'mosquito-control', why: 'salt pans, creeks and water-logging' },
      { pest: 'Termites', slug: 'termite-control', why: 'new residential projects' },
      { pest: 'Rodents', slug: 'rodent-control', why: 'open plots and construction sites' },
      { pest: 'Cockroaches', slug: 'cockroach-control', why: 'flats and shops' },
    ],
  },
  raigad: {
    key: 'raigad',
    label: 'Raigad (Karjat–Neral)',
    city: 'Raigad',
    district: 'Raigad',
    context:
      'The Karjat–Neral belt is mostly bungalows, farmhouses and weekend homes surrounded by greenery. Termites, honey-bee hives, spiders and weeds are the usual concerns, especially for homes that stay closed for weeks.',
    commonPests: [
      { pest: 'Termites', slug: 'termite-control', why: 'bungalows and wooden structures' },
      { pest: 'Honey bees', slug: 'honey-bee-control', why: 'trees and closed homes' },
      { pest: 'Weeds', slug: 'weed-control', why: 'gardens and open plots' },
      { pest: 'Spiders', slug: 'spider-control', why: 'homes that stay closed for long periods' },
    ],
  },
  outstation: {
    key: 'outstation',
    label: 'Maharashtra (outstation)',
    city: 'Maharashtra',
    district: 'Akola',
    context:
      'For locations outside the Mumbai Metropolitan Region we schedule visits in advance, mainly for commercial, warehouse and annual maintenance contract (AMC) work.',
    commonPests: [
      { pest: 'Termites', slug: 'termite-control', why: 'homes and warehouses' },
      { pest: 'Rodents', slug: 'rodent-control', why: 'grain storage and godowns' },
      { pest: 'Cockroaches', slug: 'cockroach-control', why: 'homes and food businesses' },
      { pest: 'Mosquitoes', slug: 'mosquito-control', why: 'monsoon season' },
    ],
  },
};

export type Location = { slug: string; name: string; region: RegionKey; description: string };

export const locations: Location[] = [
  { slug: 'airoli', name: 'Airoli', region: 'navi-mumbai', description: 'Serving Airoli, Ghansoli, Rabale, and Mahape in Navi Mumbai.' },
  { slug: 'akola', name: 'Akola', region: 'outstation', description: 'Providing pest control services in Akola and surrounding Maharashtra regions.' },
  { slug: 'ambernath', name: 'Ambernath', region: 'thane', description: 'Serving Ambernath East, Ambernath West, and nearby Badlapur areas.' },
  { slug: 'ambivali', name: 'Ambivali', region: 'thane', description: 'Covering Ambivali and surrounding areas on the Central railway line.' },
  { slug: 'andheri-midc', name: 'Andheri MIDC', region: 'western-suburbs', description: 'Specialized industrial pest control for Andheri MIDC, Chakala, and SEEPZ industrial zones.' },
  { slug: 'andheri-seepz', name: 'Andheri SEEPZ', region: 'western-suburbs', description: 'Covering SEEPZ Special Economic Zone and Andheri East IT and industrial corridors.' },
  { slug: 'andheri', name: 'Andheri', region: 'western-suburbs', description: 'Serving East and West Andheri, including MIDC, Chakala, Lokhandwala, and Versova.' },
  { slug: 'asalpha', name: 'Asalpha', region: 'eastern-suburbs', description: 'Covering Asalpha, Ghatkopar West border, and Kurla West nearby areas.' },
  { slug: 'asangaon', name: 'Asangaon', region: 'thane', description: 'Serving Asangaon and surrounding areas on the Central railway line near Thane.' },
  { slug: 'bandra', name: 'Bandra', region: 'western-suburbs', description: 'Covering Bandra East, Bandra West, BKC, Khar, and Santacruz areas.' },
  { slug: 'bhandup', name: 'Bhandup', region: 'eastern-suburbs', description: 'Serving Bhandup East, Bhandup West, and Nahur areas on the Central line.' },
  { slug: 'bhayandar', name: 'Bhayandar', region: 'mira-vasai-virar', description: 'Covering Bhayandar East, Bhayandar West, Naigaon, and Mira Road borders.' },
  { slug: 'bhiwandi', name: 'Bhiwandi', region: 'thane', description: 'Covering Bhiwandi city, industrial hubs, warehouses, and nearby Thane areas.' },
  { slug: 'boisar', name: 'Boisar', region: 'mira-vasai-virar', description: 'Serving Boisar, Tarapur MIDC, and surrounding North Maharashtra coastal areas.' },
  { slug: 'borivali', name: 'Borivali', region: 'western-suburbs', description: 'Serving Borivali East, Borivali West, Dahisar, Kandivali borders and Eksar areas.' },
  { slug: 'byculla', name: 'Byculla', region: 'south-mumbai', description: 'Covering Byculla, Mazgaon, Dockyard Road, and Chinchpokli in Central Mumbai.' },
  { slug: 'charni-road', name: 'Charni Road', region: 'south-mumbai', description: 'Serving Charni Road, Girgaon, Marine Lines, and Grant Road nearby areas.' },
  { slug: 'chembur', name: 'Chembur', region: 'eastern-suburbs', description: 'Covering Chembur, Govandi, Mankhurd, Ghatkopar border, and Sion areas.' },
  { slug: 'churchgate', name: 'Churchgate', region: 'south-mumbai', description: 'Serving Churchgate, Nariman Point, Backbay, and South Mumbai business district.' },
  { slug: 'cst', name: 'CST', region: 'south-mumbai', description: 'Covering CST, Fort, Ballard Estate, and the heritage South Mumbai area.' },
  { slug: 'dadar', name: 'Dadar', region: 'central-mumbai', description: 'Covering Dadar, Shivaji Park, Parel, Lower Parel, and Worli areas.' },
  { slug: 'dahisar', name: 'Dahisar', region: 'western-suburbs', description: 'Serving Dahisar East, Dahisar West, Anand Nagar, Rawalpada and the Mira Road border.' },
  { slug: 'diva', name: 'Diva', region: 'thane', description: 'Serving Diva, Mumbra, Kalwa, and areas along the Central railway line near Thane.' },
  { slug: 'dombivali', name: 'Dombivali', region: 'thane', description: 'Covering Dombivali East, Dombivali West, and Kalyan-Dombivali Municipal Corporation areas.' },
  { slug: 'ghansoli', name: 'Ghansoli', region: 'navi-mumbai', description: 'Serving Ghansoli, Rabale, Airoli, and nearby Navi Mumbai industrial areas.' },
  { slug: 'ghatkopar', name: 'Ghatkopar', region: 'eastern-suburbs', description: 'Serving Ghatkopar East, Ghatkopar West, Asalpha, and Rajawadi areas.' },
  { slug: 'goregaon', name: 'Goregaon', region: 'western-suburbs', description: 'Serving Goregaon East, Goregaon West, NESCO, Film City, and Aarey Colony areas.' },
  { slug: 'govandi', name: 'Govandi', region: 'eastern-suburbs', description: 'Covering Govandi, Shivaji Nagar, Cheeta Camp, and Mankhurd nearby areas.' },
  { slug: 'grant-road', name: 'Grant Road', region: 'south-mumbai', description: 'Serving Grant Road, Tardeo, Nana Chowk, and Byculla adjacent areas.' },
  { slug: 'jogeshwari', name: 'Jogeshwari', region: 'western-suburbs', description: 'Covering Jogeshwari East, Jogeshwari West, Andheri border, and Western Express Highway areas.' },
  { slug: 'kalva', name: 'Kalva', region: 'thane', description: 'Serving Kalva, Mumbra, Diva, and Thane Creek industrial belt areas.' },
  { slug: 'kamothe', name: 'Kamothe', region: 'navi-mumbai', description: 'Covering Kamothe, Khandeshwar, and Panvel belt in Navi Mumbai.' },
  { slug: 'kandivali', name: 'Kandivali', region: 'western-suburbs', description: 'Covering Kandivali East, Kandivali West, Thakur Village, and Poisar areas.' },
  { slug: 'kanjurmarg', name: 'Kanjurmarg', region: 'eastern-suburbs', description: 'Serving Kanjurmarg East, Kanjurmarg West, and Bhandup-Vikhroli borders.' },
  { slug: 'khar-road', name: 'Khar Road', region: 'western-suburbs', description: 'Covering Khar West, Khar Danda, Santacruz, and Bandra nearby areas.' },
  { slug: 'kharghar', name: 'Kharghar', region: 'navi-mumbai', description: 'Serving Kharghar, Kalamboli, Kamothe, and CBD Belapur in Navi Mumbai.' },
  { slug: 'kurla', name: 'Kurla', region: 'eastern-suburbs', description: 'Serving Kurla East, Kurla West, BKC periphery, Nehru Nagar, and LBS Marg areas.' },
  { slug: 'lokhandwala', name: 'Lokhandwala', region: 'western-suburbs', description: 'Covering Lokhandwala Complex, Andheri West, Four Bungalows, and DN Nagar.' },
  { slug: 'lower-parel', name: 'Lower Parel', region: 'central-mumbai', description: 'Serving Lower Parel, Worli, Phoenix Mills, Kamala Mills, and Prabhadevi areas.' },
  { slug: 'mahalaxmi', name: 'Mahalaxmi', region: 'south-mumbai', description: 'Covering Mahalaxmi, Haji Ali, Worli, and Central Mumbai western coastal areas.' },
  { slug: 'mahim', name: 'Mahim', region: 'central-mumbai', description: 'Serving Mahim, Matunga, Dharavi, Sion, and Bandra nearby areas.' },
  { slug: 'malad', name: 'Malad', region: 'western-suburbs', description: 'Serving Malad East, Malad West, Mindspace, Marve, and Orlem areas.' },
  { slug: 'mankhurd', name: 'Mankhurd', region: 'eastern-suburbs', description: 'Covering Mankhurd, Govandi, Chembur, and Trombay nearby areas.' },
  { slug: 'marine-line', name: 'Marine Lines', region: 'south-mumbai', description: 'Serving Marine Lines, Churchgate, Charni Road, and South Mumbai areas.' },
  { slug: 'matunga', name: 'Matunga', region: 'central-mumbai', description: 'Covering Matunga East, Matunga West, Sion, King Circle, and Dharavi areas.' },
  { slug: 'mira-road', name: 'Mira Road', region: 'mira-vasai-virar', description: 'Serving Mira Road East, Bhayandar, Kashimira, and surrounding MMR areas.' },
  { slug: 'mulund', name: 'Mulund', region: 'eastern-suburbs', description: 'Covering Mulund East, Mulund West, LBS Marg, and Thane border areas.' },
  { slug: 'mumbai-central', name: 'Mumbai Central', region: 'south-mumbai', description: 'Serving Mumbai Central, Nagpada, Byculla, and Central Mumbai areas.' },
  { slug: 'nahur', name: 'Nahur', region: 'eastern-suburbs', description: 'Serving Nahur, Bhandup, Mulund, and Kanjurmarg nearby areas.' },
  { slug: 'naigaon', name: 'Naigaon', region: 'mira-vasai-virar', description: 'Covering Naigaon East, Naigaon West, Vasai, and Virar nearby areas.' },
  { slug: 'nalasopara', name: 'Nalasopara', region: 'mira-vasai-virar', description: 'Serving Nalasopara East, Nalasopara West, and Virar-Vasai belt.' },
  { slug: 'navi-mumbai', name: 'Navi Mumbai', region: 'navi-mumbai', description: 'Covering Vashi, Nerul, Belapur, Kharghar, Panvel, Airoli, and Ghansoli areas.' },
  { slug: 'neral', name: 'Neral', region: 'raigad', description: 'Serving Neral, Karjat, and the hill-station gateway areas near Mumbai.' },
  { slug: 'nerul', name: 'Nerul', region: 'navi-mumbai', description: 'Covering Nerul, Seawoods, Belapur, and CBD areas in Navi Mumbai.' },
  { slug: 'parel', name: 'Parel', region: 'central-mumbai', description: 'Serving Parel, Lower Parel, Currey Road, and Elphinstone Road areas.' },
  { slug: 'powai', name: 'Powai', region: 'eastern-suburbs', description: 'Covering Powai, Hiranandani, IIT Bombay, Chandivali, and Vikhroli areas.' },
  { slug: 'prabhadevi', name: 'Prabhadevi', region: 'central-mumbai', description: 'Serving Prabhadevi, Worli, Dadar, and Siddhivinayak Temple area.' },
  { slug: 'rabale', name: 'Rabale', region: 'navi-mumbai', description: 'Covering Rabale MIDC, Ghansoli, Airoli, and Thane Creek industrial belt.' },
  { slug: 'ram-mandir', name: 'Ram Mandir', region: 'western-suburbs', description: 'Serving Ram Mandir, Goregaon West, and Western line suburban areas.' },
  { slug: 'sakinaka', name: 'Sakinaka', region: 'western-suburbs', description: 'Covering Sakinaka, Andheri East, Chandivali, and MIDC nearby areas.' },
  { slug: 'santacruz', name: 'Santacruz', region: 'western-suburbs', description: 'Serving Santacruz East, Santacruz West, Vakola, Kalina, and Airport areas.' },
  { slug: 'sion', name: 'Sion', region: 'central-mumbai', description: 'Covering Sion, Dharavi, Matunga, King Circle, and Chembur areas.' },
  { slug: 'thane', name: 'Thane', region: 'thane', description: 'Serving Thane City, Wagle Estate, Kopri, Manpada, Majiwada, and Ghodbunder Road.' },
  { slug: 'titwala', name: 'Titwala', region: 'thane', description: 'Covering Titwala and the Kalyan-Badlapur belt on the Central railway line.' },
  { slug: 'trombe', name: 'Trombay', region: 'eastern-suburbs', description: 'Serving Trombay, Mankhurd, Govandi, and Chembur nearby industrial areas.' },
  { slug: 'turbhe', name: 'Turbhe', region: 'navi-mumbai', description: 'Covering Turbhe MIDC, Sanpada, Juinagar, and Nerul in Navi Mumbai.' },
  { slug: 'ulwe', name: 'Ulwe', region: 'navi-mumbai', description: 'Serving Ulwe, Dronagiri, Panvel, and the new NAINA township areas.' },
  { slug: 'wadala', name: 'Wadala', region: 'central-mumbai', description: 'Serving Wadala, Antop Hill, GTB Nagar, and Sewri areas.' },
  { slug: 'vasai', name: 'Vasai', region: 'mira-vasai-virar', description: 'Covering Vasai East, Vasai West, Nalasopara, and Virar nearby areas.' },
  { slug: 'vashi', name: 'Vashi', region: 'navi-mumbai', description: 'Serving Vashi, Turbhe, Juinagar, and Sanpada in Navi Mumbai.' },
  { slug: 'vasind', name: 'Vasind', region: 'thane', description: 'Covering Vasind and the Shahapur-Asangaon industrial and residential belt.' },
  { slug: 'versova', name: 'Versova', region: 'western-suburbs', description: 'Serving Versova, Andheri West, Four Bungalows, and the coastal fishing village area.' },
  { slug: 'vidya-vihar', name: 'Vidya Vihar', region: 'eastern-suburbs', description: 'Covering Vidya Vihar East, Vidya Vihar West, Ghatkopar, and Kurla nearby areas.' },
  { slug: 'vikhroli', name: 'Vikhroli', region: 'eastern-suburbs', description: 'Serving Vikhroli East, Vikhroli West, Kanjurmarg, and Powai nearby areas.' },
  { slug: 'vile-parle', name: 'Vile Parle', region: 'western-suburbs', description: 'Serving Vile Parle East, Vile Parle West, Airport zone, and Navpada areas.' },
  { slug: 'virar', name: 'Virar', region: 'mira-vasai-virar', description: 'Covering Virar East, Virar West, Vasai, and the Virar-Nalasopara belt.' },
  { slug: 'colaba', name: 'Colaba', region: 'south-mumbai', description: 'Serving Colaba, Cuffe Parade, Navy Nagar, and Backbay Reclamation areas.' },
  { slug: 'fort', name: 'Fort', region: 'south-mumbai', description: 'Covering Fort, Churchgate, Nariman Point, Marine Lines, and South Mumbai areas.' },
  { slug: 'worli', name: 'Worli', region: 'central-mumbai', description: 'Serving Worli, Lower Parel, Prabhadevi, Curry Road, and Elphinstone areas.' },
];

export const locationMap: Record<string, Location> = Object.fromEntries(
  locations.map((l) => [l.slug, l]),
);

export const regionOrder: RegionKey[] = [
  'south-mumbai',
  'central-mumbai',
  'western-suburbs',
  'eastern-suburbs',
  'thane',
  'navi-mumbai',
  'mira-vasai-virar',
  'raigad',
  'outstation',
];

export function locationsByRegion(key: RegionKey) {
  return locations.filter((l) => l.region === key);
}

/** Busiest areas, linked from the footer of every page and listed first on service pages. */
const popularSlugs = [
  'andheri', 'bandra', 'borivali', 'kandivali', 'malad', 'goregaon', 'santacruz', 'vile-parle',
  'mulund', 'ghatkopar', 'powai', 'chembur', 'kurla', 'dadar', 'worli', 'lower-parel', 'colaba',
  'thane', 'dombivali', 'navi-mumbai', 'vashi', 'nerul', 'kharghar', 'mira-road', 'vasai', 'virar',
];

export const popularLocations = popularSlugs.map((slug) => locationMap[slug]);

/** Areas of a region with the popular ones first. */
export function topLocationsByRegion(key: RegionKey, limit: number) {
  const popular = popularLocations.filter((l) => l.region === key);
  return [...popular, ...locationsByRegion(key).filter((l) => !popular.includes(l))].slice(0, limit);
}

/** Other areas in the same region — used for "nearby areas" internal links. */
export function nearbyLocations(slug: string, limit = 8) {
  const loc = locationMap[slug];
  if (!loc) return [];
  // Take the areas listed on either side of this one (wrapping round), so every
  // area in a region gets linked from its neighbours, not just the first few.
  const region = locationsByRegion(loc.region);
  const i = region.findIndex((l) => l.slug === slug);
  const out: Location[] = [];
  for (let step = 1; out.length < Math.min(limit, region.length - 1); step++) {
    const after = region[(i + step) % region.length];
    const before = region[(i - step + region.length * step) % region.length];
    if (after.slug !== slug && !out.includes(after)) out.push(after);
    if (out.length < limit && before.slug !== slug && !out.includes(before)) out.push(before);
  }
  return out;
}

/** "Andheri, Mumbai" / "Vashi, Navi Mumbai" / "Navi Mumbai" */
const CITY_OVERRIDE: Record<string, string> = {
  'mira-road': 'Mira-Bhayandar',
  bhayandar: 'Mira-Bhayandar',
  naigaon: 'Vasai-Virar',
  vasai: 'Vasai-Virar',
  nalasopara: 'Vasai-Virar',
  virar: 'Vasai-Virar',
  boisar: 'Palghar',
  kamothe: 'Navi Mumbai',
  ulwe: 'Navi Mumbai',
};

export function cityOf(loc: Location) {
  return CITY_OVERRIDE[loc.slug] ?? regions[loc.region].city;
}

export function placeLabel(loc: Location) {
  const city = cityOf(loc);
  return loc.name === city || city.includes(loc.name) ? loc.name : `${loc.name}, ${city}`;
}
