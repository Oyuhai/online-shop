'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { CART_KEY, type CartItem } from '@/lib/cart';
import { money } from '@/lib/format';

export default function CartClient() {
  const [items, setItems] = useState<CartItem[]>([]);
  useEffect(() => setItems(JSON.parse(localStorage.getItem(CART_KEY) ?? '[]')), []);
  function save(next: CartItem[]) { setItems(next); localStorage.setItem(CART_KEY, JSON.stringify(next)); window.dispatchEvent(new Event('cart-updated')); }
  const total = useMemo(() => items.reduce((sum, item) => sum + item.price * item.quantity, 0), [items]);

  if (!items.length) return <div className="rounded-3xl border bg-white p-10 text-center"><h1 className="text-3xl font-black">Your cart is empty</h1><Link href="/products" className="mt-5 inline-block rounded-2xl bg-indigo-600 px-5 py-3 font-bold text-white">Shop products</Link></div>;

  return (
    <div className="space-y-6">
      <h1 className="text-4xl font-black">Cart</h1>
      {items.map((item) => (
        <div key={item.id} className="grid gap-4 rounded-3xl border bg-white p-4 md:grid-cols-[120px_1fr_auto] md:items-center">
          <div className="relative aspect-square overflow-hidden rounded-2xl bg-slate-100"><Image src={item.image} alt={item.name} fill className="object-cover" /></div>
          <div><h2 className="font-black">{item.name}</h2><p className="text-sm text-slate-500">{money(item.price)} each · {item.stock} in stock</p></div>
          <div className="flex items-center gap-3">
            <input aria-label="Quantity" type="number" min={1} max={item.stock} value={item.quantity} onChange={(e) => save(items.map((x) => x.id === item.id ? { ...x, quantity: Math.max(1, Math.min(Number(e.target.value), x.stock)) } : x))} className="w-20 rounded-xl border px-3 py-2" />
            <button onClick={() => save(items.filter((x) => x.id !== item.id))} className="rounded-xl border px-4 py-2 font-bold text-red-600">Remove</button>
          </div>
        </div>
      ))}
      <div className="flex items-center justify-between rounded-3xl border bg-white p-6"><strong className="text-2xl">Total: {money(total)}</strong><Link href="/checkout" className="rounded-2xl bg-slate-900 px-6 py-3 font-bold text-white">Checkout</Link></div>
    </div>
  );
}
