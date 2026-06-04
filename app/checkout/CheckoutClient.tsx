'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { CART_KEY, type CartItem } from '@/lib/cart';
import { money } from '@/lib/format';

type FormState = { customerName: string; email: string; address: string; city: string; country: string };

export default function CheckoutClient() {
  const router = useRouter();
  const [items, setItems] = useState<CartItem[]>([]);
  const [form, setForm] = useState<FormState>({ customerName: '', email: '', address: '', city: '', country: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  useEffect(() => setItems(JSON.parse(localStorage.getItem(CART_KEY) ?? '[]')), []);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.price * item.quantity, 0), [items]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);
    const res = await fetch('/api/orders', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ ...form, items }) });
    const data = await res.json();
    setLoading(false);
    if (!res.ok) return setError(data.error ?? 'Checkout failed');
    localStorage.removeItem(CART_KEY);
    router.push(`/order-success?order=${data.orderId}`);
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
      <form onSubmit={submit} className="rounded-3xl border bg-white p-6 shadow-sm">
        <h1 className="mb-6 text-4xl font-black">Checkout</h1>
        {(['customerName', 'email', 'address', 'city', 'country'] as const).map((field) => (
          <label key={field} className="mb-4 block text-sm font-bold capitalize text-slate-700">
            {field.replace('customerName', 'Full name')}
            <input required type={field === 'email' ? 'email' : 'text'} value={form[field]} onChange={(e) => setForm({ ...form, [field]: e.target.value })} className="mt-2 w-full rounded-2xl border px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500" />
          </label>
        ))}
        <div className="mb-4 rounded-2xl bg-amber-50 p-4 text-sm text-amber-800">Stripe placeholder: replace the API response with PaymentIntent creation using STRIPE_SECRET_KEY.</div>
        {error && <p className="mb-4 rounded-2xl bg-red-50 p-4 text-red-700">{error}</p>}
        <button disabled={loading || !items.length} className="rounded-2xl bg-indigo-600 px-6 py-3 font-bold text-white disabled:bg-slate-300">{loading ? 'Checking stock and saving order...' : 'Place order'}</button>
      </form>
      <aside className="h-fit rounded-3xl border bg-white p-6 shadow-sm">
        <h2 className="text-xl font-black">Order summary</h2>
        <div className="mt-4 space-y-3">
          {items.map((item) => <div key={item.id} className="flex justify-between text-sm"><span>{item.name} × {item.quantity}</span><strong>{money(item.price * item.quantity)}</strong></div>)}
        </div>
        <div className="mt-6 border-t pt-4 text-2xl font-black">{money(total)}</div>
      </aside>
    </div>
  );
}
