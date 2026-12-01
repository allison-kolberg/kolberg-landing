---
title: "ne -- Host the KLA site on GitHub Pages at kolberglegal.com, replacing the Vercel plan"
mode: backend
createdAt: "2026-11-30T19:42:46Z"
prefix: "ne"
source: manual
---

## Summary

Put the Kolberg Law & Advisory site live at `https://kolberglegal.com`, hosted on **GitHub Pages**. Allison approved this on Nov 30: it's free, and she's fine with the repository being public. This replaces the queued Vercel plan (`connect-site-to-client-s-squarespace-domain`), which needed a paid Vercel plan for a commercial site. The domain stays at Squarespace Domains, where Allison manages it, and her business email (`allison@kolberglegal.com`) runs on the same domain and must keep working. The DNS step is done together on a call with Allison (Tue Dec 1, 1:30pm MT).

The site must look and behave exactly as it does today. The changes are build and deploy plumbing only: a static export used only for the Pages build, a manually triggered deploy workflow, the `CNAME` file, the real domain in metadata, and a client-facing guide.

## Key Decisions

- **GitHub Pages instead of Vercel.** Free for a public repository, no commercial-use restriction, and the landing page is fully static (it renders no database or server data).
- **The repository must be public, or owned by a paid GitHub plan.** It is private today under `nseldeib` (Nadia moved it from `Dani-CodeYam` on Nov 30). Before making it public, audit what's in its history: `.env` is committed (expected to hold only local SQLite settings, so confirm there are no keys), while `.codeyam/secrets.json` and session files are already gitignored. Recommended order: transfer the repo to Allison's GitHub account (she owns the site), re-add `Dani-CodeYam` as a collaborator, then make it public. If the transfer to Allison isn't done in time, Pages can run from `nseldeib` first; the custom domain carries over with a re-save after a transfer.
- **Static export only for the Pages build.** `output: 'export'` turns on only when `STATIC_EXPORT=1`, so `npm run dev`, `npm run build`, the CodeYam editor, Codespaces and scenario previews behave exactly as today. The export leaves out the dev-only routes (`app/api/codeyam-revalidate`, `app/scenario/[slug]`, `app/codeyam-isolate`), which a static export can't build and visitors never use. It reuses the park-and-restore logic `scripts/build-app.mjs` already has for isolation routes.
- **Deploy with GitHub Actions, manual trigger first.** The workflow ships with `workflow_dispatch` only, so merging it publishes nothing. On launch day, add a `push` trigger on `main` so every saved change deploys automatically.
- **The bare domain is the main address, and `www` redirects to it.** It's shorter for business cards and matches her email. GitHub Pages does the `www` → apex redirect itself once both are in DNS and `kolberglegal.com` is set as the custom domain.
- **Verify the domain with GitHub.** Add the `_github-pages-challenge-<owner>` TXT record so no one else can claim `kolberglegal.com` on Pages.
- **At Squarespace, delete only the website defaults, never email records.** The "Squarespace Defaults" preset (A records to `198.185.159.x` / `198.49.23.x`, and a `www` CNAME to `ext-cust.squarespace.com`) has to go. MX, Google Workspace, `spf`, `_domainkey` and other TXT records stay. Screenshot the DNS page before changing anything.

## DNS records (GitHub Pages)

| Type | Host | Value |
| --- | --- | --- |
| A | @ | 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153 (four records) |
| AAAA | @ | 2606:50c0:8000::153, 2606:50c0:8001::153, 2606:50c0:8002::153, 2606:50c0:8003::153 (four records) |
| CNAME | www | `nseldeib.github.io` (the repo moved to `nseldeib/kolberg-landing` on Nov 30; use the current owner if it moves again) |
| TXT | `_github-pages-challenge-<owner>` | the value GitHub shows when verifying |

Re-check these on the day against GitHub's doc "Managing a custom domain for your GitHub Pages site".

## Call script (about 40 minutes)

Before the call:
- Merge this plan's code and confirm `npm run build:pages` output, served locally from `out/`, matches the current site. Don't judge the `github.io` preview: before the custom domain is set, a project site is served under `/kolberg-landing/`, so root-relative CSS and image paths look broken there. That's expected and fixes itself once `kolberglegal.com` is set.
- Audit the repo and make it public (transferring it first if possible). Under Settings → Pages, set Source to **GitHub Actions**.

