import Breadcrumbs from '../components/Breadcrumbs';
import { BlogGrid, CategoryNav, Pagination } from '../components/BlogList';
import { getAllPosts, pageCount, postsForPage } from '../lib/blog';
import { ORG_ID, WEBSITE_ID, absoluteUrl, breadcrumbJsonLd, ldJson } from '../lib/site';

export const BLOG_DESCRIPTION =
  'Practical pest control guides for Mumbai, Thane and Navi Mumbai homes, housing societies and businesses: cockroaches, termites, rats, bed bugs, mosquitoes and more.';

/** Shared listing used by /blog and /blog/page/[page]. */
export default function BlogIndex({ page }: { page: number }) {
  const all = getAllPosts();
  const total = pageCount(all);
  const posts = postsForPage(page, all);
  const path = page === 1 ? '/blog' : `/blog/page/${page}`;
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Blog', path: '/blog' },
    ...(page > 1 ? [{ name: `Page ${page}`, path }] : []),
  ];

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    '@id': `${absoluteUrl('/blog')}#blog`,
    name: 'RemovePest Pest Control Blog',
    description: BLOG_DESCRIPTION,
    url: absoluteUrl('/blog'),
    inLanguage: 'en-IN',
    isPartOf: { '@id': WEBSITE_ID },
    publisher: { '@id': ORG_ID },
    blogPost: posts.map((p) => ({
      '@type': 'BlogPosting',
      headline: p.title,
      url: absoluteUrl(`/blog/${p.slug}`),
      datePublished: p.date,
      dateModified: p.updated ?? p.date,
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={ldJson(schema)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={ldJson(breadcrumbJsonLd(crumbs))} />
      <Breadcrumbs items={crumbs} />

      <section className="bg-gradient-to-r from-blue-950 to-blue-900 dark:from-slate-900 dark:to-slate-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">
            Pest Control Blog{page > 1 ? ` – Page ${page}` : ''}
          </h1>
          <p className="text-xl text-blue-100 max-w-3xl speakable-summary">
            Straight answers from the RemovePest team in Bandra West: how pests get into Mumbai homes, what you can do yourself,
            and when it is worth calling a professional.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <CategoryNav />
          <h2 className="text-2xl font-bold text-blue-950 dark:text-white mb-8">{page === 1 ? 'Latest articles' : `Articles – page ${page}`}</h2>
          <BlogGrid posts={posts} />
          <Pagination page={page} total={total} />
        </div>
      </section>
    </>
  );
}
