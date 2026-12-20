# Estately Domain Glossary

Canonical terms for the Estately realtor website and PDF Lead Magnet System. Use these terms consistently across configuration, API routes, database schemas, and tests.

## Core Concepts

- **Realtor Client (`clientId`)** — A distinct real estate agent deployment of Estately (e.g., `claire-vance`, `sarah-turner`). All branding, contact info, guide assets, and captured leads are isolated per `clientId`.
- **Client Configuration (`config/client-config.json`)** — The single JSON source of truth for a Realtor Client's identity, contact details, guide metadata, and PDF paths, consumed by both the static frontend and the server-side API.
- **Lead Magnet (`leadMagnetId`)** — A downloadable PDF resource offered in exchange for an email address. Supported IDs: `buyer-guide` and `local-guide`.
- **Guide Asset** — The real, validated PDF file stored in `public/` (e.g., `public/Buying a Home Guide.pdf`) and served publicly at `/Buying%20a%20Home%20Guide.pdf`. Never fabricated or mocked in production.
- **Lead** — A visitor record scoped uniquely by `(client_id, lead_magnet, email)`. Captures visitor email, optional first name, optional marketing consent, submission timestamps, attempt count, and email delivery status.
- **Delivery Status (`email_delivery_status`)** — The state of email delivery for a Lead:
  - `pending` — Lead saved, email dispatch in progress.
  - `sent` — Resend accepted the message (Resend message ID recorded).
  - `failed` — Lead saved, but Resend rejected or failed to accept the message; safe for visitor retry without losing the lead.
- **Lead Store** — The server-side persistence adapter. Uses **Supabase** (`leads` table via service-role key) when `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` are configured; falls back to a gitignored local JSON file (`data/leads.local.json`) during local development.
- **Dispatch** — The server-side workflow triggered by a form submission: validate visitor name & email + anti-spam checks → verify real Guide Asset → upsert Lead (`pending`) → send email via Resend with clickable deployed PDF download link → update Lead status (`sent` or `failed`) → return confirmation and download metadata for the inline thank-you download button.
