# ADR-0001: Estately PDF Lead Magnet Architecture

- **Status:** Accepted
- **Date:** 2026-12-20
- **Branch:** `feature/pdf-lead-magnet`

## Context

Estately is a reusable static HTML/CSS/JS website deployed per Realtor Client on Vercel. Previously, the opt-in forms (`buyer-guide`, `local-guide`) only displayed fake client-side confirmation messages—no leads were persisted, no emails were sent, and no PDFs were downloaded.

## Decisions

1. **Static Frontend + Vercel Serverless Function (`api/lead-magnet.js`)**
   - Preserve the existing static HTML/CSS/JS site without introducing a frontend framework or redesigning the UI.
   - Add a single server-side endpoint `POST /api/lead-magnet` handling both `buyer-guide` and `local-guide` submissions.
   - Configure `vercel.json` to map `/guides/:file` directly to `/public/guides/:file` so Guide Assets live in `public/guides/` while keeping existing root-relative asset paths working.

2. **Single JSON Source of Truth (`config/client-config.json`)**
   - Centralize Realtor Client identity, brokerage, contact info, `clientId`, email templates, PDF paths, and download filenames in `config/client-config.json`.
   - Load this config on the server (with env-var overrides for `SITE_URL` and `RESEND_FROM_EMAIL`) and expose it to the frontend via `config/site-config.js` so frontend UI and outbound emails never drift.

3. **Dual-Adapter Lead Store with Upsert Semantics**
   - Production (Vercel): Supabase PostgreSQL table `leads` (`supabase/migrations/0001_create_leads.sql`) accessed exclusively server-side with `SUPABASE_SERVICE_ROLE_KEY`.
   - Local development: Automatic fallback to a local JSON file (`data/leads.local.json`, gitignored) when Supabase env vars are not configured.
   - Uniqueness key: `(client_id, lead_magnet, email)`. Repeat submissions or retries upsert the existing Lead row (updating `updated_at`, `attempt_count`, and `email_delivery_status`) rather than creating duplicate rows or losing leads when email delivery fails.

4. **Resend Email Delivery & Attachment Threshold**
   - Send emails server-side via Resend REST API using `RESEND_API_KEY` (never exposed to browser JS).
   - Verify the target Guide Asset exists and starts with the `%PDF-` header before dispatching.
   - Attach the PDF directly when file size is `<= 20 MB` (safely inside Resend's 40 MB payload limit after base64 encoding); otherwise include the deployed download link. Always include the deployed download link in the email body as well.
   - Never fabricate success: if Resend fails, mark `email_delivery_status = 'failed'`, preserve the Lead, and return an honest retryable error without triggering automatic browser download.

5. **Zero-Friction Spam Protection & Rate Limiting**
   - Invisible honeypot field (`website`) + minimum form fill-time check (`>= 1500ms`) + server-side per-IP and per-email rate limiting.

## Consequences

- Deploying Estately for a new Realtor Client only requires updating `config/client-config.json`, placing their real PDF(s) in `public/guides/`, and setting Vercel env vars (`RESEND_API_KEY`, `RESEND_FROM_EMAIL`, `SITE_URL`, and optionally `SUPABASE_URL` + `SUPABASE_SERVICE_ROLE_KEY`).
- In-memory rate limiting resets across cold Vercel serverless instances; Supabase-backed lead timestamps provide an additional cross-instance cooldown guard when Supabase is configured.
