# ADR-0002: Public Root PDF Hosting & Link-Based Delivery

- **Status:** Accepted (amends ADR-0001)
- **Date:** 2026-12-20
- **Branch:** `feat/pdf-lead-magnet-delivery`

## Context

The real Home Buying Guide PDF (`public/Buying a Home Guide.pdf`, 8 pages, 1.23 MB) is now stored directly inside the project's root `public/` folder rather than `public/guides/buyer-guide.pdf`. Delivery requirements were also simplified to link-based email delivery and an explicit inline download button in the form's thank-you/success state, with required validation for both visitor name and email.

## Decisions

1. **Public Root PDF Storage (`public/Buying a Home Guide.pdf`)**
   - Host the PDF directly from `public/Buying a Home Guide.pdf` via Vercel static routing (`vercel.json` rewrite `/Buying%20a%20Home%20Guide.pdf` / `/(.*\\.pdf)` -> `/public/$1`) with `Content-Type: application/pdf`.
   - Encode spaces as `%20` in all generated URLs (`https://YOUR_DOMAIN.com/Buying%20a%20Home%20Guide.pdf`) so clickable links work reliably in every email client and mobile browser.
   - Remove the unused `public/guides/README.md` placeholder directory while keeping `local-guide` configurable in `config/client-config.json`.

2. **Required Name + Email Validation**
   - Validate both visitor `firstName` (non-empty, sanitized) and `email` on both frontend and backend.

3. **Link-Only Email + Inline Download Button**
   - Resend email includes a prominent clickable download button/link (`https://YOUR_DOMAIN.com/Buying%20a%20Home%20Guide.pdf`) instead of attaching the binary PDF.
   - On confirmed backend success, the inline thank-you/success state inside the existing form card displays a styled **Download Your Free Guide (PDF)** button (`btn btn--primary`) that downloads/opens the PDF cleanly on desktop and mobile—no forced automatic download.

## Consequences

- Smaller, faster email payloads and zero base64 attachment overhead in serverless functions.
- No external file storage or separate hosting backend required.
- Both desktop and mobile visitors get reliable, user-initiated PDF download access immediately on-page and via email.
