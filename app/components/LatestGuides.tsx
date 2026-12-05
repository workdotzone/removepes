import Link from 'next/link';
import { BlogCard } from './BlogList';
import { getAllPosts, postsForArea, type Post } from '../lib/blog';

/** Three blog posts: area-specific ones first (if any), then the newest. */
export default function LatestGuides({ areaSlug, areaName }: { areaSlug?: string; areaName?: string }) {
  const local = areaSlug ? postsForArea(areaSlug, 3) : [];
  const picks: Post[] = [...local];
  for (const p of getAllPosts()) {
    if (picks.length >= 3) break;
    if (!picks.includes(p)) picks.push(p);
  }
  if (!picks.length) return null;
  return (
    <section className="py-14 bg-gray-50 dark:bg-slate-950" aria-labelledby="latest-guides-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 id="latest-guides-heading" className="text-2xl sm:text-3xl font-bold text-blue-950 dark:text-white mb-8">
          {local.length && areaName ? `Pest control guides for ${areaName}` : 'Latest pest control guides'}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {picks.map((p) => (
            <BlogCard key={p.slug} post={p} />
          ))}
        </div>
        <p className="mt-8">
          <Link href="/blog" className="font-semibold text-blue-600 dark:text-blue-400 hover:underline">Read all articles on the blog →</Link>
        </p>
      </div>
    </section>
  );
}
