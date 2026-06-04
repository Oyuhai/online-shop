import Image from "next/image";
import Link from "next/link";
import { money } from "@/lib/format";

type ProductCardProps = {
  product: {
    name: string;
    id: string;
    slug: string;
    description: string;
    price: any;
    discountPrice: any | null;
    stock: number;
    category: string;
    images: string[];
    featured: boolean;
    createdAt: Date;
    updatedAt: Date;
  };
};

export function ProductCard({ product }: ProductCardProps) {
  const activePrice = product.discountPrice ?? product.price;
  return (
    <article className="group overflow-hidden rounded-3xl border bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
      <Link href={`/products/${product.slug}`} className="block">
        <div className="relative aspect-[4/3] bg-slate-100">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 100vw, 25vw"
            className="object-cover"
          />
        </div>
        <div className="space-y-3 p-5">
          <div className="flex items-center justify-between gap-3">
            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
              {product.category}
            </span>
            <span
              className={
                product.stock > 0
                  ? "text-xs text-emerald-600"
                  : "text-xs text-red-600"
              }
            >
              {product.stock > 0 ? `${product.stock} in stock` : "Sold out"}
            </span>
          </div>
          <h3 className="text-lg font-bold group-hover:text-indigo-600">
            {product.name}
          </h3>
          <p className="line-clamp-2 text-sm text-slate-500">
            {product.description}
          </p>
          <div className="flex items-baseline gap-2">
            <span className="text-xl font-black">{money(activePrice)}</span>
            {product.discountPrice && (
              <span className="text-sm text-slate-400 line-through">
                {money(product.price)}
              </span>
            )}
          </div>
        </div>
      </Link>
    </article>
  );
}
