import type { Metadata } from 'next';
import Link from 'next/link';
import './globals.css';

export const metadata: Metadata = {
  title: 'Perf Shop',
  description: 'Modern demo online shop for hosting performance tests'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="sticky top-0 z-50 border-b bg-white/90 backdrop-blur">
          <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
            <Link href="/" className="text-xl font-black tracking-tight">Perf Shop</Link>
            <div className="flex items-center gap-5 text-sm font-medium">
              <Link href="/products">Products</Link>
              <Link href="/cart">Cart</Link>
              <Link href="/admin/products">Admin</Link>
            </div>
          </nav>
        </header>
        <main className="mx-auto min-h-screen max-w-7xl px-4 py-8">{children}</main>
        <footer className="border-t bg-white py-8 text-center text-sm text-slate-500">Built for Next.js + PostgreSQL hosting benchmarks.</footer>
      </body>
    </html>
  );
}
