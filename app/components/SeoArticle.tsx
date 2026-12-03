import Link from 'next/link';
import type { Article } from '../content/types';

/**
 * Long-form, page-specific content block rendered above the FAQ section.
 * Supports inline links written as [text](/path) inside paragraphs.
 */
export function renderInline(text: string) {
  const parts: React.ReactNode[] = [];
  const re = /\[([^\]]+)\]\((\/[^)]*)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    parts.push(
      <Link key={m.index} href={m[2]} className="text-blue-600 dark:text-blue-400 font-medium hover:underline">
        {m[1]}
      </Link>,
    );
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

export default function SeoArticle({ article }: { article: Article }) {
  return (
    <section className="py-16 bg-white dark:bg-slate-900" aria-labelledby="seo-article-heading">
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 id="seo-article-heading" className="text-3xl sm:text-4xl font-bold text-blue-950 dark:text-white mb-6">
          {article.heading}
        </h2>
        {article.intro && (
          <p className="text-lg text-gray-700 dark:text-gray-200 leading-relaxed mb-8">{renderInline(article.intro)}</p>
        )}
        <div className="space-y-8">
          {article.sections.map((s) => (
            <div key={s.h}>
              <h3 className="text-xl sm:text-2xl font-bold text-blue-950 dark:text-white mb-3">{s.h}</h3>
              {s.p.map((para, i) => (
                <p key={i} className="text-gray-700 dark:text-gray-300 leading-relaxed mb-3">
                  {renderInline(para)}
                </p>
              ))}
              {s.list && (
                <ul className="list-disc pl-6 space-y-1.5 text-gray-700 dark:text-gray-300">
                  {s.list.map((li, i) => (
                    <li key={i}>{renderInline(li)}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </article>
    </section>
  );
}
