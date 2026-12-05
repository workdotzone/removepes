import type { Metadata } from 'next';
import BlogIndex, { BLOG_DESCRIPTION } from './BlogIndex';
import { pageMetadata } from '../lib/site';

export const metadata: Metadata = {
  ...pageMetadata({
    title: 'Pest Control Blog: Guides for Mumbai Homes | RemovePest',
    description: BLOG_DESCRIPTION,
    path: '/blog',
    keywords: ['pest control tips Mumbai', 'how to get rid of cockroaches', 'termite signs', 'bed bugs Mumbai', 'monsoon pest control'],
  }),
  alternates: { canonical: '/blog', types: { 'application/rss+xml': '/blog/rss.xml' } },
};

export default function BlogPage() {
  return <BlogIndex page={1} />;
}
