# Echo Ecom — Modern Next.js Commerce Starter

A responsive, premium-style shopping website built with Next.js App Router, React, TypeScript, Prisma and PostgreSQL.

## Included
- Responsive storefront homepage and product grid
- Product detail pages
- Quick add to cart, quantity controls and cart removal
- Demo checkout flow
- PostgreSQL data model for products and orders
- API routes: `GET /api/products`, `POST /api/orders`
- Seed script with sample products
- Mobile-responsive styling

## Requirements
- Node.js 20+
- PostgreSQL database

## Run locally

1. Extract the ZIP and open the project folder in VS Code.
2. Install packages:

   ```bash
   npm install
   ```

3. Copy `.env.example` to `.env` and set your PostgreSQL connection string:

   ```env
   DATABASE_URL="postgresql://USER:PASSWORD@HOST:5432/commerce?schema=public"
   ```

4. Create the database tables and seed sample products:

   ```bash
   npm run db:push
   npm run db:seed
   ```

5. Start the development server:

   ```bash
   npm run dev
   ```

6. Open http://localhost:3000

## Deploy to Vercel

This app queries the database on every request, so it needs a hosted PostgreSQL
database. A local SQLite file will not work on Vercel — the filesystem there is
ephemeral and read-only.

1. Create a free PostgreSQL database (Neon, Supabase or Vercel Postgres).
2. In Vercel, go to **Settings → Environment Variables** and add:

   ```env
   DATABASE_URL="postgresql://USER:PASSWORD@HOST/DB?sslmode=require"
   ```

   Add it to Production, Preview and Development, then redeploy.
3. Create the tables and seed the data against the hosted database:

   ```bash
   npx prisma db push
   npm run db:seed
   ```

   Run these locally with `DATABASE_URL` temporarily set to the hosted string.

If the deployed site shows "Application error: a server-side exception has
occurred", it almost always means `DATABASE_URL` is missing or unreachable.
Check the runtime logs in the Vercel dashboard.

## Important before production
- The checkout is a demo order flow, not a payment integration.
- Add Stripe, PayPal or your preferred payment gateway before accepting payments.
- Add authentication and role-based access before building a production admin area.
- Add server-side inventory checks, shipping/tax rules, rate limiting and email notifications.
- Configure backups, logging, validation and privacy/legal pages.
- Product images currently use Unsplash URLs; replace them with your own licensed product photography.

## Useful commands
- `npm run db:studio` — inspect database records
- `npm run db:push` — sync Prisma schema to your database
- `npm run db:seed` — reset and insert demo products
