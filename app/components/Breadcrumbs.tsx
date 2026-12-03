import Link from 'next/link';

export default function Breadcrumbs({ items }: { items: { name: string; path: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="bg-slate-950 border-b border-slate-800">
      <ol className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center gap-1 text-sm text-slate-400">
        {items.map((item, i) => {
          const last = i === items.length - 1;
          return (
            <li key={item.path} className="flex items-center gap-1">
              {last ? (
                <span aria-current="page" className="text-slate-200">{item.name}</span>
              ) : (
                <>
                  <Link href={item.path} className="hover:text-yellow-400 transition">{item.name}</Link>
                  <span aria-hidden="true" className="text-slate-600">/</span>
                </>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
