# Estately: Scroll-Craft Brief

*Authored from the user's explicit specification and follow-up selections (Rosa Key structural reference, Burgundy & Icy Blue brand identity, fresh build in `/home/unss/estately`, restrained scroll-craft motion, generated natural photography).*

## Step 0: The Eight Brief Decisions

1. **Vibe (3 to 5 words) & References:** Warm, grounded, neighborly, trustworthy, refined. References: an independent neighborhood coffee shop that knows your order, a printed local relocation booklet on linen paper, a sunlit craftsman porch at late afternoon.
2. **Scroll Journey (section by section):**
   - Utility strip + sticky navigation (Brand mark, Buying, Selling, Communities, About, Get the free guide)
   - Hero with layered depth (announcement pill, personal headline and intro, dual CTAs, service area line, layered realtor portrait + sunlit home plane)
   - Free Buyer's Guide lead generation (Icy Blue band, interactive "Peek inside" guide preview, clean white email form)
   - Buying & Selling journeys (Warm Ivory / White split: buyer search intro + seller "What's my home worth?" interactive form)
   - Educational 9-step Buying Process + 30-Day Closing Timeline (sticky left intro, scroll-driven 9-step vertical path, scroll-filled 5-stage closing bar)
   - Local Communities ("Where I work" on Icy Blue, interactive SVG regional map + 5 selectable Triangle towns)
   - Seasonal Local Guide (Deep Burgundy anchor band, "Peek inside" preview + white lead form)
   - Realtor Biography (candid portrait, pull quote, personal story, social link)
   - Local Community Group callout (Icy Blue band)
   - Contact ("Let's talk" direct phone, email, social, brokerage cards on Warm Ivory)
   - Footer (Deep Burgundy ground, brand mark, brokerage disclosure, phones, privacy modal)
