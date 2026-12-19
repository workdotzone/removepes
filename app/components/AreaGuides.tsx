import Link from 'next/link';
import { postsForArea, postsForService, type Post } from '../lib/blog';

/** Up to four guide links for an area page: its own posts first, then the pests common in its region. */
export default function AreaGuides({ areaSlug, serviceSlugs }: { areaSlug: string; serviceSlugs: string[] }) {
  const picks: Post[] = postsForArea(areaSlug, 2);
  for (const slug of serviceSlugs) {
    const post = postsForService(slug).find((p) => !picks.includes(p));
    if (post && picks.length < 4) picks.push(post);
  }
  if (!picks.length) return null;
  return (
    <section className="py-12 bg-gray-50 dark:bg-slate-950" aria-labelledby="area-guides-heading">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 id="area-guides-heading" className="text-2xl font-bold text-blue-950 dark:text-white mb-4">Helpful guides</h2>
        <ul className="space-y-3">
          {picks.map((p) => (
            <li key={p.slug}>
              <Link href={`/blog/${p.slug}`} className="text-blue-600 dark:text-blue-300 font-medium hover:underline">{p.title}</Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
