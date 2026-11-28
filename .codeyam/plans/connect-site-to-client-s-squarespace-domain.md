---
title: "Connect Site to Client's Squarespace Domain"
mode: backend
createdAt: "2026-11-28T02:55:46Z"
source: manual
---

## Status: on hold until Allison chooses a host

**Don't run this plan yet.** The host is undecided. Vercel's free Hobby plan
doesn't allow commercial sites, so as written the plan would cost Allison about
$20/month for Vercel Pro. We sent her the free and low-cost alternatives in
"Kolberg Law and Advisory: website hosting options compared"
(https://docs.google.com/document/d/1K1ZDd2Vfwhr7zAa3Dx4O6-2VjJ1XS3UnBWMfpsn6HhE/edit):

- **GitHub Pages (recommended):** free, but the repo has to be public. With a
  private repo it needs GitHub Pro at about $4/month.
- **Cloudflare Pages:** free, but the domain's DNS has to move to Cloudflare.
- **Netlify free:** about 20 production deploys a month.
- **Vercel Pro:** about $20/month.

The doc also asks Allison for the exact domain name, www or bare domain, whether
she has email on the domain, and a time for the call.

**When she answers, revise this plan before running it:**

- **GitHub Pages or Cloudflare Pages:** the build has to output a plain static
  site (`output: 'export'` in `next.config.ts`). The dev-only routes
  `app/api/codeyam-revalidate`, `app/scenario/[slug]` and `app/codeyam-isolate`
  have to be left out of that build, extending what `scripts/build-app.mjs`
  already does for the isolation route.
- **GitHub Pages:** add a GitHub Actions workflow that publishes the site. The
  DNS records become four A records plus a `www` CNAME to
  `<username>.github.io`. Review the repo before it goes public.
- **Cloudflare Pages:** the call script swaps "add records at Squarespace" for
  "change the nameservers at Squarespace". Copy her email records across first.
- **Swap host-specific wording:** replace the Vercel steps and names below with
  the chosen host's.
- **Unchanged whichever host she picks:** the ownership checklist, the
  email-record caution, the repo transfer and the `metadataBase` change.

## Summary

Put the Kolberg Law & Advisory site live on Allison's own domain, with Allison
owning every account involved. Allison has a GitHub account and a domain
registered at Squarespace Domains (no Squarespace website on it). The site is
not published yet. This plan is two things:

1. **A call script** (below, and saved into the repo as a client-facing guide)
   that you follow with Allison on a screen-share. By the end the site is live at
   `https://<her-domain>`, hosted from her own Vercel account, and built from a
   GitHub repository she owns.
2. **A checklist of what Allison must own**, so nothing important stays tied to
   the CodeYam account.

The code changes are small: a new guide file, a README update (new badge link and
an "Accounts you own" section), and the domain added to the page metadata so
link previews and search engines use the real address.

## Key Decisions

- **Move the GitHub repository to Allison's account before the call.** Vercel
  can only build from repositories the signed-in GitHub account controls. If the
  repo stays under `Dani-CodeYam`, Allison's Vercel can't connect to it without
  admin rights on that account. A transfer keeps the history, issues and
  Codespaces setup. GitHub redirects the old URL. After the transfer, add
  CodeYam back as a collaborator so we can still help.
- **Sign up for Vercel with "Continue with GitHub".** That gives her one login
  and links the repository with no extra step.
- **Vercel plan: flag the commercial-use rule. Don't decide it on the call.**
  Vercel's free Hobby plan is for non-commercial, personal use only. A law
  firm's site is commercial, so the compliant choice is Pro (about $20/month per
  seat; confirm the current price on vercel.com/pricing before the call). Agree
  on this with Allison *before* the call so there's no billing surprise while
  she's on screen.
- **Use the DNS values Vercel shows on screen, not values copied into this
  guide.** Vercel now shows project-specific records (an A record such as
  `216.198.79.1`, the older `76.76.21.21`, and a CNAME such as
  `xxxx.vercel-dns-017.com` or `cname.vercel-dns.com`). The guide says "copy
  exactly what Vercel shows" and gives the values above only as a sanity check.
- **Keep the domain at Squarespace.** Moving the domain to another registrar
  isn't needed. We only change its DNS records. Her renewal and billing stay
  where she already manages them.