3. **Energy Curve:** Calm and welcoming at the hero, practical and helpful at the buyer's guide and buying/selling forms, focused and steady building momentum through the 9-step timeline (the emotional peak of clarity), exploratory and curious at the community map, warm and celebratory at the local guide, intimate and personal at the biography, and reassuringly direct at Contact.
4. **Feeling Curve (emotion -> on-screen cause):**
   - Act 1 (Hero): **Welcome** -> Sunlit layered portrait and home interior with subtle depth separation and warm personal headline.
   - Act 2 (Free Buyer's Guide): **Relief** -> Soft Icy Blue ground, interactive "Peek inside" booklet preview, and a low-friction 2-field form.
   - Act 3 (Buying & Selling): **Confidence** -> Side-by-side practical paths: airy buyer photography paired with a structured, honest home-valuation card.
   - Act 4 (9-Step & 30-Day Timeline - PEAK): **Clarity** -> Sticky left anchor while scroll continuously draws the Deep Burgundy path through all 9 milestones and fills the 30-day closing bar to Closing Day.
   - Act 5 (Local Communities): **Belonging** -> Interactive SVG neighborhood map where clicking any town illuminates its location, commute, and character.
   - Act 6 (Seasonal Local Guide): **Delight** -> Deep Burgundy feature band offering a curated weekend guide with instant spread preview.
   - Act 7 (Realtor Biography & Community Hub): **Trust** -> Unhurried candid portrait, personal story, and neighborly local group invite.
   - Act 8 (Contact & Footer): **Readiness** -> Clean, uncrowded direct contact cards and a grounded Deep Burgundy footer that resolves cleanly.
5. **Signature Move (one thing this site does uniquely):** An interactive **Guide Spread Reader ("Peek Inside")** paired with a **scroll-synced 9-Step + 30-Day Path** where the visitor physically flips through real preview pages of the buyer/local guides and scrubs through the exact milestones from first call to keys.
6. **Aesthetic Family:** Friendly Editorial-Approachable (restrained warmth, generous whitespace, rounded restrained cards, natural photography, strictly avoiding dark luxury editorial tropes).
7. **Continuous World vs. Distinct Scenes:** Distinct, structured bands (alternating Warm Ivory, White, Icy Blue, and Deep Burgundy) matching Rosa Key's proven conversion-focused section rhythm.
8. **Existing Assets:** None supplied; generating cohesive natural photography (hero realtor portrait, hero sunlit home background, living room interior, candid bio portrait) plus custom Estately SVG brand mark and regional SVG map.

## The Peak

> "As I scrolled down the buying timeline, the burgundy line walked me step by step from first call all the way to closing day, and suddenly buying a house didn't feel overwhelming anymore."

Lives in **Act 4: Nine Steps from First Call to Keys + 30-Day Closing Bar**. It receives the sticky two-column scroll choreography, continuous `--sc-p`-driven SVG/CSS progress fill, milestone activation, and the 30-day closing bar fill.

## The Tell-Someone Sentence

> "It's the realtor site where you can actually flip through her buyer's guide right on the page and watch the whole 9-step path to closing unfold as you scroll."

## Authored Silence

Generous whitespace (`--sc-section` breathing room) separates the Buying & Selling forms from the 9-Step Timeline so the visitor arrives at the educational peak with visual calm rather than form fatigue.

## Step 2: Grammar, Score & Fingerprint Gate

- **Chosen Grammar:** **Chaptered Editorial (Approachable Conversion Variant)** — distinct color-blocked bands with hard ground transitions (Warm Ivory, Icy Blue, White, Deep Burgundy), no continuous `drift` interpolation, no `scrub` video, no `spotlight`, no `magnet`.
- **Why the other seven grammars did not fit:**
  - *Filmic one-shot*: forbids jump navigation and hard ground cuts; conflicts with Rosa Key's sticky nav and distinct conversion sections.
  - *Live surface*: real estate guidance is personal and photographic, not an app dashboard.
  - *Continuous world*: user explicitly requested Rosa Key's distinct section organization.
  - *Typographic poster*: bans photography and cards; realtor trust depends on real portraits and home photography.
  - *Gallery / catalog*: user explicitly requested an individual realtor's home, not a generic property portal.
  - *Split stage*: a 50/50 debate layout breaks Rosa Key's 11-section hierarchy.
  - *Rhythmic cutlist*: high-adrenaline cuts contradict a calm, reassuring home-buying journey.
- **Fingerprint Gate Check:** `<workspace>/FINGERPRINTS.md` is currently empty (first build). All 6 dimensions will be recorded upon completion.

### Score Table (Device per Beat)

| Beat | Section | Device Family | Why this one |
|---|---|---|---|
| 1. Welcome | Hero (`#top`) | Layered `parallax` (3 planes) + `flow` | Subtle dimensional separation between sunlit home backdrop, realtor portrait, and foreground typography without obscuring copy. |
| 2. Relief | Free Buyer's Guide (`#guide`) | `flow` + `in` + Signature Move (Interactive Peek Reader) | Low-friction form entry paired with tactile page-flip preview. |
| 3. Confidence | Buying & Selling (`#buying`, `#selling`) | `reveal` (wipe on buyer photo) + interactive multi-field valuation form | Clean state reveal for the home photograph while keeping the seller form immediately usable. |
| 4. Clarity (PEAK) | 9-Step & 30-Day Timeline (`#process`) | Sticky column + `--sc-p` scroll-driven vertical path & 30-day bar fill | Scroll literally walks the buyer from step 1 to keys, making the process tangible. |
| 5. Belonging | Local Communities (`#communities`) | `flow` + `in` + Interactive SVG Regional Map | Exploratory click-to-highlight map respects the user's curiosity without hijacking scroll. |
| 6. Delight | Seasonal Local Guide (`#local-guide`) | Deep Burgundy contrast band + `reveal` + Peek Reader | Visual anchor change celebrates local life and offers a second lead magnet. |
| 7. Trust | Realtor Biography (`#about`) + Community Group | `flow` + `in` with subtle photo parallax | Unhurried personal story with warm candid portrait. |
| 8. Readiness | Contact (`#contact`) + Footer | Clean static hold (`flow` + `in`) | Calm, grounded resolution where direct phone, email, and social links stay immediately accessible. |
