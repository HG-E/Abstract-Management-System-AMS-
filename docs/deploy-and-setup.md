# Deploy and setup notes (worker + queue)

This document outlines how to run the anonymization worker locally and deploy it in production.

Local setup (quick)
1. Ensure you have Supabase project and have run the SQL migration: `sql/migrations/001_init.sql`.
2. Start Redis locally (docker):
   docker run -p 6379:6379 redis:6-alpine
3. Create .env files:
   - scaffold/nextjs/.env.local with NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY, SUPABASE_SERVICE_ROLE_KEY, REDIS_URL
   - worker/.env.example -> worker/.env with REDIS_URL, NEXT_PUBLIC_SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY
4. Install dependencies:
   - cd scaffold/nextjs && npm install
   - cd worker && npm install
5. Start worker:
   - cd worker && npm run start
6. Start Next.js app (scaffold/nextjs): npm run dev
7. Submit a file at /submissions/new — it will enqueue an anonymization job. Check worker logs and audit_logs table.

Production notes
- Deploy the Next.js app to Vercel or your host; ensure SUPABASE_SERVICE_ROLE_KEY is present only in server envs.
- Deploy Redis (managed Redis on Render, Upstash, or cloud provider). For small usage Upstash offers a serverless Redis with generous free tier.
- Deploy worker as a container to a host (Render, Fly, Heroku, AWS ECS) or run as a process on a VM.
- Set REDIS_URL, NEXT_PUBLIC_SUPABASE_URL, and SUPABASE_SERVICE_ROLE_KEY in worker's environment securely.
- Configure job attempts/backoff and add monitoring/alerts for failures.

Security reminders
- Never expose SUPABASE_SERVICE_ROLE_KEY to the browser or commit it to the repo.
- Make the submissions storage bucket private and serve files via signed URLs.
- Scan uploads for malware before processing.

Follow-up improvements
- Integrate a retry/dead-letter dashboard and a "retry" action in the admin UI.
- Add malware scanning and file validation before enqueuing jobs.
- Implement strong in-document redaction (OCR + redaction) for full double-blind support.
