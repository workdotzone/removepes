import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import Breadcrumbs from '../../components/Breadcrumbs';
import { renderInline } from '../../components/SeoArticle';
import { blogMap, blogPosts } from '../../content/blog';
import {
  BUSINESS_ID,
  ORG_ID,
  WEBSITE_ID,
  absoluteUrl,
  breadcrumbJsonLd,
  ldJson,
  pageMetadata,
} from '../../lib/site';

export const dynamicParams = false;

export async function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

function titleFor(title: string) {
  const full = `${title} | RemovePest`;
  return full.length <= 65 ? full : title.length <= 65 ? title : `${title.split(':')[0]} | RemovePest`;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = blogMap[slug];
  if (!post) return {};
  const base = pageMetadata({
    title: titleFor(post.title),
    description: post.description,
    path: `/blog/${slug}`,
    image: { url: post.image, width: 370, height: 255, alt: post.imageAlt },
  });
  return {
    ...base,
    openGraph: {
      ...base.openGraph,
      type: 'article',
      publishedTime: post.datePublished,
      modifiedTime: post.dateModified ?? post.datePublished,
      authors: ['RemovePest'],
    },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = blogMap[slug];
  if (!post) notFound();

  const path = `/blog/${slug}`;
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Blog', path: '/blog' },
    { name: post.title, path },
  ];

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${absoluteUrl(path)}#article`,
    headline: post.title,
    description: post.description,
    image: absoluteUrl(post.image),
    datePublished: post.datePublished,
    dateModified: post.dateModified ?? post.datePublished,
    inLanguage: 'en-IN',
    mainEntityOfPage: absoluteUrl(path),
    isPartOf: [{ '@id': WEBSITE_ID }, { '@id': `${absoluteUrl('/blog')}#blog` }],
    author: { '@id': ORG_ID },
    publisher: { '@id': ORG_ID },
    about: { '@type': 'Service', name: post.service.name, url: absoluteUrl(post.service.path), provider: { '@id': BUSINESS_ID } },
    citation: post.sources.map((s) => ({ '@type': 'CreativeWork', name: s.name, url: s.url })),
  };

  const others = blogPosts.filter((p) => p.slug !== slug);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={ldJson(articleSchema)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={ldJson(breadcrumbJsonLd(crumbs))} />
      <Breadcrumbs items={crumbs} />

      <article className="py-12 bg-white dark:bg-slate-900">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-blue-950 dark:text-white mb-4 leading-tight">{post.title}</h1>
          <p className="speakable-summary text-lg text-gray-600 dark:text-gray-300 mb-3">{post.description}</p>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-8">
            By <Link href="/about" className="hover:underline">RemovePest</Link> ·{' '}
            <time dateTime={post.datePublished}>{post.datePublished}</time>
          </p>
          <Image src={post.image} alt={post.imageAlt} width={740} height={510} className="w-full h-auto rounded-xl mb-10" priority />

          <div className="space-y-5 text-gray-700 dark:text-gray-300 leading-relaxed text-lg">
            {post.blocks.map((b, i) => {
              if (b.type === 'h2')
                return <h2 key={i} className="text-2xl font-bold text-blue-950 dark:text-white pt-4">{b.text}</h2>;
              if (b.type === 'p') return <p key={i}>{renderInline(b.text)}</p>;
              return (
                <div key={i} className="overflow-x-auto">
                  <table className="w-full text-base border border-gray-200 dark:border-slate-700">
                    <caption className="text-left font-semibold text-blue-950 dark:text-white mb-2">{b.caption}</caption>
                    <thead className="bg-gray-50 dark:bg-slate-800">
                      <tr>{b.head.map((h) => <th key={h} scope="col" className="p-3 text-left border-b border-gray-200 dark:border-slate-700">{h}</th>)}</tr>
                    </thead>
                    <tbody>
                      {b.rows.map((r) => (
                        <tr key={r[0]} className="border-b border-gray-200 dark:border-slate-700">
                          <th scope="row" className="p-3 text-left font-semibold">{r[0]}</th>
                          {r.slice(1).map((c, j) => <td key={j} className="p-3">{c}</td>)}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              );
            })}
          </div>

          <h2 className="text-2xl font-bold text-blue-950 dark:text-white mt-12 mb-4">Sources</h2>
          <ul className="list-disc pl-6 space-y-1 text-gray-700 dark:text-gray-300">
            {post.sources.map((s) => (
              <li key={s.url}>
                <a href={s.url} target="_blank" rel="noopener noreferrer" className="text-blue-600 dark:text-blue-400 hover:underline">{s.name}</a>
              </li>
            ))}
          </ul>

          <div className="mt-12 p-6 rounded-xl bg-blue-50 dark:bg-slate-800">
            <p className="text-gray-700 dark:text-gray-200">
              Need help? See <Link href={post.service.path} className="text-blue-600 dark:text-blue-400 font-semibold hover:underline">{post.service.name}</Link>
              {' '}or <Link href="/contact" className="text-blue-600 dark:text-blue-400 font-semibold hover:underline">contact RemovePest</Link> for an inspection.
            </p>
          </div>

          <h2 className="text-xl font-bold text-blue-950 dark:text-white mt-12 mb-4">More pest control guides</h2>
          <ul className="space-y-2">
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={`/blog/${o.slug}`} className="text-blue-600 dark:text-blue-400 hover:underline">{o.title}</Link>
              </li>
            ))}
          </ul>
          <p className="mt-6">
            <Link href="/blog" className="font-semibold text-blue-600 dark:text-blue-400 hover:underline">All pest control articles →</Link>
          </p>
        </div>
      </article>
    </>
  );
}
