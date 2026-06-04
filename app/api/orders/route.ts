import { NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/prisma';

const orderSchema = z.object({
  customerName: z.string().min(2),
  email: z.string().email(),
  address: z.string().min(5),
  city: z.string().min(2),
  country: z.string().min(2),
  items: z.array(z.object({ id: z.string(), quantity: z.number().int().positive() })).min(1)
});

export async function POST(request: Request) {
  const parsed = orderSchema.safeParse(await request.json());
  if (!parsed.success) return NextResponse.json({ error: 'Invalid checkout data' }, { status: 400 });
  const input = parsed.data;

  try {
    const order = await prisma.$transaction(async (tx) => {
      const ids = input.items.map((item) => item.id);
      const products = await tx.product.findMany({ where: { id: { in: ids } } });
      const byId = new Map(products.map((product) => [product.id, product]));
      let total = 0;
      const orderItems = input.items.map((item) => {
        const product = byId.get(item.id);
        if (!product) throw new Error('Product not found');
        if (product.stock < item.quantity) throw new Error(`${product.name} only has ${product.stock} units left`);
        const price = Number(product.discountPrice ?? product.price);
        total += price * item.quantity;
        return { productId: product.id, name: product.name, price, quantity: item.quantity };
      });
      for (const item of input.items) await tx.product.update({ where: { id: item.id }, data: { stock: { decrement: item.quantity } } });
      return tx.order.create({ data: { customerName: input.customerName, email: input.email, address: input.address, city: input.city, country: input.country, total, stripeRef: 'stripe_placeholder', items: { create: orderItems } } });
    });
    return NextResponse.json({ orderId: order.id });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : 'Order failed' }, { status: 400 });
  }
}
