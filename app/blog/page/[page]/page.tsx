import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import BlogIndex from '../../BlogIndex';
import { pageCount } from '../../../lib/blog';
import { pageMetadata } from '../../../lib/site';

export const dynamicParams = false;

export async function generateStaticParams() {
  // Page 1 lives at /blog; this route serves pages 2, 3, ...
  return Array.from({ length: pageCount() - 1 }, (_, i) => ({ page: String(i + 2) }));
}

export async function generateMetadata({ params }: { params: Promise<{ page: string }> }): Promise<Metadata> {
  const { page } = await params;
  return pageMetadata({
    title: `Pest Control Blog – Page ${page} | RemovePest`,
    description: `Page ${page} of the RemovePest blog: more pest control guides for homes, societies and businesses in Mumbai, Thane and Navi Mumbai.`,
    path: `/blog/page/${page}`,
  });
}

export default async function BlogPaged({ params }: { params: Promise<{ page: string }> }) {
  const n = Number((await params).page);
  if (!Number.isInteger(n) || n < 2 || n > pageCount()) notFound();
  return <BlogIndex page={n} />;
}
