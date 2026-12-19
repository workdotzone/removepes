import HeroSection from '../../components/HeroSection';
import FaqSection from '../../components/FaqSection';
import Breadcrumbs from '../../components/Breadcrumbs';
import SeoArticle from '../../components/SeoArticle';
import AreaGuides from '../../components/AreaGuides';
import { locationArticles } from '../../content/locations';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { serviceCards } from '../../lib/serviceCards';
import {
  locations,
  locationMap,
  nearbyLocations,
  placeLabel,
  cityOf,
  regions,
} from '../../lib/locations';
import {
  BUSINESS,
  BUSINESS_ID,
  absoluteUrl,
  breadcrumbJsonLd,
  faqJsonLd,
  ldJson,
  pageMetadata,
  webPageJsonLd,
} from '../../lib/site';

// Only the areas we list are valid; anything else is a real 404 (no soft-404s).
export const dynamicParams = false;

export async function generateStaticParams() {
  return locations.map((l) => ({ area: l.slug }));
}

function titleFor(label: string) {
  const long = `Pest Control in ${label} – Free Inspection | RemovePest`;
  return long.length <= 62 ? long : `Pest Control in ${label} | RemovePest`;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ area: string }>;
}): Promise<Metadata> {
  const { area } = await params;
  const location = locationMap[area];
  if (!location) return {};
  const label = placeLabel(location);
  return pageMetadata({
    title: titleFor(label),
    description: `Pest control in ${label}: cockroach, termite, bed bug, rodent & mosquito treatment. ${location.region === 'outstation' ? 'Visits by appointment' : 'Same-day visit'}, free inspection. Call ${BUSINESS.phoneDisplay}.`,
    path: `/locations/${area}`,
    keywords: [
      `pest control ${location.name}`,
      `pest control in ${location.name}`,
      `pest control services ${location.name}`,
      `cockroach control ${location.name}`,
      `termite control ${location.name}`,
      `bed bug treatment ${location.name}`,
      `pest control near me ${location.name}`,
    ],
    image: {
      url: '/images/hero/og.jpg',
      width: 1200,
      height: 630,
      alt: `Pest control services in ${label} by RemovePest`,
    },
  });
}

