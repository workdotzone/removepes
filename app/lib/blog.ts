/**
 * Blog engine. Every post is a Markdown file in /content/blog (one file per post).
 * The file name becomes the URL: content/blog/termite-signs.md -> /blog/termite-signs.
 * See content/blog/README.md for how to write and publish a post.
 */
import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { Marked } from 'marked';
import { serviceList } from './services';
import { locationMap } from './locations';

const BLOG_DIR = path.join(process.cwd(), 'content', 'blog');
const DEFAULT_IMAGE = '/images/hero/banner.png';

export const BLOG_CATEGORIES = {
  'pest-guides': 'Pest guides',
  'home-care': 'Home care & prevention',
  'housing-societies': 'Housing societies',
  'business': 'Restaurants & businesses',
  'monsoon': 'Monsoon & seasonal',
  'local-areas': 'Mumbai area guides',
} as const;
export type BlogCategory = keyof typeof BLOG_CATEGORIES;

export type Heading = { id: string; text: string };

export type Post = {
  slug: string;
  title: string;
  /** Optional shorter title for the browser tab / Google (max ~60 characters). */
  seoTitle?: string;
  description: string;
  date: string;
  updated?: string;
  author: string;
  category: BlogCategory;
  tags: string[];
  image: string;
  imageAlt: string;
  /** Slug of the related service, e.g. "termite-control". */
  service?: { slug: string; name: string; path: string };
  /** Slug of a related location page, e.g. "andheri". */
  area?: { slug: string; name: string; path: string };
  sources: { name: string; url: string }[];
  faqs: { q: string; a: string }[];
  html: string;
  headings: Heading[];
  words: number;
  readingMinutes: number;
};

