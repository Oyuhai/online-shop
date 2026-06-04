'use server';

import { revalidatePath } from 'next/cache';
import { prisma } from '@/lib/prisma';

function slugify(input: string) {
  return input.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
}

export async function createProduct(formData: FormData) {
  const name = String(formData.get('name') ?? '');
  const category = String(formData.get('category') ?? 'General');
  await prisma.product.create({
    data: {
      name,
      slug: `${slugify(name)}-${Date.now()}`,
      description: String(formData.get('description') ?? ''),
      price: Number(formData.get('price') ?? 0),
      discountPrice: formData.get('discountPrice') ? Number(formData.get('discountPrice')) : null,
      stock: Number(formData.get('stock') ?? 0),
      category,
      images: [String(formData.get('image') || `https://placehold.co/900x700/png?text=${encodeURIComponent(name)}`)]
    }
  });
  revalidatePath('/products');
  revalidatePath('/admin/products');
}

export async function deleteProduct(formData: FormData) {
  await prisma.product.delete({ where: { id: String(formData.get('id')) } });
  revalidatePath('/products');
  revalidatePath('/admin/products');
}
