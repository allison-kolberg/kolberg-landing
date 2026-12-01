---
title: "ne -- Inquiry page with an on-brand multi-step intake form that submits to Allison's Google Form"
mode: ui
createdAt: "2026-11-30T19:47:40Z"
prefix: "ne"
source: manual
dependsOn: ["ne--host-the-kla-site-on-github-pages-at-kolberglegal-com-replacing-the-vercel-plan"]
---

## Summary

Add an `/inquiry` page that embeds Allison's live Google Form, "Informational Intake Form for KLA", inside the site's design, and point every "Let's talk" call to action on the site at it. Inquiries land in her Google Forms responses and linked Sheet with no change to her workflow, and any edit she makes to the form shows up on the page automatically. Every email link on the site pre-fills the subject "Request for information about KLA".

Allison published the Google Form on Dec 1: responder link `https://forms.gle/ktt6DmYh7vxgn1nc6`, which resolves to published id `1FAIpQLSd-PgTjUBFI4ysSl5wHkK2wFf_Cc6W2Qtm7Zx2wdAmwYy3N-A`. The form needs no Google sign-in. The page embeds `https://docs.google.com/forms/d/e/1FAIpQLSd-PgTjUBFI4ysSl5wHkK2wFf_Cc6W2Qtm7Zx2wdAmwYy3N-A/viewform?embedded=true`.

**Revised during the build (Dec 1, at the user's request):** the plan first called for a native multi-step form that posted to the Google Form. A prototype of it was built, then replaced with an embed of the live form, because the user wants the page to show her actual form. The plan's title keeps its original wording.

## Key Decisions

- **Embed the live Google Form (user's choice, Dec 1).** The page shows Allison's actual form in an iframe inside a white card on the site's dark-to-cream page band. Google's styling comes with it and all questions show at once (Google Forms applies its own section rules). In exchange, any edit she makes to the form appears with no site change, and responses stay in her Google account. The site stays fully static, which GitHub Pages requires.
- **A fixed frame height sized to the form.** Google's embed can't report its height to the page, so the frame is sized to show the whole form without an inner scrollbar: 3600px on desktop, 4900px on phones. If Allison adds or removes questions, adjust these in `app/globals.css`.
- **A fallback under the form.** "Trouble seeing the form? Open it in a new tab" (the `forms.gle` link) "or email info@kolberglegal.com".
- **On `/inquiry`, the header and footer link back to the home page.** They use in-page anchors (`#about`), which only work on the home page, so off the home page they become `/#about` and the logo links to `/`.
- **Every "Let's talk" goes to `/inquiry`:** the header and mobile-menu buttons, the hero, "Let's start a conversation", the middle "Let's talk", the closing section (now "Start an inquiry", with "or email info@kolberglegal.com" below it) and the footer's Let's talk link.
- **Email links pre-fill a subject.** Every `mailto:` on the site uses `?subject=Request for information about KLA`, from one shared constant.

## The live form's questions (read Dec 1 from the published form, for reference)

The embed shows these as Google renders them; the site doesn't need the entry ids any more. In form order. Since Nov 30 Allison removed Phone Number and three entity questions (officers/directors, 10% owners, predecessor entities), made the matter description required and moved it up, and shortened the organization question to "your role". No acknowledgment checkbox was added; the notice is text only.

| Question | Entry | Type |
| --- | --- | --- |
| Name (required) | 663091075 | short |
| Email Address (required) | 1403665312 | short |
| Please provide a brief description of your matter. (required) | 727120687 | paragraph |
| Company Legal Name | 828134714 | short |
| Entities Affiliated with the Company (if any). Help text: "Please list all affiliated entities to ensure a complete conflicts screening." | 508675649 | paragraph |
| How did you find us? | 1550683004 | choice: Website, Networking event, LinkedIn, Referral, Other (`__other_option__` + `entry.1550683004.other_option_response`) |
| If referred, who referred you? | 1243921405 | short |
| Are you a current, prospective, or past client? | 229473780 | choice: Current client, Prospective client, Past client |
| *Section: For Prospective Clients* | | |
| Full legal name and all former, maiden, alias, and DBA names | 1682553505 | paragraph |
| Mailing address | 2031147734 | paragraph |
| Is the client an individual, entity, or fiduciary? | 946566813 | choice: Individual, Entity, Fiduciary: estate, Fiduciary: trust, Fiduciary: guardian |
| If the client is a trust, please state the beneficiary. | 1773433645 | short |
| If the client is an organization, please provide your role. | 970096033 | short |
| *Section: For Prospective Clients who are Entities* | | |
| List any parent companies, subsidiaries, and affiliates | 833232695 | paragraph |

## Implementation

### 1. Form links and email link

**New file**: `lib/landing/inquiry.ts` (new). Constants only: the live form's share link and embed URL, the firm's email, the subject line, and the `mailto:` link built from them.

**File**: `lib/landing/nav.ts`. Adds `INQUIRY_HREF` (`/inquiry`) and `homeHref(href, onHome)`, which turns `#about` into `/#about` off the home page. Tests go in the existing `lib/landing/nav.test.ts` (`homeHref`), plus a test for the `mailto:` link (subject encoded, address right).

### 2. The embed

**New file**: `components/landing/inquiry/InquiryEmbed.tsx` (new). The iframe (titled for screen readers, lazy-loaded) in a white card, with the new-tab and email fallback line under it. Styles in `app/globals.css`.

### 3. The page

**New file**: `app/inquiry/page.tsx` (new). The page title and metadata ("Start an inquiry | Kolberg Law & Advisory"), the header and footer in their home-linking form (`onHome={false}`), an intro with `Eyebrow` ("Let's talk") and `SectionTitle` ("Tell us a little about what you're looking for."), then `InquiryEmbed`. Fully static, so it's compatible with `output: 'export'`.

### 4. Calls to action and email links

- `SiteHeader`, `SiteFooter` / `FooterTop`, `BrandLink`: an `onHome` prop (default true) or `href` prop for the home-linking form.
- `/inquiry` for "Let's talk" everywhere: `SiteHeader`, `MobileMenuFoot`, `HeroText`, `DifferenceHead`, `PositionColumns`, `Contact` ("Start an inquiry", plus "or email …"), `FooterContactColumn`.
- `INQUIRY_MAILTO` in `Contact`, `InquiryEmbed` and `SocialLinks`.

## Reused existing code

- `Button` from `components/landing/ui/Button.tsx` (glossary entry: `Button`), `Eyebrow` (`components/landing/ui/Eyebrow.tsx`), `SectionTitle` (`components/landing/ui/SectionTitle.tsx`), `Monogram` (`components/landing/ui/Monogram.tsx`)
- `SiteHeader` (`components/landing/SiteHeader.tsx`) and `SiteFooter` (`components/landing/SiteFooter.tsx`) for page chrome; `Contact` (`components/landing/Contact.tsx`) for the CTA change
- `lib/landing/nav.ts`, the existing home for link helpers, extended with `INQUIRY_HREF` and `homeHref`
- `LandingMain` for the page's `<main>`; design tokens and `.btn` styles in `app/globals.css`
- Existing-implementation survey: no form, inquiry route or embed exists in the repo today (the only contact path was the mailto link), so nothing equivalent is being duplicated.

## Scenarios to Demonstrate

- The `/inquiry` page: the heading, then Allison's live form shown whole, with the fallback line under it (Desktop and Mobile)
- Clicking "Start an inquiry" on the home page lands on `/inquiry`
- The home page closing section shows "Start an inquiry" plus the email link with its pre-filled subject