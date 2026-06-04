import Link from 'next/link';

export function SearchFilters({ categories, query, category }: { categories: string[]; query: string; category: string }) {
  return (
    <form action="/products" className="mb-8 grid gap-3 rounded-3xl border bg-white p-4 md:grid-cols-[1fr_220px_auto]">
      <input name="q" defaultValue={query} placeholder="Search products..." className="rounded-2xl border px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500" />
      <select name="category" defaultValue={category} className="rounded-2xl border px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500">
        <option value="">All categories</option>
        {categories.map((cat) => <option key={cat} value={cat}>{cat}</option>)}
      </select>
      <div className="flex gap-2">
        <button className="rounded-2xl bg-slate-900 px-5 py-3 font-bold text-white">Filter</button>
        <Link href="/products" className="rounded-2xl border px-5 py-3 font-bold">Reset</Link>
      </div>
    </form>
  );
}
