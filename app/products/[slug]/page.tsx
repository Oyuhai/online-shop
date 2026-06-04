import Image from 'next/image';
import { notFound } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import { money } from '@/lib/format';
import { AddToCartButton } from '@/components/AddToCartButton';

export const revalidate = 60;

export default async function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await prisma.product.findUnique({ where: { slug } });
  if (!product) notFound();
  const activePrice = product.discountPrice ?? product.price;

  return (
    <div className="grid gap-10 lg:grid-cols-2">
      <div className="overflow-hidden rounded-[2rem] border bg-white">
        <div className="relative aspect-[4/3]">
          <Image src={product.images[0]} alt={product.name} fill priority sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
        </div>
      </div>
      <section className="rounded-[2rem] border bg-white p-8 shadow-sm">
        <span className="rounded-full bg-indigo-50 px-3 py-1 text-sm font-bold text-indigo-600">{product.category}</span>
        <h1 className="mt-5 text-4xl font-black">{product.name}</h1>
        <p className="mt-4 text-lg leading-8 text-slate-600">{product.description}</p>
        <div className="mt-6 flex items-baseline gap-3">
          <span className="text-4xl font-black">{money(activePrice.toString())}</span>
          {product.discountPrice && <span className="text-lg text-slate-400 line-through">{money(product.price.toString())}</span>}
        </div>
        <p className="mt-3 font-semibold text-slate-500">Stock available: {product.stock}</p>
        <div className="mt-8 max-w-sm">
          <AddToCartButton item={{ id: product.id, name: product.name, slug: product.slug, image: product.images[0], price: Number(activePrice), stock: product.stock }} />
        </div>
      </section>
    </div>
  );
}
