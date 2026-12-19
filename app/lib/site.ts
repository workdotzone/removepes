/**
 * Single source of truth for business identity (NAP), URLs and shared
 * structured data. Keep this identical to the Google Business Profile so
 * search engines and AI assistants see one consistent entity.
 */
export const SITE_URL = 'https://removepest.in';

export const BUSINESS = {
  name: 'RemovePest',
  legalName: 'Remove Pest Control Mumbai',
  alternateName: ['Remove Pest Control Mumbai', 'Remove Pest', 'RemovePest Mumbai'],
  phone: '+91-94203-00006',
  phoneDisplay: '+91-94203 00006',
  phoneHref: 'tel:+919420300006',
  whatsapp: 'https://wa.me/919420300006',
  email: 'info@removepest.in',
  foundingYear: '2010',
  /** Approximate field and office staff; customers are visited at their own address. */
  teamSize: 30,
  address: {
    streetAddress: 'Flat 09, Sarita CHS, Building 24, Reclamation',
    addressLocality: 'Bandra West',
    addressRegion: 'Maharashtra',
    postalCode: '400050',
    addressCountry: 'IN',
  },
  cityLine: 'Mumbai, Maharashtra 400050',
  geo: { latitude: 19.052761, longitude: 72.832253 },
  // Google Business Profile (from the Maps embed / kgmid used on the site)
  mapsUrl: 'https://www.google.com/maps?cid=5137345068355784089',
  gbpUrl: 'https://www.google.com/search?kgmid=/g/11z92g4fpc',
  // Official profiles (each one links back to removepest.in)
  socialUrls: [
    'https://www.facebook.com/RemovepestMumbai',
    'https://www.instagram.com/removepest/',
    'https://www.youtube.com/@removepest',
  ],
  logo: `${SITE_URL}/images/logo.png`,
  image: `${SITE_URL}/images/hero/banner.png`,
  priceRange: '₹500 - ₹5000',
} as const;

export const BUSINESS_ID = `${SITE_URL}/#business`;
export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export const absoluteUrl = (path = '/') =>
  path === '/' ? SITE_URL : `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;

/** Areas served at entity level (cities / municipal regions). */
export const AREAS_SERVED = [
  'Mumbai',
  'Thane',
  'Navi Mumbai',
  'Mira-Bhayandar',
  'Vasai-Virar',
  'Kalyan-Dombivli',
  'Bhiwandi',
  'Palghar',
  'Raigad',
];

/** The one canonical LocalBusiness entity, emitted site-wide from the root layout. */
export function businessJsonLd(services: { name: string; slug: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': ORG_ID,
        name: BUSINESS.name,
        legalName: BUSINESS.legalName,
        alternateName: BUSINESS.alternateName,
        url: SITE_URL,
        logo: { '@type': 'ImageObject', url: BUSINESS.logo },
        email: BUSINESS.email,
        telephone: BUSINESS.phone,
        foundingDate: BUSINESS.foundingYear,
        numberOfEmployees: { '@type': 'QuantitativeValue', value: BUSINESS.teamSize },
        sameAs: [BUSINESS.mapsUrl, BUSINESS.gbpUrl, ...BUSINESS.socialUrls],
        contactPoint: {
          '@type': 'ContactPoint',
          telephone: BUSINESS.phone,
          contactType: 'customer service',
          areaServed: 'IN',
          hoursAvailable: {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
            opens: '00:00',
            closes: '23:59',
          },
        },
      },
      {
        '@type': 'LocalBusiness',
        '@id': BUSINESS_ID,
        name: BUSINESS.name,
        alternateName: BUSINESS.alternateName,
        description:
          'RemovePest is a licensed pest control company in Mumbai (Bandra West) providing cockroach, termite, bed bug, rodent, mosquito and general pest control for homes, housing societies and businesses across Mumbai, Thane and Navi Mumbai since 2010.',
        url: SITE_URL,
        telephone: BUSINESS.phone,
        email: BUSINESS.email,
        image: BUSINESS.image,
        logo: BUSINESS.logo,
        priceRange: BUSINESS.priceRange,
        currenciesAccepted: 'INR',
        paymentAccepted: 'Cash, UPI, Credit Card, Bank Transfer',
        parentOrganization: { '@id': ORG_ID },
        address: { '@type': 'PostalAddress', ...BUSINESS.address },
        geo: { '@type': 'GeoCoordinates', ...BUSINESS.geo },
        hasMap: BUSINESS.mapsUrl,
        sameAs: [BUSINESS.mapsUrl, BUSINESS.gbpUrl, ...BUSINESS.socialUrls],
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
            opens: '00:00',
            closes: '23:59',
          },
        ],
        areaServed: AREAS_SERVED.map((name) => ({ '@type': 'City', name })),
        knowsAbout: services.map((s) => s.name),
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Pest Control Services',
          itemListElement: services.map((s) => ({
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: s.name,
              url: absoluteUrl(`/services/${s.slug}`),
            },
          })),
        },
      },
      {
        '@type': 'WebSite',
        '@id': WEBSITE_ID,
        url: SITE_URL,
        name: BUSINESS.name,
        publisher: { '@id': ORG_ID },
        inLanguage: 'en-IN',
      },
    ],
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: absoluteUrl(it.path),
    })),
  };
}

export function faqJsonLd(faqs: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}

/** WebPage node with speakable selectors for voice assistants. */
export function webPageJsonLd(opts: { path: string; name: string; description: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${absoluteUrl(opts.path)}#webpage`,
    url: absoluteUrl(opts.path),
    name: opts.name,
    description: opts.description,
    inLanguage: 'en-IN',
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': BUSINESS_ID },
    speakable: { '@type': 'SpeakableSpecification', cssSelector: ['h1', '.speakable-summary'] },
  };
}

/** Keeps meta descriptions within ~160 chars, cutting at a sentence or word boundary. */
export function clampDescription(text: string, max = 160) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  const sentence = cut.lastIndexOf('. ');
  if (sentence > max * 0.6) return cut.slice(0, sentence + 1);
  return cut.slice(0, cut.lastIndexOf(' ', max - 1)).replace(/[,;:–-]$/, '') + '…';
}

/** Builds a consistent per-page Metadata block. */
export function pageMetadata(opts: {
  title: string;
  description: string;
  path: string;
  image?: { url: string; width: number; height: number; alt: string };
  keywords?: string[];
}) {
  const description = clampDescription(opts.description);
  const image = opts.image ?? {
    url: '/images/hero/og.jpg',
    width: 1200,
    height: 630,
    alt: 'RemovePest — professional pest control services in Mumbai',
  };
  return {
    title: { absolute: opts.title },
    description,
    keywords: opts.keywords,
    alternates: { canonical: opts.path },
    openGraph: {
      title: opts.title,
      description,
      url: opts.path,
      siteName: BUSINESS.name,
      type: 'website' as const,
      locale: 'en_IN',
      images: [image],
    },
    twitter: {
      card: 'summary_large_image' as const,
      title: opts.title,
      description,
      images: [image.url],
    },
  };
}

/** Serialises JSON-LD safely for inline <script> tags. */
export const ldJson = (data: unknown) => ({
  __html: JSON.stringify(data).replace(/</g, '\\u003c'),
});
