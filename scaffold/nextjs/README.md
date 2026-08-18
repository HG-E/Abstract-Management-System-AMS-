# Technical MVP start — Next.js (TypeScript) + Supabase quickstart

This folder contains a short roadmap and recommended first steps to start implementation of the AMS MVP using the free-tier Supabase + Next.js stack (TypeScript).

Why this stack
- Supabase provides Postgres DB, Auth, Storage and edge functions on a generous free tier — fast to bootstrap with minimal infra.
- Next.js (TypeScript) on Vercel is great for building both the public landing pages and serverless API routes that call Supabase.

What I added in the repository
- SQL migration: `sql/migrations/001_init.sql` — initial DB schema for AMS.
- Documentation: competitor matrix & positioning copy.

Next development tasks (in order)
1. Create a Supabase project (free tier) and add the SQL migration (see below).
2. Create a Next.js TypeScript app and install the Supabase client.
3. Implement Supabase Auth (email sign-up + magic links / password) and a basic organization onboarding flow.
4. Implement the submission form UI and file upload to Supabase Storage.
5. Add background function / edge function to create anonymized PDF copy on upload.
6. Implement reviewer assignment endpoints and review submission flows.

Supabase SQL migration (apply using `supabase db push` or run in Supabase SQL editor)
- Location: `sql/migrations/001_init.sql`

Quick local dev notes for Next.js
1. Create Next.js app (TypeScript):
   npx create-next-app@latest --ts ams-front
2. Install Supabase client:
   npm install @supabase/supabase-js
3. Environment variables (in .env.local):
   NEXT_PUBLIC_SUPABASE_URL=
   NEXT_PUBLIC_SUPABASE_ANON_KEY=
   SUPABASE_SERVICE_ROLE_KEY= (use only server-side)
4. Basic auth flow: use Supabase Auth on the client for sign-in/sign-up and server-side checks for role-based API routes.

If you want, I will now:
- Push a Next.js TypeScript scaffold into this repo with a simple auth flow and a submission page wired to Supabase (I will create a separate branch and open a PR).
- Or I can scaffold a Python/FastAPI backend instead (also using Supabase for DB/storage).

Tell me whether to proceed with the Next.js scaffold (I will create a new branch `feature/nextjs-scaffold` and push code). If yes, I'll start by creating the project files and a minimal example form that uploads metadata and files to Supabase Storage.
