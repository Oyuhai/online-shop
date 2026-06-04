'use client';

import { useState } from 'react';
import type { CartItem } from '@/lib/cart';
import { CART_KEY } from '@/lib/cart';

type Props = { item: Omit<CartItem, 'quantity'> };

export function AddToCartButton({ item }: Props) {
  const [status, setStatus] = useState('');

  function add() {
    const current: CartItem[] = JSON.parse(localStorage.getItem(CART_KEY) ?? '[]');
    const existing = current.find((cartItem) => cartItem.id === item.id);
    const next = existing
      ? current.map((cartItem) => cartItem.id === item.id ? { ...cartItem, quantity: Math.min(cartItem.quantity + 1, item.stock) } : cartItem)
      : [...current, { ...item, quantity: 1 }];
    localStorage.setItem(CART_KEY, JSON.stringify(next));
    window.dispatchEvent(new Event('cart-updated'));
    setStatus('Added to cart');
    setTimeout(() => setStatus(''), 1600);
  }

  return (
    <div>
      <button disabled={item.stock <= 0} onClick={add} className="w-full rounded-2xl bg-indigo-600 px-6 py-3 font-bold text-white shadow-lg shadow-indigo-200 transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-slate-300">
        {item.stock > 0 ? 'Add to cart' : 'Out of stock'}
      </button>
      {status && <p className="mt-2 text-sm font-medium text-emerald-600">{status}</p>}
    </div>
  );
}
