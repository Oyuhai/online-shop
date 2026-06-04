import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import { ProductCard } from '@/components/ProductCard';

export const revalidate = 60;

export default async function HomePage() {
  const products = await prisma.product.findMany({ where: { featured: true }, take: 12, orderBy: { createdAt: 'desc' } });
  return (
    <div className="space-y-12">
      <section className="overflow-hidden rounded-[2rem] bg-slate-950 px-8 py-16 text-white md:px-14">
        <p className="mb-4 text-sm font-bold uppercase tracking-[0.25em] text-indigo-300">Hosting benchmark storefront</p>
        <h1 className="max-w-3xl text-4xl font-black tracking-tight md:text-6xl">Modern online shop built to test real SSR, database, image, and checkout load.</h1>
        <p className="mt-5 max-w-2xl text-lg text-slate-300">500 seeded products, PostgreSQL persistence, Prisma queries, cached listing pages, cart actions, and order writes.</p>
        <Link href="/products" className="mt-8 inline-flex rounded-2xl bg-white px-6 py-3 font-bold text-slate-950">Browse products</Link>
      </section>
      <section>
        <div className="mb-6 flex items-end justify-between">
          <div>
            <h2 className="text-3xl font-black">Featured products</h2>
            <p className="text-slate-500">SSR-rendered products from PostgreSQL.</p>
          </div>
          <Link href="/products" className="font-bold text-indigo-600">View all</Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      </section>
    </div>
  );
}
