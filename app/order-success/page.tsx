import Link from 'next/link';

export default async function OrderSuccessPage({ searchParams }: { searchParams: Promise<{ order?: string }> }) {
  const { order } = await searchParams;
  return (
    <div className="mx-auto max-w-2xl rounded-[2rem] border bg-white p-10 text-center shadow-sm">
      <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-3xl">✓</div>
      <h1 className="text-4xl font-black">Order saved</h1>
      <p className="mt-3 text-slate-500">Your demo order was saved to PostgreSQL. Stripe payment capture is intentionally left as a placeholder.</p>
      {order && <p className="mt-4 rounded-2xl bg-slate-100 p-3 text-sm font-mono">Order ID: {order}</p>}
      <Link href="/products" className="mt-8 inline-block rounded-2xl bg-indigo-600 px-6 py-3 font-bold text-white">Continue shopping</Link>
    </div>
  );
}
