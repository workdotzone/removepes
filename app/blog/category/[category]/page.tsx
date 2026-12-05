import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Breadcrumbs from '../../../components/Breadcrumbs';
import { BlogGrid, CategoryNav } from '../../../components/BlogList';
import { BLOG_CATEGORIES, postsInCategory, type BlogCategory } from '../../../lib/blog';
import { absoluteUrl, breadcrumbJsonLd, ldJson, pageMetadata } from '../../../lib/site';

export const dynamicParams = false;

const INTRO: Record<BlogCategory, string> = {
  'pest-guides': 'How to recognise common Mumbai pests, what their signs mean and which treatment actually works.',
  'home-care': 'Simple, safe habits for flats and bungalows that keep pests out between professional treatments.',
  'housing-societies': 'Planning pest control for whole buildings: common areas, chutes, AMCs and getting every flat on board.',
  business: 'Pest control for restaurants, offices, warehouses and factories, including audit and food-safety records.',
  monsoon: 'What changes when the rains arrive, and how to prepare your home or building before June.',
  'local-areas': 'Area-by-area advice for Mumbai, Thane and Navi Mumbai, based on the buildings and surroundings of each neighbourhood.',
};

export async function generateStaticParams() {
  return Object.keys(BLOG_CATEGORIES).map((category) => ({ category }));
}

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }): Promise<Metadata> {
  const { category } = await params;
  const label = BLOG_CATEGORIES[category as BlogCategory];
  if (!label) return {};
  const posts = postsInCategory(category as BlogCategory);
  return {
    ...pageMetadata({
      title: `${label} – Pest Control Blog | RemovePest`,
      description: `${INTRO[category as BlogCategory]} Articles from the RemovePest team in Mumbai.`,
      path: `/blog/category/${category}`,
    }),
    // Keep empty categories out of the index until they have articles.
    robots: posts.length ? undefined : { index: false, follow: true },
  };
}

export default async function CategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params;
  const label = BLOG_CATEGORIES[category as BlogCategory];
  if (!label) notFound();
  const posts = postsInCategory(category as BlogCategory);
  const path = `/blog/category/${category}`;
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Blog', path: '/blog' },
    { name: label, path },
  ];
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: `${label} – RemovePest blog`,
    url: absoluteUrl(path),
    inLanguage: 'en-IN',
    isPartOf: { '@id': `${absoluteUrl('/blog')}#blog` },
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: posts.map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: absoluteUrl(`/blog/${p.slug}`), name: p.title })),
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={ldJson(schema)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={ldJson(breadcrumbJsonLd(crumbs))} />
      <Breadcrumbs items={crumbs} />
      <section className="bg-gradient-to-r from-blue-950 to-blue-900 dark:from-slate-900 dark:to-slate-800 text-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold mb-3">{label}</h1>
          <p className="text-lg text-blue-100 max-w-3xl speakable-summary">{INTRO[category as BlogCategory]}</p>
        </div>
      </section>
      <section className="py-16 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <CategoryNav active={category as BlogCategory} />
          <BlogGrid posts={posts} />
        </div>
      </section>
    </>
  );
}
