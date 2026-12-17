# Darshan Wala — Premium Hindu Pilgrimage Travel Platform & 3-Role Portal

**Har Yatra, Shraddha Se** · Founded by Pravin in Pune, Maharashtra (`+91 98906 71071`).

Built with **Next.js 15 (App Router) + TypeScript**, **Tailwind CSS v4**, **Framer Motion**, **Embla Carousel**, **Supabase (PostgreSQL, Auth, Storage, Realtime & Row Level Security)**, **Razorpay**, **Resend**, **Recharts**, **@react-pdf/renderer**, and **Vercel Analytics + Speed Insights**.

---

## 1. Local Setup

```bash
npm install
cp .env.example .env
```

Fill in `.env` with your Supabase, Razorpay (test mode), and Resend credentials, then run:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## 2. Supabase Database, Auth & Storage Setup (Mumbai `ap-south-1`)

1. Create a new Supabase project in **Mumbai (`ap-south-1`)** at [supabase.com](https://supabase.com).
2. Link the project & push migrations:
   ```bash
   npx supabase login
   npx supabase link --project-ref <YOUR_PROJECT_REF>
   npx supabase db push
   ```
3. Run the complete seed SQL (34 Yatra plans, 11 Circuits, 60+ Temples, 68 Departures, Hero Slides, Ticker, 12 Reviews, 24 Gallery items, FAQs, Blog posts, Pricing Rules):
   - Paste/run `supabase/seed.sql` in the Supabase SQL Editor (or run via `psql "$DATABASE_URL" -f supabase/seed.sql`).
4. Upload optimized `.webp` images into the `public-media` bucket:
   ```bash
   npm run seed:media
   ```
5. Seed the 3 demo users (Admin, Staff, Customer) using `SUPABASE_SERVICE_ROLE_KEY`:
   ```bash
   npm run seed:users
   ```
6. Generate TypeScript database types:
   ```bash
   npm run db:types
   ```
7. **Supabase Auth Configuration**:
   - In **Authentication → URL Configuration**, set **Site URL** to `https://darshanwala.com` (or `http://localhost:3000` locally).
   - Add **Redirect URLs**:
     - `http://localhost:3000/**`
     - `https://darshanwala.com/**`
   - In **Authentication → Hooks (Beta)**, enable **Custom Access Token Hook** pointing to `public.custom_access_token_hook`.
8. **Verify Storage Buckets**:
   - `public-media` (Public)
   - `traveller-docs` (Private — signed URLs only)
   - `invoices` (Private — signed URLs only)
9. Verify Row Level Security across Anon, Customer, Staff, and Admin:
   ```bash
   npm run verify:rls
   ```

---

## 3. Demo Credentials

| Role | Email | Password | Portal |
|---|---|---|---|
| **Admin** | `admin@darshanwala.com` | `Admin@123` | `/admin` |
| **Staff** | `staff@darshanwala.com` | `Staff@123` | `/staff` |
| **Customer** | `customer@darshanwala.com` | `Customer@123` | `/account` |

---

## 4. Vercel Production Deployment Guide

1. Push repository to GitHub and import into **Vercel**.
2. Set **Function Region** to **Mumbai (`bom1`)** (pre-configured in `vercel.json`).
3. Add all environment variables from `.env.example` to **Production & Preview** in Vercel Project Settings (`SUPABASE_SERVICE_ROLE_KEY`, `RAZORPAY_KEY_SECRET`, `RAZORPAY_WEBHOOK_SECRET`, `RESEND_API_KEY`, and `CRON_SECRET` must remain server-only).
4. Connect your custom domain `darshanwala.com` with `www.darshanwala.com` redirecting to apex.
5. In **Razorpay Dashboard → Webhooks**, register `https://darshanwala.com/api/payments/webhook` for `payment.captured` and `order.paid` events using `RAZORPAY_WEBHOOK_SECRET`.
6. Vercel Cron Jobs (`vercel.json`) automatically run:
   - `/api/cron/release-seat-holds` every 15 minutes
   - `/api/cron/staff-digest` daily at 8:00 AM IST (`30 2 * * *` UTC)
   - `/api/cron/departure-reminders` daily for 7-day upcoming departures
7. Verify **Vercel Analytics** and **Speed Insights** are enabled in your Vercel project dashboard.

---

## 5. Final Production Verification Checklist

- [ ] Only `NEXT_PUBLIC_SUPABASE_ANON_KEY` is used on the client (`SUPABASE_SERVICE_ROLE_KEY` is strictly server-only).
- [ ] Row Level Security enabled on all 35 tables (verify via Supabase Security Advisor).
- [ ] All 3 roles (`admin`, `staff`, `customer`) sign in via `/login` and redirect to `/admin`, `/staff`, and `/account` respectively.
- [ ] End-to-end test booking with Razorpay Test Mode creates order, captures webhook, updates booking status, and serves GST Invoice PDF.
