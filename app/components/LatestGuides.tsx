import Link from 'next/link';
import { BlogCard } from './BlogList';
import { getAllPosts } from '../lib/blog';

/** The three newest blog posts. */
export default function LatestGuides() {
  const picks = getAllPosts().slice(0, 3);
  if (!picks.length) return null;
  return (
    <section className="py-14 bg-gray-50 dark:bg-slate-950" aria-labelledby="latest-guides-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 id="latest-guides-heading" className="text-2xl sm:text-3xl font-bold text-blue-950 dark:text-white mb-8">
          Latest pest control guides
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