- **Delete only the Squarespace website records. Never delete email records.**
  The "Squarespace Defaults" preset points the domain at Squarespace's servers
  and has to go. Any MX, Google Workspace or TXT/SPF records are her email and
  must stay.
- **The main address is the bare domain, with `www` redirecting to it.** This
  matches Vercel's default suggestion and gives a short address on business
  cards. Either choice is fine; just pick one.

## Call script (≈45 minutes)

Before the call (you, ~10 min):
- [ ] Agree with Allison that she'll take the Vercel Pro plan (or knowingly
      start on Hobby), and that she has a payment card handy.
- [ ] Confirm her GitHub username and that she can log in. Turn on two-factor
      authentication (2FA) if it isn't already on.
- [ ] Transfer the repo: GitHub → `Dani-CodeYam/kolberg-landing` → Settings →
      General → Danger Zone → **Transfer ownership** → her username. She
      accepts the email from GitHub. (Do this a day ahead if you can.)
- [ ] Ask her to find her Squarespace login and the exact domain name.

On the call (screen-share, she drives, you narrate):

1. **Check the repository is hers (2 min).** She opens github.com and should
   see `kolberg-landing` under her own name. If CodeYam isn't listed under
   Settings → Collaborators, invite `Dani-CodeYam` there.
2. **Create the Vercel account (5 min).** Go to vercel.com/signup → choose the
   plan (see Key Decisions) → **Continue with GitHub** → Authorize. When asked
   which repositories Vercel can see, choose **Only select repositories** →
   `kolberg-landing`.
3. **Publish the site (5 min, mostly waiting).** In Vercel: **Add New… →
   Project** → Import `kolberg-landing`. Leave every setting as it is (it's
   detected as Next.js and needs no environment variables) → **Deploy**. Wait
   about 2–3 minutes for the confetti, then click the preview. The site is now
   live at `kolberg-landing-xxxx.vercel.app`. Celebrate this checkpoint.
4. **Tell Vercel about her domain (3 min).** Project → **Settings → Domains** →
   type `her-domain.com` → **Add**. Accept the suggestion to also add `www`
   and redirect it to the main domain. Vercel shows "Invalid Configuration" and
   lists the records it needs. *That's expected.* Keep this tab open.
5. **Open Squarespace DNS in a second tab (3 min).** account.squarespace.com →
   **Domains** → click the domain → **DNS** (or **DNS Settings**).
6. **Look before deleting (3 min).** Read the records out loud together:
   - A **Squarespace Defaults** preset (A records to `198.185.159.x` /
     `198.49.23.x` and a `www` CNAME to `ext-cust.squarespace.com`): this is the
     part we replace. Delete the preset (trash icon) or those individual
     records.
   - Anything that mentions **MX**, **Google Workspace**, **Microsoft**, `spf`
     or `_domainkey`: **this is her email. Don't touch it.**
   - Take a screenshot of the page before changing anything, so it can be
     restored.
7. **Add the two Vercel records (5 min).** Under Custom Records → **Add
   record**:
   - Type **A**, Host **@**, Data = the IP Vercel shows (e.g. `216.198.79.1`
     or `76.76.21.21`).
   - Type **CNAME**, Host **www**, Data = the value Vercel shows for `www`
     (e.g. `cname.vercel-dns.com` or a `…vercel-dns-0xx.com` value).
   - If Vercel also asks for a **TXT** record named `_vercel` (it does this when
     the domain was used in another Vercel account), add it exactly as shown.
   Save each one.
8. **Wait for the green checkmarks (5–30 min).** Back in Vercel → Domains, click
   **Refresh**. Usually both turn green within minutes. Vercel then issues the
   security certificate (the padlock) on its own. If it's still red after
   30 minutes, end the call and check again later. DNS changes can take up to
   48 hours to reach everyone, and nothing needs redoing.
9. **Test together (3 min).** Open `https://her-domain.com` and
   `https://www.her-domain.com` on her computer *and* her phone, with Wi-Fi off
   on the phone (that uses a different DNS server). Both should show the site
   with a padlock, and `www` should redirect.
10. **Show how updates go live (5 min).** Explain: any change she saves in the
    editor (README step 5) appears on her domain automatically in a couple of
    minutes. In Vercel → **Deployments**, each saved change shows up as a new
    row. Nothing else to do.
