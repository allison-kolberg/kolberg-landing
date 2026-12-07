# Kolberg Law & Advisory — website

This is the website for Kolberg Law and Advisory (KLA). It's a single page that
introduces the firm, its services and its team, and invites visitors to get in
touch.

You don't need to install anything or know how to code to update it. The button
below opens the website in an editor that runs in your web browser. You describe
the change you want in plain English, an AI assistant makes it, and you see the
result straight away.

[![Open in GitHub Codespaces](https://github.com/codespaces/badge.svg)](https://codespaces.new/allison-kolberg/kolberg-landing?quickstart=1)

---

## Before you start

You'll need two free accounts:

1. **A GitHub account.** GitHub is where the website's files are stored. Sign
   up at [github.com](https://github.com/signup) if you don't have one, and ask
   us to give your account access to this project.
2. **A Claude account.** Claude is the AI assistant that makes changes for you.
   Sign up at [claude.ai](https://claude.ai). You sign in to it from inside the
   editor the first time you use it.

## Making a change, step by step

### 1. Open the editor

Click the **Open in GitHub Codespaces** button above, then click **Create
codespace** on the page that appears.

- **The first time takes about 5–10 minutes** while everything is set up. A
  welcome page explains what's happening. You can leave the tab open and come
  back.
- **Later visits are much faster.** Go to
  [github.com/codespaces](https://github.com/codespaces) and click the codespace
  you already made, instead of creating a new one.

### 2. Open the CodeYam Editor

When setup is finished, a box like this appears in the panel at the bottom of
the window:

```text
==================================================
  CodeYam Editor is ready. Open it here (Cmd/Ctrl+click):

  https://....app.github.dev
==================================================
```

Hold **Cmd** (Mac) or **Ctrl** (Windows) and click the link. The editor opens in
a new tab. If your browser says it blocked a pop-up, choose to always allow
pop-ups for this site.

### 3. Sign in to Claude

The first time, the editor shows a link for signing in to Claude. Open it,
approve access, and paste the code it gives you back into the editor.

### 4. Describe your change

Type what you want in plain English, the way you'd ask a colleague. For example:

- *"Turn the Testimonials section back on with these three client quotes: …"*
- *"Add 'Real estate' to the list of industries we serve."*
- *"Change the email address in the Contact section to hello@example.com."*
- *"Swap the photo at the top of the page for the one I've uploaded."*

The AI makes the change, and the preview beside it shows how the page looks.
Check it, and ask for adjustments until you're happy, for example *"make that
heading shorter"* or *"undo that"*.

### 5. Save and publish

When it looks right, tell the editor you're done and it guides you through
saving. Once your changes are saved, they appear at
[kolberglegal.com](https://kolberglegal.com) within a few minutes.

### 6. Close the editor when you're finished

You can just close the browser tabs. The codespace stops on its own after about
30 minutes of inactivity, and your saved work is kept. To stop it right away,
go to [github.com/codespaces](https://github.com/codespaces), click **⋯** next
to your codespace and choose **Stop codespace**.

## Things worth knowing

- **Is it free?** GitHub gives personal accounts a monthly allowance of free
  codespace time, which is plenty for occasional updates. It only counts while
  the codespace is running, so stopping it when you're done (step 6) keeps you
  well within the allowance.
- **Can I break the live website?** Not by experimenting. Nothing you do in the
  editor reaches the live site until you save and publish (step 5), and you can
  always ask the AI to undo a change before then.
- **Who can see my editor?** Only you. Anyone else who tries the link is asked
  to sign in and then turned away.
- **Testimonials are switched off for now.** The section (and its menu link) is
  hidden until real client quotes are ready. To bring it back, ask the editor to
  turn the Testimonials section back on and give it the quotes to use.
- **Link previews use kolberglegal.com.** When the site is shared on LinkedIn,
  in a text message or in email, the preview points at kolberglegal.com. If the
  site lives at a different address, tell us (or set `SITE_URL` on the host).
- **Search engines and AI answers.** The site is set up to be found and cited
  correctly. The remaining steps (Google Search Console, Bing, Google Business
  Profile) happen in your own accounts: see [SEARCH_SETUP.md](SEARCH_SETUP.md).

## Accounts you own

The website runs on accounts in your name: the domain (kolberglegal.com, at
Squarespace Domains), the GitHub account that stores and publishes the site, and
Google Workspace for your email. [DOMAIN_SETUP.md](DOMAIN_SETUP.md) explains how
the domain is connected to the site and lists what to keep secure.

## What's on the page

From top to bottom, the page has these sections. Use the same names when you ask
for a change, e.g. *"In the Services section, …"*.

| Section | What it shows |
| --- | --- |
| **Header** | The KLA logo and the menu (on phones, a menu button) |
| **Hero** | The main headline, a "Let's talk" button and the signing photo |
| **Credentials** | The firms and schools the team has worked with or attended |
| **Position** | A short statement of what makes KLA different |
| **The KLA Difference** | The three points that set KLA apart |
| **How KLA compares** | A table comparing KLA with a large firm and an in-house hire |
| **What We Do (Services)** | The five practice areas, plus the industries served |
| **About** | The team's background |
| **Testimonials** | Client quotes (hidden until real quotes are added) |
| **Contact** | How to get in touch |
| **Footer** | Links, logo and small print |

Every **Let's talk** button opens a separate **Inquiry page**
([kolberglegal.com/inquiry](https://kolberglegal.com/inquiry)). It shows the
firm's intake form (a Google Form) with an email fallback underneath.

## Getting help

If something doesn't look right or the editor won't open, contact us and
include a screenshot if you can. If the link in step 2 never appears, the
welcome page that opens with the codespace lists what to try.

---

## For developers

The rest of this file is technical reference for whoever maintains the site.

**Stack:** Next.js 16 (App Router), React 19, plain CSS. Ported pixel-identically
from a single-file HTML design (Manrope, Source Serif 4, Fraunces and Lexend Exa
from Google Fonts). `SHOW_TESTIMONIALS` in `lib/landing/content.ts` toggles the
Testimonials section and its mobile-menu link; `SITE_URL` (default
`https://kolberglegal.com`) sets the base URL for link-preview metadata. The page is fully static, with no database
or API calls.

**Where things live**

- `lib/landing/content.ts`, `lib/landing/differencePoints.tsx`: all page copy.
- `lib/landing/inquiry.ts`: the intake-form links and fallback email for the
  Inquiry page (`app/inquiry/page.tsx`, `components/landing/inquiry/`).
- `public/images/`: the hero photo and monograms.
- `components/landing/`: one component per section (`SiteHeader`, `Hero`,
  `Credentials`, `Position`, `Difference`, `Compare`, `Services`, `About`,
  `Testimonials`, `Contact`, `SiteFooter`), each split into sub-components.
- `app/page.tsx` composes the sections; `app/layout.tsx` holds fonts and
  metadata; `app/globals.css` is the original stylesheet, verbatim (no Tailwind
  preflight).
- `lib/landing/` also holds pure helpers with unit tests and the client hooks
  (scroll highlight, mobile menu, Difference track).

**Run locally** (Node 24, see `.nvmrc`)

```bash
npm run setup   # install dependencies
npm run dev     # http://localhost:3000
npm run test    # unit tests (Vitest)
npm run build   # production build
```

**Publishing (GitHub Pages):** `.github/workflows/pages.yml` runs
`npm run build:pages` and deploys `out/` to GitHub Pages. That script sets
`STATIC_EXPORT=1`, which switches `next.config.ts` to a static export and has
`scripts/build-app.mjs` park the dev-only routes (`app/api`, `app/scenario`,
`app/codeyam-isolate`) for that build only; plain `npm run build`, `npm run dev`
and the CodeYam editor are unaffected. `public/CNAME` carries the custom domain
into every export; the domain itself is set under the repo's Settings → Pages,
and DNS lives at Squarespace Domains (see [DOMAIN_SETUP.md](DOMAIN_SETUP.md)).
The workflow runs on every push to `main` (and can also be started by hand from
the Actions tab), so a merged change is live within a few minutes.
Settings → Pages → Source must be **GitHub Actions**. `postinstall` skips the
Playwright browser download when `CI` (or `VERCEL`) is set. Check a Pages build
by serving `out/` locally: before the custom domain is set, the `github.io`
project URL serves the site under `/kolberg-landing/`, so it looks unstyled
there.

**Codespaces:** the badge above opens a codespace that installs Node 24, the
project's dependencies, Chromium for the pinned Playwright, the CodeYam Editor
and the Claude Code CLI. The editor is served
on port 14199. `.devcontainer/project-setup.sh` holds the project-specific setup
and re-runs on every start, repairing a creation that stopped partway. The
`codeyam-*.sh` files and `codeyam-welcome.md` are generated by
`codeyam-editor editor devcontainer-setup`, so don't edit them by hand. If the
repository moves to another owner, update the owner/name in the badge link.

<!-- codeyam:scenario-gallery:start d=da80c795f283 -->
## Scenario gallery

States captured as runnable scenarios with codeyam-editor:

### Inquiry - Full Page

<img src=".codeyam/scenarios/screenshots/inquiry-full-page--desktop.png" alt="Inquiry - Full Page" width="280">

The inquiry page every Let's talk button opens: header linking back home, the heading, Allison's live Google intake form shown whole, and the fallback line.

### Landing - Menu Open, Phone Landscape

<img src=".codeyam/scenarios/screenshots/landing-menu-open-phone-landscape--phone-landscape.png" alt="Landing - Menu Open, Phone Landscape" width="280">

A phone held sideways after tapping the burger: the compact menu shows all three links, the Let's talk button and the address on one screen, below the header and without scrolling.

### Landing - Mobile Menu Open

<img src=".codeyam/scenarios/screenshots/landing-mobile-menu-open--mobile.png" alt="Landing - Mobile Menu Open" width="280">

Mobile landing after tapping the burger: full-screen menu with numbered links and the Let's talk CTA.

### Root Layout - Manrope Shell

<img src=".codeyam/scenarios/screenshots/root-layout-manrope-shell--laptop.png" alt="Root Layout - Manrope Shell" width="280">

The full landing at laptop width, showing the root layout shell: Manrope via Google Fonts (data-font=manrope) and the global stylesheet.

### Landing - Full Page

<img src=".codeyam/scenarios/screenshots/landing-full-page--desktop.png" alt="Landing - Full Page" width="280">

The Kolberg landing as first seen on load: header with nav and the hero (headline, CTA, signing photo). Static content, no database; full-page parity with the original HTML is checked separately.
<!-- codeyam:scenario-gallery:end -->

<!-- codeyam:run-and-edit:start d=6865e9de99e1 -->
## Develop this project with codeyam-editor

This project is built with [codeyam-editor](https://codeyam.com) — code and runnable data scenarios are authored side by side against a live preview.

```bash
# Clone the repo
git clone https://github.com/allison-kolberg/kolberg-landing && cd kolberg-landing

# Install codeyam-editor
npm install -g @codeyam-editor/codeyam-editor@latest

# Launch the editor (split-screen terminal + live preview)
codeyam-editor start
```
<!-- codeyam:run-and-edit:end -->
