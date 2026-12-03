import type { MetadataRoute } from 'next';
import { SITE_URL } from './lib/site';
import { serviceList } from './lib/services';
import { locations } from './lib/locations';
import { blogPosts } from './content/blog';

// Bump when page content meaningfully changes — search engines use this as a recrawl hint.
const LAST_MODIFIED = new Date('2026-12-03');

export default function sitemap(): MetadataRoute.Sitemap {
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
    entry('/blog', 0.7, 'weekly'),
    ...blogPosts.map((p) => ({ ...entry(`/blog/${p.slug}`, 0.7), lastModified: new Date(p.dateModified ?? p.datePublished) })),
    ...serviceList.map((s) => entry(`/services/${s.slug}`, 0.9)),
    ...locations.map((l) => entry(`/locations/${l.slug}`, 0.8)),
  ];
}
