---
title: "SEO and AEO setup without copy changes"
mode: ui
createdAt: "2026-12-02T19:53:31Z"
source: manual
---

## Summary

Set kolberglegal.com up so search engines and AI answer tools (Google, Bing, ChatGPT, Perplexity, Google AI Overviews) can find the site, understand it and cite it correctly when someone searches for fractional general counsel or startup/M&A counsel in Denver. **No visible copy changes.** Everything here is metadata or a machine-readable file: a sitemap and robots file, schema.org structured data describing the firm and its attorney, a keyword-bearing page title, and PNG icon fallbacks for the existing KLA monogram favicon. The site is a static export on GitHub Pages (`npm run build:pages` → `out/`), so every addition must be something Next.js emits as a static file.

## Key Decisions

- **Title gets descriptive keywords, page copy stays the same.** The user approved changing the `<title>`/OG title (not on-page text) to something like `Kolberg Law & Advisory | Fractional General Counsel in Denver`. The site name stays exactly "Kolberg Law & Advisory" in `og:site_name` and the structured data. Inquiry page title stays as is.
- **Structured data (JSON-LD) is the main AEO lever.** AI answer engines and Google's knowledge panel rely on schema.org data. Use a single `@graph` with `LegalService` (the firm: name, legal name "Kolberg Law and Advisory PLLC", URL, logo, email info@kolberglegal.com, postal address 1001 Bannock St. #1135, Denver, CO 80204, areaServed Colorado/New York/United States, `knowsAbout` built from the existing `SERVICES` titles, `sameAs` the LinkedIn URL), `Person` (Allison Kolberg, attorney, `alumniOf` Harvard Law School and Yale University, `worksFor` the firm, `sameAs` LinkedIn) and `WebSite`. Every fact comes from text already on the site: no new claims. No phone number, opening hours or reviews, because none are on the site and invented ones would be misleading.
- **The favicon already matches the brand.** `app/icon.svg` is the cream KLA monogram on navy. Keep it as the primary icon and add PNG fallbacks: `apple-icon.png` (180×180) for iOS home-screen and Safari, plus a 48px+ PNG/ICO so Google's search-result favicon and older browsers that can't read SVG still get the mark. No change to the top nav (the user clarified that they meant the browser-tab icon).
- **Sitemap and robots via Next.js metadata routes** (`app/sitemap.ts`, `app/robots.ts`). These export as static `sitemap.xml`/`robots.txt` and stay in sync with the routes. Robots allows all crawlers, AI crawlers included (GPTBot, ClaudeBot, PerplexityBot, Google-Extended), because being cited by AI answers is the goal. With `trailingSlash: true` in the static export, sitemap URLs must use the trailing-slash form (`/inquiry/`) so they match the canonical URLs. Check the canonical too: the inquiry page sets `alternates.canonical: '/inquiry'`, but the Pages build serves `/inquiry/`. Make both agree.
- **Better share image proportions.** The OG image is the 1600×1200 hero photo. Add `width`/`height` to the OG image metadata so LinkedIn and Slack don't guess. A purpose-made 1200×630 card is out of scope (it would be new design).
- **Not in this plan (manual steps, listed in the handoff):** verify the domain in Google Search Console and Bing Webmaster Tools and submit the sitemap; create or claim a Google Business Profile at the Bannock St. address. Local "lawyer near me" searches depend more on that profile than on anything in the code. Keep the LinkedIn profile's firm name and URL consistent with the site. Allison or the user has to do these in their own accounts.

## Implementation

### 1. Page titles and OG image dimensions

**File**: `app/layout.tsx`

Split the title constant into a site name ("Kolberg Law & Advisory", still used for `siteName`) and a search title with descriptive keywords for `title`, `openGraph.title` and `twitter.title`. Add `width: 1600, height: 1200` to the OG image. The description stays the same. Fix the inquiry page's canonical in `app/inquiry/page.tsx` so it matches the trailing-slash URL the Pages build serves.

### 2. Structured data

**New file**: `lib/landing/structuredData.ts`

A pure function that returns the JSON-LD `@graph` (LegalService + Person + WebSite), built from existing constants: `SERVICES` and `CREDENTIALS` in `lib/landing/content.ts`, `INQUIRY_EMAIL` in `lib/landing/inquiry.ts`, plus the address and LinkedIn URL. Lift the address and LinkedIn URL into shared constants so the footer (`components/landing/footer/FooterContactColumn.tsx`, `components/landing/footer/SocialLinks.tsx`) and the JSON-LD read the same value. Then render it once in `app/layout.tsx` as `<script type="application/ld+json">`.

**New file**: `lib/landing/structuredData.test.ts`. Unit tests: the graph parses as JSON, the address matches the footer constant, the email matches `INQUIRY_EMAIL`, there's one `knowsAbout` entry per service, and no `telephone`/`aggregateRating` fields appear.

### 3. Sitemap and robots

**New file**: `app/sitemap.ts`: home and inquiry, absolute URLs on `https://kolberglegal.com`, trailing slash.
**New file**: `app/robots.ts`: allow all, point at the sitemap. Confirm both export under `STATIC_EXPORT=1` (they may need `export const dynamic = 'force-static'`) and appear in `out/`.

### 4. Icon fallbacks

**New file**: `app/apple-icon.png`: 180×180 render of `app/icon.svg`.
**New file**: `app/favicon.ico` (or a 48/96px `icon` PNG): the same mark rasterized. Next.js picks these up by filename and emits the `<link>` tags. Keep `app/icon.svg` as is.

### 5. Verify the built output

Run `npm run build:pages`, then check `out/index.html` for the new title, the JSON-LD script and the icon links, and check that `out/sitemap.xml` and `out/robots.txt` exist. Validate the JSON-LD with Google's Rich Results Test or the schema.org validator after deploy.

## Reused existing code

- `SERVICES`, `CREDENTIALS` from `lib/landing/content.ts`
- `INQUIRY_EMAIL` from `lib/landing/inquiry.ts`
- `staticExportConfig` from `scripts/static-export.mjs` (trailingSlash / export behavior to respect)
- Existing favicon `app/icon.svg`; metadata block in `app/layout.tsx`

## Scenarios to Demonstrate

- Home page: the visible page is identical to before. Head shows the new title, JSON-LD and icon links.
- Inquiry page: title unchanged, canonical matches the served URL.
- `sitemap.xml` and `robots.txt` present in the static export.
- iOS "Add to Home Screen" shows the KLA monogram, not a screenshot.