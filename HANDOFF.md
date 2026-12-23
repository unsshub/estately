# HANDOFF.md

## 0. RULES FOR FUTURE WORK
Before changing anything: read this file, list the files you will touch, and wait for the user's go. After every change: update the features, invariants, known bugs, regression checklist and changelog sections, and tell the user what changed.

## 1. PURPOSE
Estately is a reusable static real estate website designed to be personalized and deployed on Vercel for individual realtor clients. On branch `feat/pdf-guide-no-api`, the PDF lead magnet is a purely static, zero-API flow: visitors validate their name and email on the opt-in form and are redirected to `thank-you.html` to download `public/Buying a Home Guide.pdf` directly with no external services, environment variables, or API keys.

## 2. STACK AND SETUP
- **Stack:** Vanilla HTML5, CSS3, ES6 JavaScript (no frontend framework, bundler, or external APIs); Node.js `>=20` with `node:test` and `playwright-core` for automated/E2E testing; static Vercel hosting.
- **Install:** `npm install`
- **Build / verify:** `npm run build` (validates `config/client-config.json`, verifies `public/Buying a Home Guide.pdf` starts with `%PDF-`, and runs `node --check` on `app.js`, `config/site-config.js`, and `scripts/dev-server.js`)
- **Test:** `npm test` (runs `node --test tests/lead-magnet.test.js`, including Playwright E2E)
- **Run locally:** `npm run dev` (starts `scripts/dev-server.js` at `http://127.0.0.1:3000`)
- **Generated / non-source folders (never edit by hand):** `node_modules/`, `lab/` (historical visual verification screenshots).
- **Real config location:** `config/client-config.json` (JSON client config), `config/theme.css` (color/type tokens), `config/site-config.js` (synchronous static fallback + Peek Inside modal content), and `vercel.json` (Vercel PDF routing/headers).

## 3. FILE MAP
- `index.html` — Single-page Estately site (10 sections, modals, simplified opt-in forms, SVG community map).
- `thank-you.html` — Static, mobile-friendly thank-you page displaying `"Your free homebuying guide is ready!"` and the `"Download Your Free Guide"` button linked to `/Buying%20a%20Home%20Guide.pdf`.
- `styles.css` — Page styles, responsive layout, form error feedback, and thank-you page styles.
- `app.js` — Scroll choreography, config hydration from `config/client-config.json`, Peek Inside & Privacy modals, client-side opt-in form validation & redirect to `thank-you.html`, non-PDF demo handler.
- `config/client-config.json` — Canonical per-client config (`clientId`, branding, contact placeholders, `leadMagnets["buyer-guide"]` paths).
- `config/site-config.js` — Synchronous static fallback config and guide preview modal page data.
- `config/theme.css` — Approved Estately color palette and typography tokens.
- `public/Buying a Home Guide.pdf` — Real 8-page PDF 1.4 guide (1.23 MB) hosted at `/Buying%20a%20Home%20Guide.pdf`.
- `scripts/dev-server.js` — Static local HTTP server mirroring `vercel.json` PDF rewrites.
- `tests/lead-magnet.test.js` — Automated unit + Playwright browser E2E test suite (3 tests).
- `vercel.json` — Vercel static root config (`"framework": null`, `"outputDirectory": "."`), top-level PDF rewrite (`/:file([^/]+\.pdf)` → `/public/:file`), and PDF response headers.
- `engine/scrollcraft.js`, `engine/scrollcraft.css` — Reusable scroll animation engine (do not modify).
- `assets/` — Site photography (`hero-realtor.jpg`, `hero-home-bg.jpg`, `buying-living.jpg`, `about-claire.jpg`).
- `BRIEF.md` — Original Scroll-Craft design brief and section architecture.
- `GLOSSARY.md` — Historical domain vocabulary from the previous server-side lead magnet architecture.
- `docs/adr/` — Historical ADRs from the previous server-side lead magnet architecture.
- `.gitignore`, `package.json` — Ignore rules, scripts, and dependencies.

