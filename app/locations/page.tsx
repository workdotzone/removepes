import type { Metadata } from 'next';
import Link from 'next/link';
import HeroSection from '../components/HeroSection';
import Breadcrumbs from '../components/Breadcrumbs';
import { locations, locationsByRegion, regionOrder, regions } from '../lib/locations';
import { BUSINESS, absoluteUrl, breadcrumbJsonLd, ldJson, pageMetadata, webPageJsonLd } from '../lib/site';

const description = `Pest control service areas: ${locations.length}+ localities across Mumbai, Thane, Navi Mumbai, Mira-Bhayandar & Vasai-Virar. Same-day visits. Call ${BUSINESS.phoneDisplay}.`;

export const metadata: Metadata = pageMetadata({
  title: 'Pest Control Service Areas – Mumbai, Thane, Navi Mumbai',
  description,
  path: '/locations',
  keywords: ['pest control near me', 'pest control Mumbai areas', 'pest control Thane', 'pest control Navi Mumbai'],
});

export default function LocationsIndex() {
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Service Areas', path: '/locations' },
  ];

  const itemList = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'RemovePest service areas',
    numberOfItems: locations.length,
    itemListElement: locations.map((l, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: `Pest control in ${l.name}`,
      url: absoluteUrl(`/locations/${l.slug}`),
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={ldJson(webPageJsonLd({ path: '/locations', name: 'Pest Control Service Areas', description }))} />
      <script type="application/ld+json" dangerouslySetInnerHTML={ldJson(itemList)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={ldJson(breadcrumbJsonLd(crumbs))} />

      <Breadcrumbs items={crumbs} />

      <HeroSection
        title="Pest Control Service Areas"
        subtitle={`RemovePest serves ${locations.length}+ localities across Mumbai, Thane, Navi Mumbai, Mira-Bhayandar and Vasai-Virar from our base in Bandra West. Same-day visits, 24/7.`}
      />

      <section className="py-10 bg-white dark:bg-slate-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="speakable-summary text-lg text-gray-700 dark:text-gray-200 leading-relaxed">
            Looking for pest control near you? RemovePest covers the whole Mumbai Metropolitan Region — South and Central
            Mumbai, the Western and Eastern Suburbs, Thane, Navi Mumbai, Mira-Bhayandar and Vasai-Virar. Our office is in Bandra West, and our team of about {BUSINESS.teamSize} people
            travels to homes, offices, shops and restaurants every day, usually on the day you call. Pick your area
            below to see local pest problems, services and FAQs, or call {BUSINESS.phoneDisplay} to book a free inspection.
          </p>
        </div>
      </section>

      <section className="py-12 bg-gray-50 dark:bg-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {regionOrder.map((r) => {
            const list = locationsByRegion(r);
            if (list.length === 0) return null;
            return (
              <div key={r} id={r}>
                <h2 className="text-2xl font-bold text-blue-950 dark:text-white mb-2">
                  Pest Control in {regions[r].label}
                </h2>
                <p className="text-gray-600 dark:text-gray-300 mb-4 max-w-4xl">{regions[r].context}</p>
                <ul className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
                  {list.map((l) => (
                    <li key={l.slug}>
                      <Link
                        href={`/locations/${l.slug}`}
                        className="block bg-white dark:bg-slate-700 p-3 rounded-lg text-gray-700 dark:text-gray-200 font-medium hover:bg-blue-600 hover:text-white transition text-sm"
                      >
                        Pest control in {l.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
