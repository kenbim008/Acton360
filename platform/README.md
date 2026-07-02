# Acton360 Platform

Full-stack clone of [acton360.com](https://acton360.com) with marketing pages, subscriber auth, jobs marketplace, admin backend, and Stripe payments.

## Run locally

```powershell
cd C:\Users\Admin\Desktop\Acton360\platform
copy .env.example .env
npm install
npm run db:push
npm run dev
```

Open http://localhost:3000

**Admin:** `admin@acton360.com` / `ChangeMe123!` (from `.env`)

## Deploy on Vercel

1. In Vercel project settings, set **Root Directory** to `platform`
2. Connect the [GitHub repo](https://github.com/kenbim008/Acton360.git) and push the `platform/` folder
3. Add a **Neon Postgres** integration (Vercel sets `DATABASE_URL` automatically)
4. Add env vars: `JWT_SECRET`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `NEXT_PUBLIC_APP_URL`
5. Deploy from the `platform` folder: `vercel deploy --prod --cwd platform`

Production uses **PostgreSQL** (Neon). SQLite is not supported on Vercel serverless.

## Features

- Homepage copy + YouTube `gLpA_I_H_Yw` embed
- Footer/nav pages (About, Contact, FAQ, Terms, etc.)
- Sign up as Job Provider or Service Provider
- Post jobs / apply to jobs
- Admin subscriber database view
- Stripe Checkout (when keys configured)