export default async function LocationPage({
  params,
}: {
  params: Promise<{ area: string }>;
}) {
  const { area } = await params;
  const location = locationMap[area];
  if (!location) notFound();

  const region = regions[location.region];
  const label = placeLabel(location);
  const city = cityOf(location);
  const nearby = nearbyLocations(area);
  const path = `/locations/${area}`;
  // Places outside the Mumbai region are visited by appointment, not the same day.
  const sameDay = location.region !== 'outstation';

  const faqs = [
    { q: `Do you provide pest control in ${location.name}?`, a: `Yes. RemovePest provides pest control across ${label}. ${location.description} ${sameDay ? 'Same-day and next-day appointments are available' : 'Visits are scheduled in advance'} — call ${BUSINESS.phoneDisplay}.` },
    { q: `Do you have an office in ${location.name}?`, a: `Our office is in Bandra West, Mumbai, and you do not need to come to it. We have a team of about ${BUSINESS.teamSize} people, and a technician visits your home, office, shop or restaurant in ${location.name}${sameDay ? ', usually the same day you call' : ' on a date agreed with you'}.` },
    { q: `Which pests are most common in ${location.name}?`, a: `In ${location.name} and the wider ${region.label} area we most often treat ${region.commonPests.map((p) => p.pest.toLowerCase()).join(', ')}.` },
    { q: `How much does pest control cost in ${location.name}?`, a: 'General pest control starts from ₹500 for a small flat. The final price depends on property size, pest type and treatment method. We give a free inspection and a written quote with no hidden charges.' },
    { q: `Can pest control be done in a rented flat or housing society in ${location.name}?`, a: `Yes. We regularly service rented flats and housing societies in ${location.name}, and offer Annual Maintenance Contracts (AMC) for societies and building management.` },
    { q: `Do you provide pest control for restaurants and offices in ${location.name}?`, a: `Yes. We handle commercial pest control for restaurants, hotels, offices, hospitals and warehouses in ${location.name}, with FSSAI-compliant service reports for audits.` },
    { q: `How do I book pest control in ${location.name}?`, a: `Call or WhatsApp ${BUSINESS.phoneDisplay}, or fill in the contact form. We are available 24/7 and ${sameDay ? `offer same-day visits in ${location.name}` : 'will agree a visit date with you'}.` },
  ];

  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Service Areas', path: '/locations' },
    { name: `Pest Control in ${location.name}`, path },
  ];

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${absoluteUrl(path)}#service`,
    name: `Pest Control in ${label}`,
    serviceType: 'Pest control',
    description: `Residential and commercial pest control in ${label}. ${location.description}`,
    url: absoluteUrl(path),
    provider: { '@id': BUSINESS_ID },
    areaServed: {
      '@type': 'Place',
      name: location.name,
      containedInPlace: { '@type': 'City', name: city },
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: `Pest control services in ${location.name}`,
      itemListElement: serviceCards.map((s) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: `${s.title} in ${location.name}`, url: absoluteUrl(s.href) },
      })),
    },
  };

  const summary = `Need pest control in ${label}? RemovePest treats cockroaches, termites, bed bugs, rodents, mosquitoes and other pests in homes, societies and businesses across ${location.name}. ${sameDay ? `Our team of about ${BUSINESS.teamSize} people visits customers every day, so a technician can usually reach ${location.name} the same day` : 'Visits are scheduled in advance'}. Inspection is free, and treatments start from ₹500. Call ${BUSINESS.phoneDisplay} (24/7).`;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={ldJson(webPageJsonLd({ path, name: `Pest Control in ${label}`, description: summary }))} />
      <script type="application/ld+json" dangerouslySetInnerHTML={ldJson(serviceSchema)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={ldJson(faqJsonLd(faqs))} />
      <script type="application/ld+json" dangerouslySetInnerHTML={ldJson(breadcrumbJsonLd(crumbs))} />

      <Breadcrumbs items={crumbs} />

      <HeroSection
        title={`Pest Control Services in ${label}`}
        subtitle={`Professional pest management in ${location.name}. ${location.description} ${sameDay ? 'Same-day service available.' : 'Visits by appointment.'} Call ${BUSINESS.phoneDisplay} for a free inspection.`}
        showContactForm={true}
        heroImage="/images/hero/banner.png"
        heroImageAlt={`Pest control technician treating a home in ${location.name}`}
      />

      {/* Quick answer — written for featured snippets, voice assistants and AI answers */}
      <section className="py-10 bg-white dark:bg-slate-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="speakable-summary text-lg text-gray-700 dark:text-gray-200 leading-relaxed">{summary}</p>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-gray-50 dark:bg-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-blue-950 dark:text-white mb-4">
              Why Choose RemovePest in {location.name}?
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              Trusted by families, housing societies and businesses in {location.name}.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="text-5xl mb-4" aria-hidden="true">✓</div>
              <h3 className="text-xl font-bold text-blue-950 dark:text-white mb-2">15+ Years Experience</h3>
              <p className="text-gray-600 dark:text-gray-300">Trained technicians serving {location.name} and the {region.label} area since 2010.</p>
            </div>
            <div className="text-center p-6">
              <div className="text-5xl mb-4" aria-hidden="true">🛡️</div>
              <h3 className="text-xl font-bold text-blue-950 dark:text-white mb-2">Safe for Family &amp; Pets</h3>
              <p className="text-gray-600 dark:text-gray-300">Government-approved chemicals and odourless gel baits, safe for homes with children and pets in {location.name}.</p>
            </div>
            <div className="text-center p-6">
              <div className="text-5xl mb-4" aria-hidden="true">⚡</div>
              <h3 className="text-xl font-bold text-blue-950 dark:text-white mb-2">{sameDay ? 'Same-Day Service' : 'Scheduled Visits'}</h3>
              <p className="text-gray-600 dark:text-gray-300">
                {sameDay
                  ? `Emergency and same-day pest control across ${location.name} — 24 hours, 7 days a week.`
                  : `Visits to ${location.name} are planned in advance. Call us any time to agree a date.`}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Local pest context — unique per region */}
      <section className="py-16 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-blue-950 dark:text-white mb-4">
            Common Pest Problems in {location.name}
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 max-w-4xl">{region.context}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {region.commonPests.map((p) => (
              <Link
                key={p.slug}
                href={`/services/${p.slug}`}
                className="block p-5 rounded-xl border border-gray-200 dark:border-slate-700 hover:border-blue-500 transition"
              >
                <h3 className="font-bold text-blue-950 dark:text-white mb-1">{p.pest} in {location.name}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">Common due to {p.why}.</p>
                <span className="mt-2 inline-block text-sm font-semibold text-blue-600 dark:text-blue-400">
                  {p.pest} treatment →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-16 bg-gray-50 dark:bg-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-blue-950 dark:text-white mb-4">
              Pest Control Services in {location.name}
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              Complete pest management for every type of pest problem in {location.name}.
            </p>
          </div>
          {/* Names only: the details live on the service pages, not repeated on every area page. */}
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {serviceCards.map((service) => (
              <li key={service.href}>
                <Link
                  href={service.href}
                  className="block p-4 rounded-lg bg-white dark:bg-slate-700 border border-gray-200 dark:border-slate-600 hover:border-blue-500 font-semibold text-blue-950 dark:text-white transition"
                >
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {locationArticles[area] && <SeoArticle article={locationArticles[area]} />}

      <FaqSection
        title={`Pest Control in ${location.name} — FAQs`}
        subtitle={`Common questions about our pest control services in ${label}.`}
        faqs={faqs}
      />

      <AreaGuides areaSlug={area} serviceSlugs={region.commonPests.map((p) => p.slug)} />

      {/* Nearby areas — internal links within the same region */}
      {nearby.length > 0 && (
        <section className="py-12 bg-white dark:bg-slate-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-blue-950 dark:text-white mb-6 text-center">
              Pest Control Near {location.name}
            </h2>
            <ul className="flex flex-wrap justify-center gap-3">
              {nearby.map((n) => (
                <li key={n.slug}>
                  <Link
                    href={`/locations/${n.slug}`}
                    className="inline-block bg-gray-100 dark:bg-slate-700 hover:bg-blue-600 hover:text-white text-gray-700 dark:text-gray-300 px-4 py-2 rounded-full text-sm font-medium transition"
                  >
                    Pest control in {n.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/locations"
                  className="inline-block border border-blue-600 text-blue-600 dark:text-blue-400 px-4 py-2 rounded-full text-sm font-medium transition hover:bg-blue-600 hover:text-white"
                >
                  All service areas →
                </Link>
              </li>
            </ul>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-blue-950 to-blue-900 dark:from-slate-900 dark:to-slate-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Book Pest Control in {location.name} Today</h2>
          <p className="text-xl text-blue-100 mb-8">Free inspection. {sameDay ? `Same-day service across ${label}.` : 'Visits by appointment.'}</p>
          <div className="space-y-4 sm:space-y-0 sm:space-x-4 flex flex-col sm:flex-row justify-center">
            <a href={BUSINESS.phoneHref} className="bg-yellow-400 hover:bg-yellow-500 text-blue-950 font-bold py-3 px-8 rounded-lg transition inline-block">
              Call Now: {BUSINESS.phoneDisplay}
            </a>
            <Link href="/contact" className="border-2 border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-blue-950 font-bold py-3 px-8 rounded-lg transition inline-block">
              Book Free Inspection
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
