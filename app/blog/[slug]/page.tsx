import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import Breadcrumbs from '../../components/Breadcrumbs';
import { BlogCard } from '../../components/BlogList';
import { BLOG_CATEGORIES, formatDate, getAllPosts, getPost, relatedPosts } from '../../lib/blog';
import {
  BUSINESS,
  BUSINESS_ID,
  ORG_ID,
  WEBSITE_ID,
  absoluteUrl,
  breadcrumbJsonLd,
  faqJsonLd,
  ldJson,
  pageMetadata,
} from '../../lib/site';

export const dynamicParams = false;

export async function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

function titleFor(title: string, seoTitle?: string) {
  if (seoTitle) return seoTitle;
  const full = `${title} | RemovePest`;
  if (full.length <= 65) return full;
  if (title.length <= 65) return title;
  const short = title.split(/[:–—]/)[0].trim();
  return short.length <= 52 ? `${short} | RemovePest` : short.slice(0, 62).replace(/\s+\S*$/, '') + '…';
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  const base = pageMetadata({
    title: titleFor(post.title, post.seoTitle),
    description: post.description,
    path: `/blog/${slug}`,
    image: { url: post.image, width: 1200, height: 630, alt: post.imageAlt },
    keywords: post.tags,
  });
  return {
    ...base,
    authors: [{ name: post.author }],
    openGraph: {
      ...base.openGraph,
      type: 'article',
      publishedTime: post.date,
      modifiedTime: post.updated ?? post.date,
      authors: [post.author],
      section: BLOG_CATEGORIES[post.category],
      tags: post.tags,
    },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const path = `/blog/${slug}`;
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Blog', path: '/blog' },
    { name: BLOG_CATEGORIES[post.category], path: `/blog/category/${post.category}` },
    { name: post.title, path },
  ];

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${absoluteUrl(path)}#article`,
    headline: post.title,
    description: post.description,
    image: absoluteUrl(post.image),
    datePublished: post.date,
    dateModified: post.updated ?? post.date,
    wordCount: post.words,
    inLanguage: 'en-IN',
    articleSection: BLOG_CATEGORIES[post.category],
    keywords: post.tags.join(', '),
    mainEntityOfPage: { '@type': 'WebPage', '@id': absoluteUrl(path) },
    isPartOf: [{ '@id': WEBSITE_ID }, { '@id': `${absoluteUrl('/blog')}#blog` }],
    author:
      post.author === 'RemovePest Team'
        ? { '@id': ORG_ID }
        : { '@type': 'Person', name: post.author, worksFor: { '@id': ORG_ID } },
    publisher: { '@id': ORG_ID },
    speakable: { '@type': 'SpeakableSpecification', cssSelector: ['h1', '.speakable-summary'] },
    ...(post.service && {
      about: { '@type': 'Service', name: post.service.name, url: absoluteUrl(post.service.path), provider: { '@id': BUSINESS_ID } },
    }),
    ...(post.area && { spatialCoverage: { '@type': 'Place', name: `${post.area.name}, Mumbai`, url: absoluteUrl(post.area.path) } }),
    ...(post.sources.length && { citation: post.sources.map((s) => ({ '@type': 'CreativeWork', name: s.name, url: s.url })) }),
  };

  const related = relatedPosts(post, 3);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={ldJson(articleSchema)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={ldJson(breadcrumbJsonLd(crumbs))} />
      {post.faqs.length > 0 && <script type="application/ld+json" dangerouslySetInnerHTML={ldJson(faqJsonLd(post.faqs))} />}
      <Breadcrumbs items={crumbs} />

      <article className="py-12 bg-white dark:bg-slate-900">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href={`/blog/category/${post.category}`} className="text-sm font-semibold uppercase tracking-wide text-yellow-600 dark:text-yellow-400 hover:underline">
            {BLOG_CATEGORIES[post.category]}
          </Link>
          <h1 className="text-3xl sm:text-4xl font-bold text-blue-950 dark:text-white mt-3 mb-4 leading-tight">{post.title}</h1>
          <p className="speakable-summary text-lg text-gray-600 dark:text-gray-300 mb-4">{post.description}</p>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-8">
            By <Link href="/about" className="hover:underline">{post.author}</Link> · Published{' '}
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            {post.updated && post.updated !== post.date && (
              <>
                {' '}· Updated <time dateTime={post.updated}>{formatDate(post.updated)}</time>
              </>
            )}{' '}
            · {post.readingMinutes} min read
          </p>
          <Image src={post.image} alt={post.imageAlt} width={740} height={510} className="w-full h-auto rounded-xl mb-10" priority />

          {post.headings.length >= 3 && (
            <nav aria-label="In this article" className="mb-10 p-5 rounded-xl border border-gray-200 dark:border-slate-700">
              <p className="font-semibold text-blue-950 dark:text-white mb-2">In this article</p>
              <ol className="list-decimal pl-5 space-y-1 text-blue-600 dark:text-blue-400">
                {post.headings.map((h) => (
                  <li key={h.id}>
                    <a href={`#${h.id}`} className="hover:underline">{h.text}</a>
                  </li>
                ))}
              </ol>
            </nav>
          )}

          <div className="blog-prose" dangerouslySetInnerHTML={{ __html: post.html }} />

          {post.faqs.length > 0 && (
            <section className="mt-12">
              <h2 className="text-2xl font-bold text-blue-950 dark:text-white mb-4">Frequently asked questions</h2>
              <div className="space-y-4">
                {post.faqs.map((f) => (
                  <details key={f.q} className="rounded-lg border border-gray-200 dark:border-slate-700 p-4">
                    <summary className="font-semibold cursor-pointer text-blue-950 dark:text-white">{f.q}</summary>
                    <p className="mt-2 text-gray-700 dark:text-gray-300">{f.a}</p>
                  </details>
                ))}
              </div>
            </section>
          )}

          {post.sources.length > 0 && (
            <section className="mt-12">
              <h2 className="text-xl font-bold text-blue-950 dark:text-white mb-3">Sources</h2>
              <ul className="list-disc pl-6 space-y-1 text-gray-700 dark:text-gray-300">
                {post.sources.map((s) => (
                  <li key={s.url}>
                    <a href={s.url} target="_blank" rel="noopener noreferrer" className="text-blue-600 dark:text-blue-400 hover:underline">{s.name}</a>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <aside className="mt-12 p-6 rounded-xl bg-blue-50 dark:bg-slate-800">
            <p className="font-semibold text-blue-950 dark:text-white mb-2">Need a professional to take a look?</p>
            <p className="text-gray-700 dark:text-gray-200">
              {post.service && (
                <>
                  See our <Link href={post.service.path} className="text-blue-600 dark:text-blue-400 font-semibold hover:underline">{post.service.name.toLowerCase()} service</Link>
                  {post.area ? ' or ' : ', '}
                </>
              )}
              {post.area && (
                <>
                  read about <Link href={post.area.path} className="text-blue-600 dark:text-blue-400 font-semibold hover:underline">pest control in {post.area.name}</Link>,{' '}
                </>
              )}
              call <a href={BUSINESS.phoneHref} className="text-blue-600 dark:text-blue-400 font-semibold hover:underline">{BUSINESS.phoneDisplay}</a> or{' '}
              <Link href="/contact" className="text-blue-600 dark:text-blue-400 font-semibold hover:underline">book a free inspection</Link>.
            </p>
          </aside>
        </div>
      </article>

      {related.length > 0 && (
        <section className="py-14 bg-gray-50 dark:bg-slate-950">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-blue-950 dark:text-white mb-8">Related guides</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {related.map((p) => (
                <BlogCard key={p.slug} post={p} />
              ))}
            </div>
            <p className="mt-10">
              <Link href="/blog" className="font-semibold text-blue-600 dark:text-blue-400 hover:underline">All pest control articles →</Link>
            </p>
          </div>
        </section>
      )}
    </>
  );
}
