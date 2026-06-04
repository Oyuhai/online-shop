# Perf Shop — Next.js PostgreSQL Demo Store

A modern small online shop web application for hosting performance tests.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- PostgreSQL
- Prisma ORM
- Stripe integration placeholder

## Features

- Home page with featured products
- Product listing with pagination, search, category filter, and cached category lookup
- Product detail pages with optimized `next/image`
- Client-side cart with add, update quantity, and remove
- Checkout form with server-side stock validation
- Orders and order items saved to PostgreSQL
- Stripe placeholder fields and environment variables
- Admin product management page
- Loading and error UI
- 500 demo products via Prisma seed

## Environment variables

Create `.env` from `.env.example`:

```bash
cp .env.example .env
```

Required variables:

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/online_shop_perf?schema=public"
STRIPE_SECRET_KEY="sk_test_replace_me"
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="pk_test_replace_me"
```

## Setup

Install dependencies:

```bash
npm install
```

Generate Prisma client:

```bash
npm run prisma:generate
```

Create and apply database migration:

```bash
npm run prisma:migrate -- --name init
```

Seed 500 demo products:

```bash
npm run db:seed
```

Run development server:

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

## Production deployment

Build:

```bash
npm run build
```

Apply migrations in production:

```bash
npm run prisma:deploy
```

Start:

```bash
npm run start
```

## PostgreSQL quick start with Docker

```bash
docker run --name perf-shop-postgres \
  -e POSTGRES_USER=postgres \
  -e POSTGRES_PASSWORD=postgres \
  -e POSTGRES_DB=online_shop_perf \
  -p 5432:5432 \
  -d postgres:16
```

Then use:

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/online_shop_perf?schema=public"
```

## Stripe placeholder

The checkout endpoint currently saves orders and sets `stripeRef` to `stripe_placeholder`. Replace the placeholder in `app/api/orders/route.ts` with real Stripe `PaymentIntent` creation when needed.

## Performance notes

- Product catalog and detail pages are server-rendered.
- Category lookup uses `unstable_cache` with revalidation.
- Product pages use `export const revalidate = 60` for ISR-friendly caching.
- Product images are rendered through `next/image`.
- Loading and error boundaries are included.