## 4. FEATURES AND STATUS
- **Static Estately landing page & scroll choreography** — **Working** (`index.html`, `styles.css`, `app.js`, `engine/scrollcraft.js`).
- **Interactive Google Map & Peek Inside / Privacy modals** — **Working** (`index.html`, `app.js`: `applyMapLocation`, `selectTown`, `openGuideModal`, `openPrivacy`; responsive API-key-free Google Maps embed for `Southwest Florida` + `"Get Directions"` link).
- **Client social media & contact links** — **Working** (`config/client-config.json`, `config/site-config.js`, `index.html`, `app.js`: `isValidSocialProfileUrl` & `[data-contact-link]` — links to Shontel Pompeus's real Instagram profile in new tabs, clickable `tel:+19418400579` phone and `mailto:shontel.realestate@gmail.com` email links, and automatically hides unprovided social links).
- **Public PDF hosting (`public/Buying a Home Guide.pdf`)** — **Working locally / Ready for Vercel** (`vercel.json`, `scripts/dev-server.js`).
- **Simplified PDF opt-in form (`buyer-guide` & `local-guide`)** — **Working** (`index.html`, `app.js` — validates non-empty name and valid email client-side, makes zero API calls, and redirects to `thank-you.html`).
- **Thank-you page with PDF download (`thank-you.html`)** — **Working** (`thank-you.html`, `styles.css` — displays `"Your free homebuying guide is ready!"` and `"Download Your Free Guide"` button linked to `/Buying%20a%20Home%20Guide.pdf`).
- **Home Worth seller form (`home-worth`)** — **Working (client-only demo)** (`app.js` `[data-demo-form]`).

## 5. SETTINGS AND DEFAULTS
- **Environment variables / API keys:** None required.
- `clientId`: `"shontel-pompeus"` — stored in `config/client-config.json`, read in `app.js`.
- `brand.mapLocation`: `"Southwest Florida"` (from `realtor info`: `📍Southwest Florida @starlinkrealty`) — drives the API-key-free Google Maps embed and `"Get Directions"` link.
- `realtor.phoneDisplay` / `realtor.phoneHref`: `(941) 840-0579` / `tel:+19418400579`.
- `realtor.email` / `realtor.emailHref`: `shontel.realestate@gmail.com` / `mailto:shontel.realestate@gmail.com`.
- `realtor.instagramUrl`: `https://www.instagram.com/shontelpompeus.realtor/` (`@shontelpompeus.realtor`) — unprovided platforms (`threadsUrl`, `facebookGroupUrl`, `linkedinUrl`, `youtubeUrl`, `tiktokUrl`) remain empty and are hidden automatically.
- `leadMagnets["buyer-guide"]`: `pdfFile: "public/Buying a Home Guide.pdf"`, `publicPath: "/Buying%20a%20Home%20Guide.pdf"`, `downloadFilename: "Buying a Home Guide.pdf"` — stored in `config/client-config.json`.
- `PORT`: default `3000` — read in `scripts/dev-server.js` (optional local dev port).

## 6. DATA FLOW
1. Page loads `index.html`, hydrates `window.ESTATELY_CONFIG` from `config/site-config.js`, and merges `config/client-config.json` in `app.js`.
2. Visitor enters `firstName` and `email` in `[data-lead-magnet-form]` and submits.
3. `app.js` validates non-empty name and valid email format client-side; empty or invalid submissions show an inline error message and stay on the page.
4. On valid submission, `app.js` makes no external API calls and redirects the browser to `thank-you.html`.
5. `thank-you.html` displays `"Your free homebuying guide is ready!"` and a prominent `"Download Your Free Guide"` button (`href="/Buying%20a%20Home%20Guide.pdf"`, `download="Buying a Home Guide.pdf"`, `target="_blank"`), downloading/opening the static PDF directly.

## 7. INVARIANTS
1. Never modify, merge into, or commit directly to `main` without explicit user instruction; keep work on dedicated branches (`feat/pdf-guide-no-api`, `demo/<client-slug>`).
2. Never redesign the Estately UI, change the approved color palette (`config/theme.css`), or alter `engine/scrollcraft.*`.
3. No external APIs (Resend, Supabase, etc.), environment variables, or API keys are required for the PDF lead magnet.
4. Keep `public/Buying a Home Guide.pdf` in `public/` with its exact filename and publicly accessible at `/Buying%20a%20Home%20Guide.pdf`, while keeping `"outputDirectory": "."` in `vercel.json` so Vercel does not default to serving only `public/` (which causes `/` to 404).
5. Never claim that a lead was saved or that an email was sent.
6. Keep client-specific configuration centralized in `config/client-config.json` rather than hardcoded across components.

## 8. KNOWN BUGS AND LIMITS
- **[Verified in code]** `config/site-config.js` still holds static fallback strings and Peek Inside modal pages separately from `config/client-config.json`; updating a new client requires checking both files (plus `index.html` static copy).
- **[Verified in code]** Both `#guide` (`buyer-guide`) and `#local-guide` (`local-guide`) forms redirect to `thank-you.html` (which links to `Buying a Home Guide.pdf`), as no separate `public/local-guide.pdf` exists.
- **[Suspected]** Vercel static rewrite `/:file(.*\.pdf)` → `/public/:file` with spaces (`%20`) in `vercel.json` has not been verified on a live Vercel deployment yet `[Unverified]`.

## 9. DECISIONS AND WHY
- **Zero-API static lead magnet flow**: Removed Resend, Supabase, `api/`, `lib/`, `supabase/`, and `.env.example` so the site deploys as a pure static Vercel site with zero secrets, zero runtime dependencies, and honest UX (no fake email/save claims).
- **Public root PDF (`public/Buying a Home Guide.pdf`)**: Served directly via `vercel.json` rewrite with `Content-Type: application/pdf`.

## 10. REGRESSION CHECKLIST
1. `npm run build` — Expected: `Config & PDF OK` and `Build verification passed`, exit code `0`.
2. `npm test` — Expected: `5/5` tests pass (PDF check, `vercel.json` root outputDirectory check, zero external API/key check, Playwright browser E2E homepage + validation + redirect + download, and social links + desktop/mobile Google Map check).
3. Local manual check (`npm run dev`): open `http://127.0.0.1:3000/Buying%20a%20Home%20Guide.pdf` — Expected: HTTP `200`, `Content-Type: application/pdf`, 8-page PDF renders.
4. Live Vercel check: open `https://<domain>/Buying%20a%20Home%20Guide.pdf`, submit the opt-in form, verify redirect to `/thank-you.html`, and click `"Download Your Free Guide"`.

## 11. CHANGELOG
- **2026-12-23** — Personalized `demo/Shontel-Pompeus` for **Shontel Pompeus | Real Estate** (`SWFL Real Estate Agent`, `Starlink Realty`, `Southwest Florida`, `Making your next move your best move.`) from `realtor info` and `Shontel Pompeus.jpeg`: added `assets/shontel-pompeus.jpg` for hero/about portraits, updated branding, Southwest Florida communities, clickable phone (`tel:+19418400579`) and email (`mailto:shontel.realestate@gmail.com`) links, Instagram links (`@shontelpompeus.realtor`), API-key-free Southwest Florida Google Map + `"Get Directions"` link, kept unprovided social profiles hidden, updated E2E tests, and verified `npm run build` + `npm test` (5/5 passing).
- **2026-12-23** — Personalized `demo/Rupi-kaur` for **Rupi Kaur | Real Estate** (`GTA REALTOR®`, `RE/MAX`, Residential · Commercial · Pre-Con · Investment, `Trusted Guidance. Smart Deals. Real Results.`) from `realtor info` and `assets/Rupi kaur.jpeg`: added `assets/rupi-kaur.jpg` for hero/about portraits, updated branding, Greater Toronto Area neighborhoods, clickable phone links (`tel:+19057156661`), Instagram/Threads/Facebook/TikTok links (`@rupihomz`), API-key-free GTA Google Map + `"Get Directions"` link, kept unprovided email hidden, updated E2E tests, and verified `npm run build` + `npm test` (5/5 passing).
- **2026-12-22** — Personalized `demo/Paola-Arenas` for **Paola Arenas | Real Estate** (`Central Florida Realtor`, Buying · Selling Specialist · Investing, `$13M+ in Sales Volume`) from `realtor info` and `assets/Paola Arenas.jpeg`: added `assets/paola-arenas.jpg` for hero/about portraits, updated branding, Central Florida neighborhoods, clickable phone links (`tel:+18134652770`), Instagram/Threads links (`@paola_fl.realtor`), API-key-free Central Florida Google Map + `"Get Directions"` link, kept unprovided email/Facebook hidden, updated E2E tests, and verified `npm run build` + `npm test` (5/5 passing).
- **2026-12-21** — Personalized `demo/SARJINDER-KAUR` for **Sarjinder Kaur | Real Estate** (`YEG REALTOR®`, Edmonton, AB) from `realtor info` and `SARJINDER KAUR.jpeg`: added `assets/sarjinder-kaur.jpg` for hero/about portraits, updated branding, Edmonton neighborhoods, Instagram/Threads links, API-key-free Edmonton Google Map + `"Get Directions"` link, added automatic hiding for missing phone/email `[data-contact-link]` elements, updated E2E tests, and verified `npm run build` + `npm test` (5/5 passing).
- **2026-12-21** — Updated website brand name on `demo/sarah-turner` from `"Estately"` (via `"Sarah Miller | Real Estate"`) to `"Sarah Turner | Real Estate"` across `config/client-config.json`, `config/site-config.js`, `index.html`, and `thank-you.html` while preserving all technical identifiers and client details.
- **2026-12-21** — Fixed social media links and map on `feat/pdf-guide-no-api`: wired Sarah Turner's real Instagram (`https://www.instagram.com/sarahmarg_turner/`) and Threads (`https://www.threads.com/@sarahmarg_turner`) URLs opening in new tabs, hid unprovided Facebook/other social links, replaced decorative SVG with a responsive API-key-free Google Maps embed for `Fresno, CA` + `"View on Google Maps"` fallback link, and verified desktop/mobile E2E tests (5/5 passing).
- **2026-12-21** — Fixed Vercel preview `/` 404 on `feat/pdf-guide-no-api`: set `"framework": null` and `"outputDirectory": "."` in `vercel.json` (preventing Vercel from auto-selecting `public/` as the output directory), scoped PDF rewrite to `/:file([^/]+\.pdf)` → `/public/:file`, and added homepage + `vercel.json` test coverage (4/4 passing).
- **2026-12-21** — Simplified PDF lead magnet on `feat/pdf-guide-no-api`: removed Resend, Supabase, `api/`, `lib/`, `supabase/`, and `.env.example`; added static `thank-you.html`; switched opt-in form to client-side validation + redirect; updated `vercel.json`, `scripts/dev-server.js`, `package.json`, and Playwright E2E tests (3/3 passing).
- **2026-12-20** — Implemented public-root PDF lead magnet delivery on `feat/pdf-lead-magnet-delivery` (commit `8ad8108`).
- **2026-12-20** — Personalized separate branch `demo/sarah-turner` for a Fresno & Central Valley client.
- **2026-12-19** — Initial static Estately website commit on `main` (`814eaeb`).

## 12. SUGGESTED SKILLS
- `chrome-devtools` — Verify live deployed Vercel form, redirect, and PDF download on desktop/mobile.
- `code-review` — Review `feat/pdf-guide-no-api` before merging or deploying.
- `handoff` — Update this file after completing deployment verification or merging branches.

## 13. NEXT SESSION FOCUS
1. Deploy `feat/pdf-guide-no-api` to Vercel (no environment variables needed) and confirm `https://<domain>/Buying%20a%20Home%20Guide.pdf` and `/thank-you.html` work on desktop and mobile.
2. Decide whether to merge `feat/pdf-guide-no-api` into `main` or client demo branches.