On the call (Allison drives, we narrate):
1. GitHub repo → Settings → Pages → Custom domain: `kolberglegal.com` → Save.
2. Squarespace → Domains → kolberglegal.com → DNS. Take a screenshot. Delete the Squarespace Defaults preset only, and keep every email record.
3. Add the A, AAAA, `www` CNAME and verification TXT records above.
4. In GitHub Pages, wait for the DNS check to pass, then tick **Enforce HTTPS**. The certificate can take up to an hour, and DNS changes up to 48 hours.
5. Test `https://kolberglegal.com` and `https://www.kolberglegal.com` on her laptop and on her phone over mobile data; `www` should redirect. Send a test email to `allison@kolberglegal.com`.
6. Add the `push` trigger, then show how a saved change reaches the site a few minutes later.
7. Walk through the ownership checklist (domain auto-renew and 2FA, GitHub 2FA, repo ownership, recovery codes).

Troubleshooting:
- A leftover Squarespace A record on `@` makes the site load only some of the time.
- A wrong owner or a typo in the `www` CNAME breaks `www`.
- If email stops working, restore the MX and TXT records from the screenshot.

## Implementation

### 1. Static export behind a flag

**File**: `next.config.ts`

When `process.env.STATIC_EXPORT === '1'`, add `output: 'export'`, `images: { unoptimized: true }` and `trailingSlash: true`. Leave `serverExternalPackages`, `allowedDevOrigins` and `turbopack` exactly as they are; the comment on `allowedDevOrigins` explains why it must stay.

### 2. Leave dev-only routes out of the export

**File**: `scripts/build-app.mjs`

When `STATIC_EXPORT=1`, also park `app/api` and `app/scenario` alongside the directories `isolationDirs()` already returns, using the existing `moveDir` and `finally` restore. A plain `npm run build` stays as it is today.

### 3. Scripts, CNAME and the deploy workflow

**File**: `package.json`. Add `"build:pages": "STATIC_EXPORT=1 npm run build"`. Make `postinstall` also skip the Playwright browser download in CI: `[ -n "$VERCEL" ] || [ -n "$CI" ] || playwright install chromium`.

**New file**: `public/CNAME` (new), containing `kolberglegal.com`, so every export carries the custom domain.

**New file**: `.github/workflows/pages.yml` (new). Use Node from `.nvmrc`, run `npm ci` and `npm run build:pages`, upload `out/` with `actions/upload-pages-artifact`, and deploy with `actions/deploy-pages`. Set permissions `pages: write` and `id-token: write`, and use concurrency group `pages`. Trigger: `workflow_dispatch` only until launch.

### 4. Real domain in metadata

**File**: `app/layout.tsx`

Add `metadataBase: new URL('https://kolberglegal.com')` and `alternates: { canonical: '/' }` to the existing `metadata` export, so link previews and search engines use the real address.

### 5. Client guide, README, and retiring the Vercel plan

**New file**: `DOMAIN_SETUP.md` (new). The call script, DNS table, troubleshooting and ownership checklist above, written in the README's plain-English voice, without the internal "before the call" notes.

**File**: `README.md`
- Replace the "Deploying to Vercel" note with "Publishing (GitHub Pages)", covering how deploys run, where the custom domain is set, and that DNS lives at Squarespace.
- Add a short "Accounts you own" section that links to `DOMAIN_SETUP.md`.
- In step 5, say that saved changes appear at kolberglegal.com within a few minutes.
- After the transfer, update the owner in the Codespaces badge.

The superseded Vercel plan (`connect-site-to-client-s-squarespace-domain`) was removed from the queue on Nov 30; its "what Allison owns" checklist is carried forward here.

## Reused existing code

- `isolationDirs`, `moveDir` and the park-and-restore `finally` block in `scripts/build-app.mjs`, extended to cover `app/api` and `app/scenario` during the Pages build
- `RootLayout` / `metadata` in `app/layout.tsx` (glossary entry: `RootLayout`), extended, not replaced
- Existing-implementation survey: the repo has no `.github/` directory, no deploy workflow and no `output` setting in `next.config.ts`, so nothing equivalent exists; this plan adds the first.

## Scenarios to Demonstrate

- `npm run build:pages` produces `out/index.html` and `out/CNAME`, and serving `out/` locally matches the current page section by section at desktop and phone widths (same fonts, images, anchors, footer)
- After a Pages build, `npm run dev` and the CodeYam editor still work, with scenario previews and isolation routes back in place
- A manual workflow run succeeds and uploads the Pages artifact (the `github.io/kolberg-landing/` preview is expected to look unstyled until the custom domain is set; verify the look locally from `out/`)
- The existing "Root Layout - Manrope Shell" scenario renders identically after the metadata change