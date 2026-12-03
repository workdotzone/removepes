import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import Breadcrumbs from '../components/Breadcrumbs';
import { blogPosts } from '../content/blog';
import { ORG_ID, WEBSITE_ID, absoluteUrl, breadcrumbJsonLd, ldJson, pageMetadata } from '../lib/site';

const description =
  'Practical guides to household pests in Mumbai: cockroaches, rats, mice, termites and mosquitoes — what to check, what to avoid and when to get an inspection.';

export const metadata: Metadata = pageMetadata({
  title: 'Pest Control Blog – Household Pest Guides | RemovePest',
  description,
  path: '/blog',
  keywords: ['pest control tips', 'how to get rid of cockroaches', 'termite signs', 'rat vs mouse', 'mosquito prevention'],
});

export default function BlogIndex() {
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Blog', path: '/blog' },
  ];
  const blogSchema = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    '@id': `${absoluteUrl('/blog')}#blog`,
    name: 'RemovePest Pest Control Blog',
    description,
    url: absoluteUrl('/blog'),
    inLanguage: 'en-IN',
    isPartOf: { '@id': WEBSITE_ID },
    publisher: { '@id': ORG_ID },
    blogPost: blogPosts.map((p) => ({
      '@type': 'BlogPosting',
      headline: p.title,
      url: absoluteUrl(`/blog/${p.slug}`),
      datePublished: p.datePublished,
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={ldJson(blogSchema)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={ldJson(breadcrumbJsonLd(crumbs))} />
      <Breadcrumbs items={crumbs} />

      <section className="bg-gradient-to-r from-blue-950 to-blue-900 dark:from-slate-900 dark:to-slate-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">Pest Control Blog</h1>
          <p className="text-xl text-blue-100 max-w-3xl speakable-summary">
            Household pests, prevention and inspection — practical, source-backed guides from the RemovePest team in Mumbai.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-blue-950 dark:text-white mb-8">Latest articles</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((p) => (
              <article key={p.slug} className="rounded-xl overflow-hidden border border-gray-200 dark:border-slate-700 flex flex-col">
                <Link href={`/blog/${p.slug}`} className="block">
                  <Image src={p.image} alt={p.imageAlt} width={370} height={255} className="w-full h-48 object-cover" />
                </Link>
                <div className="p-6 flex flex-col flex-grow">
                  <time dateTime={p.datePublished} className="text-sm text-gray-500 dark:text-gray-400">{p.datePublished}</time>
                  <h3 className="text-lg font-bold text-blue-950 dark:text-white mt-2 mb-3">
                    <Link href={`/blog/${p.slug}`} className="hover:text-blue-600">{p.title}</Link>
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 text-sm flex-grow">{p.description}</p>
                  <Link href={`/blog/${p.slug}`} className="mt-4 text-sm font-semibold text-blue-600 dark:text-blue-400 hover:underline">
                    Read the guide →
                  </Link>
                </div>
              </article>
            ))}
          </div>
          <p className="mt-12 text-gray-600 dark:text-gray-300">
            <Link href="/services" className="text-blue-600 dark:text-blue-400 font-medium hover:underline">All pest control services in Mumbai</Link>
            {' · '}
            <Link href="/contact" className="text-blue-600 dark:text-blue-400 font-medium hover:underline">Contact RemovePest</Link>
          </p>
        </div>
      </section>
    </>
  );
}