11. **Wrap-up checklist (5 min).** Go through "What Allison owns" below and tick
    each item while she's on screen.

Troubleshooting crib:
- *"Invalid Configuration" persists*: recheck for typos (Host `@` vs blank, a
  trailing dot in the CNAME, a leftover Squarespace A record still on `@`).
  Two A records on `@` will make the site work only some of the time.
- *Squarespace won't let her delete a default record*: delete the whole
  "Squarespace Defaults" preset instead.
- *Site works on the computer but not the phone*: the phone has an old copy of
  the DNS. Wait, or switch the phone between Wi-Fi and mobile data.
- *Email stopped working*: restore the MX/email records from the screenshot
  taken in step 6.

## What Allison owns (handover checklist)

| Account / asset | Why it matters | Status / action |
| --- | --- | --- |
| **Domain** at Squarespace Domains | Her address. If it lapses, the site and email go dark. | Has it. Turn on **auto-renew**, check the card on file and the contact email, and turn on 2FA on the Squarespace login. |
| **GitHub account** | Stores the website's files and history | Has it. Turn on 2FA. |
| **GitHub repository** `kolberg-landing` | The website itself | Transferred to her before the call. CodeYam stays as a collaborator for support. |
| **Vercel account** (signed in with GitHub) | Hosts the live site and issues the padlock certificate | Created on the call. Plan: Pro for commercial use (decide beforehand). Billing on her card. |
| **Claude account** | The AI assistant in the editor (per README) | Create when she first edits, if not already. Free tier to start. |
| **GitHub Codespaces allowance** | The browser-based editor | Comes with her GitHub account. Free monthly hours. Nothing to set up. |
| **Business email on the domain** (if any, e.g. Google Workspace) | Must keep working after the DNS change | No change, but confirm its records survived step 6. |
| **Password manager / recovery codes** | So she never gets locked out | Save the recovery codes for GitHub, Vercel and Squarespace somewhere she controls. |

Not needed: a Squarespace website plan, a separate hosting account, any
database, or any environment variables. The site is fully static.

## Implementation

### 1. Client-facing guide in the repo

**New file**: `DOMAIN_SETUP.md`

Write the "Call script", troubleshooting crib and "What Allison owns" table
above in the README's plain-English voice. Use placeholders (`your-domain.com`,
`your GitHub username`) where values aren't known yet. Leave out the "Before
the call (you)" internal notes and the Vercel-pricing discussion that's meant
for us.

### 2. README: ownership section and updated badge

**File**: `README.md`

- Add a short **"Accounts you own"** section after "Before you start". It holds
  the owner table in condensed form and links to `DOMAIN_SETUP.md`.
- After the transfer, change the Codespaces badge link from
  `codespaces.new/Dani-CodeYam/kolberg-landing` to her username. The README's
  developer notes already call out this step.
- In step 5 ("Save and publish"), replace "if the site is set up to publish
  automatically. Check with us" with a definite statement: saved changes appear
  at her domain within a few minutes.
- In "Deploying to Vercel" (developer section), add one line: the custom domain
  is configured in Vercel → Settings → Domains, and DNS lives at Squarespace.

### 3. Real domain in page metadata

**File**: `app/layout.tsx`

Add `metadataBase: new URL('https://<her-domain>')` and
`alternates: { canonical: '/' }` to the existing `metadata` export, so link
previews and search engines use the custom domain instead of the
`.vercel.app` address. The domain name is needed at execution. If it isn't
known yet, ask for it rather than guessing.

## Reused existing code

- `RootLayout` / `metadata` in `app/layout.tsx` (glossary entry: `RootLayout`):
  extended, not replaced.
- `README.md` "For developers → Deploying to Vercel" already documents that the
  build needs no environment variables and that `postinstall` skips Playwright
  on Vercel, so the Vercel import in step 3 works with default settings.
- `scripts/build-app.mjs` already makes `npm run build` safe on a clean
  checkout, so no build changes are needed for Vercel.

## Scenarios to Demonstrate

- Existing "Root Layout - Manrope Shell" scenario still renders identically
  after the metadata change (metadata isn't visible on the page).
- README renders with the new "Accounts you own" section and a badge pointing
  at Allison's repository.
- `DOMAIN_SETUP.md` reads end-to-end as a script a non-technical owner could
  follow alone if the call is cut short.