const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/<[^>]+>/g, '')
    .replace(/&[a-z#0-9]+;/g, '')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .slice(0, 80);

function render(markdown: string) {
  const headings: Heading[] = [];
  const used = new Set<string>();
  const md = new Marked({ gfm: true });
  md.use({
    renderer: {
      heading({ tokens, depth }) {
        const text = this.parser.parseInline(tokens);
        let id = slugify(text) || 'section';
        while (used.has(id)) id += '-2';
        used.add(id);
        if (depth === 2) headings.push({ id, text: text.replace(/<[^>]+>/g, '') });
        // Headings inside a post start at H2: the post title is the page's only H1.
        const level = Math.max(2, depth);
        return `<h${level} id="${id}">${text}</h${level}>\n`;
      },
      link({ href, title, tokens }) {
        const text = this.parser.parseInline(tokens);
        const external = /^https?:\/\//.test(href) && !href.startsWith('https://removepest.in');
        const t = title ? ` title="${title}"` : '';
        return external
          ? `<a href="${href}"${t} target="_blank" rel="noopener noreferrer">${text}</a>`
          : `<a href="${href}"${t}>${text}</a>`;
      },
      image({ href, title, text }) {
        const t = title ? ` title="${title}"` : '';
        return `<img src="${href}" alt="${text}"${t} loading="lazy" decoding="async" />`;
      },
    },
  });
  const html = (md.parse(markdown, { async: false }) as string)
    .replace(/<table>/g, '<div class="table-wrap"><table>')
    .replace(/<\/table>/g, '</table></div>');
  return { html, headings };
}

function asList<T>(v: unknown): T[] {
  return Array.isArray(v) ? (v as T[]) : [];
}

function toDate(v: unknown): string | undefined {
  if (!v) return undefined;
  if (v instanceof Date) return v.toISOString().slice(0, 10);
  return String(v).slice(0, 10);
}

function readPost(file: string): Post | null {
  const slug = file.replace(/\.md$/, '');
  const raw = fs.readFileSync(path.join(BLOG_DIR, file), 'utf8');
  const { data, content } = matter(raw);
  if (data.draft === true) return null;

  const missing = ['title', 'description', 'date'].filter((k) => !data[k]);
  if (missing.length) throw new Error(`Blog post "${file}" is missing: ${missing.join(', ')}`);
  if (!/^[a-z0-9-]+$/.test(slug))
    throw new Error(`Blog file name "${file}" must use only lowercase letters, numbers and hyphens.`);

  const category = (data.category in BLOG_CATEGORIES ? data.category : 'pest-guides') as BlogCategory;
  const svc = data.service ? serviceList.find((s) => s.slug === data.service) : undefined;
  const loc = data.area ? locationMap[data.area as string] : undefined;
  const { html, headings } = render(content);
  const words = content.split(/\s+/).filter((w) => /\w/.test(w)).length;

  return {
    slug,
    title: String(data.title),
    seoTitle: data.seoTitle ? String(data.seoTitle) : undefined,
    description: String(data.description),
    date: toDate(data.date)!,
    updated: toDate(data.updated),
    author: data.author ? String(data.author) : 'RemovePest Team',
    category,
    tags: asList<string>(data.tags).map(String),
    image: data.image ? String(data.image) : svc ? (svc.image ?? DEFAULT_IMAGE) : DEFAULT_IMAGE,
    imageAlt: data.imageAlt ? String(data.imageAlt) : String(data.title),
    service: svc ? { slug: svc.slug, name: svc.name, path: `/services/${svc.slug}` } : undefined,
    area: loc ? { slug: loc.slug, name: loc.name, path: `/locations/${loc.slug}` } : undefined,
    sources: asList<{ name: string; url: string }>(data.sources),
    faqs: asList<{ q: string; a: string }>(data.faqs),
    html,
    headings,
    words,
    readingMinutes: Math.max(1, Math.round(words / 200)),
  };
}

let cache: Post[] | null = null;

/** All published posts, newest first. */
export function getAllPosts(): Post[] {
  if (cache) return cache;
  const files = fs.existsSync(BLOG_DIR)
    ? fs.readdirSync(BLOG_DIR).filter((f) => f.endsWith('.md') && !f.startsWith('_') && f !== 'README.md')
    : [];
  cache = files
    .map(readPost)
    .filter((p): p is Post => p !== null)
    .sort((a, b) => (a.date === b.date ? a.title.localeCompare(b.title) : b.date.localeCompare(a.date)));
  return cache;
}

export function getPost(slug: string) {
  return getAllPosts().find((p) => p.slug === slug);
}

export const POSTS_PER_PAGE = 12;

export function pageCount(posts = getAllPosts()) {
  return Math.max(1, Math.ceil(posts.length / POSTS_PER_PAGE));
}

export function postsForPage(page: number, posts = getAllPosts()) {
  return posts.slice((page - 1) * POSTS_PER_PAGE, page * POSTS_PER_PAGE);
}

export function postsInCategory(category: BlogCategory) {
  return getAllPosts().filter((p) => p.category === category);
}

/** Posts that share the service, area or category with this one, best match first. */
export function relatedPosts(post: Post, limit = 4) {
  const score = (p: Post) =>
    (p.service && post.service && p.service.slug === post.service.slug ? 3 : 0) +
    (p.area && post.area && p.area.slug === post.area.slug ? 3 : 0) +
    (p.category === post.category ? 1 : 0) +
    p.tags.filter((t) => post.tags.includes(t)).length;
  return getAllPosts()
    .filter((p) => p.slug !== post.slug)
    .map((p) => [score(p), p] as const)
    .sort((a, b) => b[0] - a[0] || b[1].date.localeCompare(a[1].date))
    .slice(0, limit)
    .map(([, p]) => p);
}

export function postsForService(serviceSlug: string, limit = 6) {
  return getAllPosts().filter((p) => p.service?.slug === serviceSlug).slice(0, limit);
}

export function postsForArea(areaSlug: string, limit = 6) {
  return getAllPosts().filter((p) => p.area?.slug === areaSlug).slice(0, limit);
}

export function formatDate(d: string) {
  return new Date(`${d}T00:00:00+05:30`).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Asia/Kolkata',
  });
}
