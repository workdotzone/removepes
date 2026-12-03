import HeroSection from '../../components/HeroSection';
import Breadcrumbs from '../../components/Breadcrumbs';
import SeoArticle from '../../components/SeoArticle';
import { serviceArticles } from '../../content/services';
import { blogPosts } from '../../content/blog';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { serviceData, serviceList } from '../../lib/services';
import { locationsByRegion, regionOrder, regions } from '../../lib/locations';
import {
  AREAS_SERVED,
  BUSINESS,
  BUSINESS_ID,
  absoluteUrl,
  breadcrumbJsonLd,
  faqJsonLd,
  ldJson,
  pageMetadata,
  webPageJsonLd,
} from '../../lib/site';

// Unknown slugs return a real 404 instead of a 200 "not found" page.
export const dynamicParams = false;

export async function generateStaticParams() {
  return Object.keys(serviceData).map((slug) => ({ slug }));
}

function metaDescription(description: string) {
  const suffix = ` Free inspection. Call ${BUSINESS.phoneDisplay}.`;
  return description.length + suffix.length <= 160 ? description + suffix : description;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = serviceData[slug];
  if (!service) return {};
  const lower = service.name.toLowerCase();
  const long = `${service.name} in Mumbai – Same-Day Service | RemovePest`;
  return pageMetadata({
    title: long.length <= 62 ? long : `${service.name} in Mumbai | RemovePest`,
    description: metaDescription(service.description),
    path: `/services/${slug}`,
    keywords: [
      `${lower} Mumbai`,
      `${lower} services in Mumbai`,
      `${lower} near me`,
      `${lower} cost Mumbai`,
      `best ${lower} company Mumbai`,
      `${lower} Thane`,
      `${lower} Navi Mumbai`,
    ],
    image: {
      url: service.image,
      width: 370,
      height: 255,
      alt: `${service.name} treatment in Mumbai by RemovePest`,
    },
  });
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = serviceData[slug];
  if (!service) notFound();

  const path = `/services/${slug}`;
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: service.name, path },
  ];

  const sentences = service.longDescription.match(/[^.]+\./g) ?? [service.longDescription];
  const method = (sentences.find((x) => /^\s*Our\b/.test(x)) ?? sentences[sentences.length - 1]).trim();
  const summary = `RemovePest provides professional ${service.name.toLowerCase()} in Mumbai. ${method} We serve Mumbai, Thane and Navi Mumbai with same-day visits, a free inspection and a written service warranty. Call ${BUSINESS.phoneDisplay} (24/7).`;

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${absoluteUrl(path)}#service`,
    name: `${service.name} in Mumbai`,
    serviceType: service.name,
    category: 'Pest control',
    description: service.longDescription,
    url: absoluteUrl(path),
    image: absoluteUrl(service.image),
    provider: { '@id': BUSINESS_ID },
    areaServed: AREAS_SERVED.map((name) => ({ '@type': 'City', name })),
    availableChannel: {
      '@type': 'ServiceChannel',
      servicePhone: { '@type': 'ContactPoint', telephone: BUSINESS.phone, contactType: 'booking' },
      serviceUrl: absoluteUrl('/contact'),
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: `${service.name} features`,
      itemListElement: service.features.map((f) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: f },
      })),
    },
  };

  const howToSchema = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: `How our ${service.name.toLowerCase()} treatment works`,
    step: service.process.map((p, i) => ({
      '@type': 'HowToStep',
      position: i + 1,
      name: p.title,
      text: p.desc,
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={ldJson(webPageJsonLd({ path, name: `${service.name} in Mumbai`, description: summary }))} />
      <script type="application/ld+json" dangerouslySetInnerHTML={ldJson(serviceSchema)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={ldJson(howToSchema)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={ldJson(faqJsonLd(service.faq))} />
      <script type="application/ld+json" dangerouslySetInnerHTML={ldJson(breadcrumbJsonLd(crumbs))} />

      <Breadcrumbs items={crumbs} />

      <HeroSection
        title={`${service.name} in Mumbai`}
        subtitle={`${service.tagline} — ${service.description}`}
        showContactForm={true}
        heroImage="/images/hero/banner.png"
        heroImageAlt={`RemovePest technician performing ${service.name.toLowerCase()} in a Mumbai home`}
      />

      {/* Quick answer — for featured snippets, voice assistants and AI answers */}
      <section className="py-10 bg-white dark:bg-slate-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="speakable-summary text-lg text-gray-700 dark:text-gray-200 leading-relaxed">{summary}</p>
        </div>
      </section>


      {/* Service Overview */}
      <section className="py-16 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-blue-950 dark:text-white mb-4">
                Professional {service.name} in Mumbai
              </h2>
              <p className="text-gray-600 dark:text-gray-300 text-lg mb-6 leading-relaxed">
                {service.longDescription}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {service.features.map((f, i) => (
                  <div key={i} className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
                    <span className="text-blue-600 font-bold text-lg">✓</span>
                    <span className="text-sm">{f}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-xl overflow-hidden shadow-2xl">
              <Image
                src={service.image}
                alt={`${service.name} treatment by RemovePest in Mumbai`}
                width={600}
                height={400}
                className="w-full h-auto object-cover"
                unoptimized
              />
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 bg-gray-50 dark:bg-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-blue-950 dark:text-white mb-3">
              Why Choose RemovePest for {service.name}?
            </h2>
            <p className="text-gray-600 dark:text-gray-300">Certified experts, proven methods, guaranteed results.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {service.benefits.map((b, i) => (
              <div key={i} className="bg-white dark:bg-slate-700 p-6 rounded-xl shadow-sm border-t-4 border-blue-600">
                <h3 className="text-lg font-bold text-blue-950 dark:text-white mb-2">{b.title}</h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-16 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-blue-950 dark:text-white mb-3">Our {service.name} Process</h2>
            <p className="text-gray-600 dark:text-gray-300">Systematic, proven, guaranteed results.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {service.process.map((p, i) => (
              <div key={i} className="text-center p-6">
                <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                  {p.step}
                </div>
                <h3 className="text-lg font-bold text-blue-950 dark:text-white mb-2">{p.title}</h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {serviceArticles[slug] && <SeoArticle article={serviceArticles[slug]} />}

      {blogPosts.some((p) => p.service.path === path) && (
        <section className="pb-12 bg-white dark:bg-slate-900">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-xl font-bold text-blue-950 dark:text-white mb-3">Related guides</h2>
            <ul className="list-disc pl-6 space-y-1">
              {blogPosts.filter((p) => p.service.path === path).map((p) => (
                <li key={p.slug}>
                  <Link href={`/blog/${p.slug}`} className="text-blue-600 dark:text-blue-400 hover:underline">{p.title}</Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* FAQ */}
      <section className="py-16 bg-gray-50 dark:bg-slate-800">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-blue-950 dark:text-white mb-3">
              Frequently Asked Questions — {service.name}
            </h2>
          </div>
          <div className="space-y-4">
            {service.faq.map((item, i) => (
              <div key={i} className="bg-white dark:bg-slate-700 p-6 rounded-xl shadow-sm">
                <h3 className="text-lg font-bold text-blue-950 dark:text-white mb-2">{item.q}</h3>
                <p className="text-gray-600 dark:text-gray-300">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service areas — internal links to location pages */}
      <section className="py-12 bg-gray-50 dark:bg-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-blue-950 dark:text-white mb-2 text-center">
            {service.name} Service Areas
          </h2>
          <p className="text-center text-gray-600 dark:text-gray-300 mb-8">
            We provide {service.name.toLowerCase()} across Mumbai, Thane, Navi Mumbai, Mira-Bhayandar and Vasai-Virar.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {regionOrder.filter((r) => r !== 'outstation').map((r) => (
              <div key={r}>
                <h3 className="font-bold text-blue-950 dark:text-white mb-2">{regions[r].label}</h3>
                <ul className="space-y-1">
                  {locationsByRegion(r).slice(0, 8).map((l) => (
                    <li key={l.slug}>
                      <Link href={`/locations/${l.slug}`} className="text-sm text-gray-600 dark:text-gray-300 hover:text-blue-600">
                        Pest control in {l.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="text-center mt-8">
            <Link href="/locations" className="font-semibold text-blue-600 dark:text-blue-400 hover:underline">View all service areas →</Link>
          </p>
        </div>
      </section>

      {/* Other Services */}
      <section className="py-12 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-blue-950 dark:text-white mb-6 text-center">Other Pest Control Services</h2>
          <div className="flex flex-wrap justify-center gap-3">
            {serviceList.filter(s => s.slug !== slug).map((s) => (
              <Link key={s.slug} href={`/services/${s.slug}`} className="bg-gray-100 dark:bg-slate-700 hover:bg-blue-600 hover:text-white text-gray-700 dark:text-gray-300 px-4 py-2 rounded-full text-sm font-medium transition">
                {s.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-blue-950 to-blue-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Book {service.name} in Mumbai Today</h2>
          <p className="text-blue-100 text-lg mb-8">Free inspection · Same-day service · Guaranteed results</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a href={BUSINESS.phoneHref} className="bg-yellow-400 hover:bg-yellow-500 text-blue-950 font-bold py-3 px-8 rounded-lg transition">
              Call: {BUSINESS.phoneDisplay}
            </a>
            <Link href="/contact" className="border-2 border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-blue-950 font-bold py-3 px-8 rounded-lg transition">
              Book Free Inspection
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
