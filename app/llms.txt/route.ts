import { BUSINESS, SITE_URL } from '../lib/site';
import { serviceList } from '../lib/services';
import { locationsByRegion, regionOrder, regions } from '../lib/locations';
import { getAllPosts } from '../lib/blog';

export const dynamic = 'force-static';

function build() {
  const services = serviceList
    .map((s) => `- [${s.name}](${SITE_URL}/services/${s.slug}): ${s.description}`)
    .join('\n');

  const areas = regionOrder
    .map((r) => {
      const list = locationsByRegion(r);
      if (!list.length) return '';
      return `### ${regions[r].label}\n\n${list
        .map((l) => `- [Pest control in ${l.name}](${SITE_URL}/locations/${l.slug})`)
        .join('\n')}`;
    })
    .filter(Boolean)
    .join('\n\n');

  return `# ${BUSINESS.name} — Pest Control Services in Mumbai

> ${BUSINESS.name} (also known as ${BUSINESS.legalName}) is a pest control company based in Bandra West, Mumbai, India, operating since ${BUSINESS.foundingYear}. It treats cockroaches, termites, bed bugs, rodents, mosquitoes and other pests for homes, housing societies and businesses across Mumbai, Thane and Navi Mumbai, 24/7, with a free inspection.

## Key facts

- Name: ${BUSINESS.name}
- Phone / WhatsApp: ${BUSINESS.phoneDisplay} (24 hours, 7 days)
- Email: ${BUSINESS.email}
- Address: ${BUSINESS.address.streetAddress}, ${BUSINESS.address.addressLocality}, ${BUSINESS.cityLine}, India
- Google Maps: ${BUSINESS.mapsUrl}
- Website: ${SITE_URL}
- How it works: technicians travel to the customer's home, office, shop or restaurant; customers do not need to visit the office
- Team: about ${BUSINESS.teamSize} people, with same-day visits available across the Mumbai region
- Offices: one, in Bandra West. The area pages below are places served by visiting technicians, not branches
- Service area: Mumbai, Thane, Navi Mumbai, Mira-Bhayandar, Vasai-Virar (Maharashtra, India)
- Pricing: general pest control from ₹500; final price depends on property size, pest and treatment
- Free inspection: yes, for new customers
- Warranty: 3 months to 1 year depending on the service, with free re-treatment if pests return
- Customers: business-reported 5000+ customers served

## Services

${services}

## Guides

${getAllPosts().map((p) => `- [${p.title}](${SITE_URL}/blog/${p.slug}): ${p.description}`).join('\n')}

## Key pages

- [Home](${SITE_URL}/)
- [All services](${SITE_URL}/services)
- [Service areas](${SITE_URL}/locations)
- [About](${SITE_URL}/about)
- [Gallery](${SITE_URL}/gallery)
- [Blog](${SITE_URL}/blog)
- [Contact / booking](${SITE_URL}/contact)

## Service areas

${areas}

## Sitemap

${SITE_URL}/sitemap.xml
`;
}

export async function GET() {
  return new Response(build(), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=86400, stale-while-revalidate=604800',
    },
  });
}
