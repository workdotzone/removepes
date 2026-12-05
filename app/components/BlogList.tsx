import Link from 'next/link';
import Image from 'next/image';
import { BLOG_CATEGORIES, formatDate, type BlogCategory, type Post } from '../lib/blog';

export function BlogCard({ post }: { post: Post }) {
  const href = `/blog/${post.slug}`;
  return (
    <article className="rounded-xl overflow-hidden border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-800/40 flex flex-col">
      <Link href={href} className="block" tabIndex={-1} aria-hidden="true">
        <Image src={post.image} alt="" width={370} height={255} className="w-full h-48 object-cover" />
      </Link>
      <div className="p-6 flex flex-col flex-grow">
        <div className="flex flex-wrap items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
          <Link href={`/blog/category/${post.category}`} className="font-semibold uppercase tracking-wide text-yellow-600 dark:text-yellow-400 hover:underline">
            {BLOG_CATEGORIES[post.category]}
          </Link>
          <span aria-hidden="true">·</span>
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          <span aria-hidden="true">·</span>
          <span>{post.readingMinutes} min read</span>
        </div>
        <h3 className="text-lg font-bold text-blue-950 dark:text-white mt-3 mb-3 leading-snug">
          <Link href={href} className="hover:text-blue-600 dark:hover:text-yellow-400">{post.title}</Link>
        </h3>
        <p className="text-gray-600 dark:text-gray-300 text-sm flex-grow">{post.description}</p>
        <Link href={href} className="mt-4 text-sm font-semibold text-blue-600 dark:text-blue-400 hover:underline" aria-label={`Read: ${post.title}`}>
          Read the guide →
        </Link>
      </div>
    </article>
  );
}

export function CategoryNav({ active }: { active?: BlogCategory }) {
  const base = 'px-4 py-2 rounded-full text-sm font-medium border transition';
  const on = 'bg-yellow-400 text-blue-950 border-yellow-400';
  const off = 'border-gray-300 dark:border-slate-600 text-gray-700 dark:text-gray-300 hover:border-yellow-400';
  return (
    <nav aria-label="Blog categories" className="flex flex-wrap gap-2 mb-10">
      <Link href="/blog" className={`${base} ${active ? off : on}`}>All articles</Link>
      {(Object.keys(BLOG_CATEGORIES) as BlogCategory[]).map((c) => (
        <Link key={c} href={`/blog/category/${c}`} className={`${base} ${active === c ? on : off}`} aria-current={active === c ? 'page' : undefined}>
          {BLOG_CATEGORIES[c]}
        </Link>
      ))}
    </nav>
  );
}

export function Pagination({ page, total }: { page: number; total: number }) {
  if (total <= 1) return null;
  const href = (p: number) => (p === 1 ? '/blog' : `/blog/page/${p}`);
  return (
    <nav aria-label="Blog pages" className="mt-12 flex flex-wrap items-center justify-center gap-2">
      {page > 1 && (
        <Link href={href(page - 1)} rel="prev" className="px-4 py-2 rounded-lg border border-gray-300 dark:border-slate-600 hover:border-yellow-400">← Newer</Link>
      )}
      {Array.from({ length: total }, (_, i) => i + 1).map((p) => (
        <Link
          key={p}
          href={href(p)}
          aria-current={p === page ? 'page' : undefined}
          className={`w-10 h-10 grid place-items-center rounded-lg border ${p === page ? 'bg-yellow-400 text-blue-950 border-yellow-400 font-bold' : 'border-gray-300 dark:border-slate-600 hover:border-yellow-400'}`}
        >
          {p}
        </Link>
      ))}
      {page < total && (
        <Link href={href(page + 1)} rel="next" className="px-4 py-2 rounded-lg border border-gray-300 dark:border-slate-600 hover:border-yellow-400">Older →</Link>
      )}
    </nav>
  );
}

export function BlogGrid({ posts }: { posts: Post[] }) {
  if (!posts.length) return <p className="text-gray-600 dark:text-gray-300">No articles here yet. Check back soon.</p>;
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {posts.map((p) => (
        <BlogCard key={p.slug} post={p} />
      ))}
    </div>
  );
}
