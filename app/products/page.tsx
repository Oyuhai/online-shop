import Link from 'next/link';
import { unstable_cache } from 'next/cache';
import { prisma } from '@/lib/prisma';
import { ProductCard } from '@/components/ProductCard';
import { SearchFilters } from '@/components/SearchFilters';

const PAGE_SIZE = 24;

const getCategories = unstable_cache(async () => {
  const rows = await prisma.product.findMany({ distinct: ['category'], select: { category: true }, orderBy: { category: 'asc' } });
  return rows.map((row) => row.category);
}, ['categories'], { revalidate: 300 });

async function getProducts(page: number, query: string, category: string) {
  const where = {
    AND: [
      query ? { OR: [{ name: { contains: query, mode: 'insensitive' as const } }, { description: { contains: query, mode: 'insensitive' as const } }] } : {},
      category ? { category } : {}
    ]
  };
  const [products, total] = await Promise.all([
    prisma.product.findMany({ where, orderBy: { createdAt: 'desc' }, skip: (page - 1) * PAGE_SIZE, take: PAGE_SIZE }),
    prisma.product.count({ where })
  ]);
  return { products, total, pageCount: Math.max(1, Math.ceil(total / PAGE_SIZE)) };
}

export const revalidate = 60;

export default async function ProductsPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const params = await searchParams;
  const page = Math.max(1, Number(params.page ?? 1));
  const query = String(params.q ?? '');
  const category = String(params.category ?? '');
  const [categories, result] = await Promise.all([getCategories(), getProducts(page, query, category)]);
  const base = new URLSearchParams();
  if (query) base.set('q', query);
  if (category) base.set('category', category);

  return (
    <div>
      <h1 className="mb-2 text-4xl font-black">Product catalog</h1>
      <p className="mb-8 text-slate-500">Searchable, filterable, paginated catalog optimized for SSR performance tests.</p>
      <SearchFilters categories={categories} query={query} category={category} />
      <div className="mb-5 text-sm font-medium text-slate-500">Showing {result.products.length} of {result.total} products</div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {result.products.map((product) => <ProductCard key={product.id} product={product} />)}
      </div>
      <div className="mt-10 flex justify-center gap-3">
        {page > 1 && <Link className="rounded-xl border bg-white px-4 py-2 font-bold" href={`/products?${new URLSearchParams({ ...Object.fromEntries(base), page: String(page - 1) })}`}>Previous</Link>}
        <span className="rounded-xl bg-slate-900 px-4 py-2 font-bold text-white">Page {page} / {result.pageCount}</span>
        {page < result.pageCount && <Link className="rounded-xl border bg-white px-4 py-2 font-bold" href={`/products?${new URLSearchParams({ ...Object.fromEntries(base), page: String(page + 1) })}`}>Next</Link>}
      </div>
    </div>
  );
}
