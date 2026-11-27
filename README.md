# Kolberg Law & Advisory — landing

Landing page for Kolberg Law and Advisory (KLA), a Denver law firm, ported from a
single-file HTML design to Next.js. It renders pixel-identical to the original
(Manrope from Google Fonts, `data-font="manrope"` on `<html>`), with one component
per section under `components/landing/`, copy in `lib/landing/content.ts`, and
images in `public/images/`. The page is fully static: no database or API calls.

## Layout

- `app/page.tsx` — composes the sections; `app/layout.tsx` — fonts, metadata.
- `app/globals.css` — the original stylesheet, verbatim (no Tailwind preflight).
- `components/landing/` — `SiteHeader`, `Hero`, `Credentials`, `Position`,
  `Difference`, `Compare`, `Services`, `About`, `Testimonials`, `Contact`,
  `SiteFooter`, each split into sub-components in a folder of the same theme.
- `lib/landing/` — copy (`content.ts`, `differencePoints.tsx`), pure helpers with
  unit tests, and the client hooks (scroll highlight, mobile menu, Difference track).

## Deploying to Vercel

Import the repo as a Next.js project; no environment variables are needed.
`npm run build` runs `prisma generate` first (the template's Prisma client must
exist for type-checking), and `postinstall` skips the Playwright browser download
when `VERCEL` is set.

## Setup

Run the setup script to install dependencies, initialize the database, and seed it with demo data:

```bash
npm run setup
```

## Development

Start the dev server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Using CodeYam Editor

This project was built with [CodeYam](https://codeyam.com). To launch the editor:

```bash
codeyam editor
```

The editor provides a live preview alongside a Claude Code terminal for iterating on the app.

## Database

This project uses SQLite via Prisma. Common commands:

```bash
npm run db:push    # Apply schema changes and generate Prisma client
npm run db:seed    # Seed the database with demo data
npm run db:reset   # Reset database: drop, recreate, and re-seed
```

## Scripts

| Script             | Description                                  |
| ------------------ | -------------------------------------------- |
| `npm run setup`    | One-line project setup (install + db + seed) |
| `npm run dev`      | Start the development server                 |
| `npm run build`    | Build for production                         |
| `npm run test`     | Run tests                                    |
| `npm run db:push`  | Apply Prisma schema changes                  |
| `npm run db:seed`  | Seed the database                            |
| `npm run db:reset` | Reset and re-seed the database               |

<!-- codeyam:run-and-edit:start d=4c81b85f4849 -->
## Develop this project with codeyam-editor

This project is built with [codeyam-editor](https://codeyam.com) — code and runnable data scenarios are authored side by side against a live preview.

```bash
# Install codeyam-editor
npm install -g @codeyam-editor/codeyam-editor@latest

# Launch the editor (split-screen terminal + live preview)
codeyam-editor start
```
<!-- codeyam:run-and-edit:end -->

<!-- codeyam:scenario-gallery:start d=75cc369ac664 -->
## Scenario gallery

States captured as runnable scenarios with codeyam-editor:

### Landing - Full Page

<img src=".codeyam/scenarios/screenshots/landing-full-page--desktop.png" alt="Landing - Full Page" width="280">

The Kolberg landing as first seen on load: header with nav and the hero (headline, CTA, signing photo). Static content, no database; full-page parity with the original HTML is checked separately.

### Landing - Mobile Menu Open

<img src=".codeyam/scenarios/screenshots/landing-mobile-menu-open--mobile.png" alt="Landing - Mobile Menu Open" width="280">

Mobile landing after tapping the burger: full-screen menu with numbered links and the Let's talk CTA.

### Root Layout - Manrope Shell

<img src=".codeyam/scenarios/screenshots/root-layout-manrope-shell--laptop.png" alt="Root Layout - Manrope Shell" width="280">

The full landing at laptop width, showing the root layout shell: Manrope via Google Fonts (data-font=manrope) and the global stylesheet.
<!-- codeyam:scenario-gallery:end -->
