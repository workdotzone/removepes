import type { MetadataRoute } from 'next';
import { SITE_URL } from './lib/site';
import { serviceList } from './lib/services';
import { locations } from './lib/locations';
import { BLOG_CATEGORIES, getAllPosts, pageCount, postsInCategory, type BlogCategory } from './lib/blog';

// Bump when page content meaningfully changes — search engines use this as a recrawl hint.
const LAST_MODIFIED = new Date('2026-12-03');

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts();
  const entry = (path: string, priority: number, changeFrequency: 'weekly' | 'monthly' = 'monthly') => ({
    url: `${SITE_URL}${path}`,
    lastModified: LAST_MODIFIED,
    changeFrequency,
    priority,
  });

  return [
    entry('', 1.0, 'weekly'),
    entry('/services', 0.9),
    entry('/locations', 0.9),
    entry('/contact', 0.8),
    entry('/about', 0.7),
    entry('/gallery', 0.6),
    { ...entry('/blog', 0.8, 'weekly'), lastModified: new Date(posts[0]?.updated ?? posts[0]?.date ?? LAST_MODIFIED) },
    ...Array.from({ length: pageCount(posts) - 1 }, (_, i) => entry(`/blog/page/${i + 2}`, 0.4, 'weekly')),
    ...(Object.keys(BLOG_CATEGORIES) as BlogCategory[])
      .filter((c) => postsInCategory(c).length > 0)
      .map((c) => entry(`/blog/category/${c}`, 0.5, 'weekly')),
    ...posts.map((p) => ({ ...entry(`/blog/${p.slug}`, 0.7), lastModified: new Date(p.updated ?? p.date) })),
    ...serviceList.map((s) => entry(`/services/${s.slug}`, 0.9)),
    ...locations.map((l) => entry(`/locations/${l.slug}`, 0.8)),
  ];
}
