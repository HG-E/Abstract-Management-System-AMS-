# AMS Next.js scaffold

This scaffold provides a minimal Next.js + Supabase example implementing basic auth, organization/CFP creation, and a submission form that uploads files to Supabase Storage and persists records to the database using a server-side API route.

How to run locally
1. Install dependencies
   cd scaffold/nextjs
   npm install

2. Create a Supabase project (https://app.supabase.com) and run the SQL migration in `sql/migrations/001_init.sql` (or use `supabase db push` if using the CLI).

3. Create a storage bucket called `submissions` in Supabase Storage.

4. Copy `.env.example` to `.env.local` and fill in your Supabase project URL and keys. Make sure SUPABASE_SERVICE_ROLE_KEY is kept secret and only used on the server.

5. Run the dev server
   npm run dev

6. Open http://localhost:3000

Notes and next steps
- This is a minimal scaffold for fast prototyping. For production you must add:
  - Validation, RBAC checks, and server-side ownership checks
  - Malware scanning on file uploads
  - PDF anonymization worker (Edge Function or background worker)
  - Better UX and client-side routing
  - SSO / ORCID integrations

