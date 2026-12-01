---
title: "ne -- Inquiry page with an on-brand multi-step intake form that submits to Allison's Google Form"
mode: ui
createdAt: "2026-11-30T19:47:40Z"
prefix: "ne"
source: manual
dependsOn: ["ne--host-the-kla-site-on-github-pages-at-kolberglegal-com-replacing-the-vercel-plan"]
---

## Summary

Add an `/inquiry` page with an on-brand, multi-step intake form, and point the site's "Let's talk" calls to action at it. Today the closing CTA in `components/landing/Contact.tsx` opens an email to `info@kolberglegal.com`, and the header's "Let's talk" button jumps to that section. The form asks the questions in Allison's Google Form, "Informational Intake Form for KLA" (owned by `allison@kolberglegal.com`, form id `1aLcCoA1LXIlEkaGPqAzvC3PoVdNieQ4MNZfXjocHIGQ`). It submits each answer to that Google Form, so inquiries land in her Google Forms responses and linked Sheet with no change to her workflow, while visitors stay inside the KLA site's design.

This plan is blocked on Allison's OK to publish the Google Form. Submissions only work once it's published, and the published form's response URL is only issued at publish time. The page can be built and demonstrated before then with the submit step mocked.

## Key Decisions

- **A native form, not an embedded iframe.** An iframe brings Google's styling into a carefully branded site, needs a fixed height (an inner scrollbar or dead space), and shows all 18 questions at once. A native form matches the site and can show only the questions that apply.
- **Submit to the Google Form's `formResponse` endpoint.** POST `FormData` to `https://docs.google.com/forms/d/e/<published-id>/formResponse` with `mode: 'no-cors'`. The response is opaque, so treat a resolved request as success and a network error as failure, with an error message that gives the `info@kolberglegal.com` fallback. This keeps the site fully static, which the GitHub Pages plan requires, and keeps responses in Allison's Google account. Considered: storing responses in the repo's own Prisma database plus email alerts. It's more control, but it needs a server and an email service, which conflicts with static hosting.
- **Entry IDs live in one mapping module, re-read at execution.** The IDs below were read on Nov 30 from the form's prefill page (`window.FB_PUBLIC_LOAD_DATA_`). Allison may add questions (an adverse parties question, a notice acknowledgment) before publishing, so re-read them at execution and update the one module. The published `d/e/...` id is a separate value, copied from "Copy responder link" after publishing.
- **Questions appear only when they apply.** Step 1 always shows the notice and the general questions. "If referred, who referred you?" appears only when "Referral" is chosen. The "For Prospective Clients" step appears only for "Prospective client". The entity questions appear only when the client is "Entity". The other answers are simply not sent.
- **The notice stays first and readable**, in the site's typography (not a tiny disclaimer). If Allison adds the acknowledgment checkbox to the Google Form, mirror it here as required.
- **On `/inquiry`, the header links back to the home page.** `SiteHeader` uses in-page anchors (`#about`, `#contact`), which only work on the home page. On `/inquiry`, render the header with home-relative links (`/#about`), or a slim variant with just the logo and "Back to site".
- **Keep the email path.** The closing section's primary button becomes "Start an inquiry" → `/inquiry`, with a smaller "or email info@kolberglegal.com" link below it.

## Google Form entry IDs (read Nov 30)

| Question | Entry | Type |
| --- | --- | --- |
| Name (required) | 663091075 | short |
| Email Address (required) | 1403665312 | short |
| Phone Number | 1945123727 | short |
| Company Legal Name | 828134714 | short |
| Entities Affiliated with the Company (if any) | 508675649 | paragraph |
| How did you find us? | 1550683004 | choice: Website, Networking event, LinkedIn, Referral, Other (`__other_option__` + `entry.1550683004.other_option_response`) |
| If referred, who referred you? | 1243921405 | short |
| Are you a current, prospective, or past client? | 229473780 | choice: Current client, Prospective client, Past client |
| Please provide a brief description of your matter. | 727120687 | paragraph |
| Full legal name and all former, maiden, alias, and DBA names | 1682553505 | paragraph |
| Mailing address | 2031147734 | paragraph |
| Is the client an individual, entity, or fiduciary? | 946566813 | choice: Individual, Entity, Fiduciary: estate, Fiduciary: trust, Fiduciary: guardian |
| If the client is a trust, please state the beneficiary. | 1773433645 | short |
| If the client is an organization, please provide the contact person and your role. | 970096033 | paragraph |
| List any parent companies, subsidiaries, and affiliates | 833232695 | paragraph |
| List any officers, directors, and managers (if known) | 270758578 | paragraph |
| Owners with 10% or greater interest in the Company (if any) | 299910553 | paragraph |
| Predecessor and successor entities, and former names | 160332503 | paragraph |

## Implementation

### 1. Question model and submission payload

**New file**: `lib/landing/inquiry.ts` (new)

The question list, with ids from the table, labels, types, choices, required flags and visibility rules. It exports `visibleQuestions(answers)` and `buildFormResponse(answers): URLSearchParams`, which maps answers to `entry.<id>` keys, handles "Other" text, and drops answers to hidden questions. The `formResponse` URL is a single constant, filled in after publishing. Pure functions, so they're unit-testable.

**New file**: `lib/landing/inquiry.test.ts` (new). Tests for visibility rules, the payload mapping (including Other text and hidden questions being dropped), and required-field validation, following the existing `lib/landing/*.test.ts` style.

### 2. The form component

**New file**: `components/landing/inquiry/InquiryForm.tsx` (new)

A client component with a small step flow:
1. Notice and general questions
2. Prospective client questions, when they apply
3. Entity questions, when they apply
4. Review and submit

It has inline validation (required fields, email format), a progress indicator, Back and Continue buttons using the existing `.btn` styles, a submitting state, and a thank-you screen that repeats the firm's confirmation text ("Thank you for your inquiry. The Firm will conduct a preliminary review... within two business days of receipt..."). Add a reminder above the matter description not to include confidential details. Styles go in `app/globals.css` using the existing tokens (`--cream`, `--navy`, `--coral`, `--line`, `--heading`, `--serif`).

### 3. The page

**New file**: `app/inquiry/page.tsx` (new). The page title and metadata ("Start an inquiry | Kolberg Law & Advisory"), the header in its home-linking form, an intro with `Eyebrow` and `SectionTitle`, then `InquiryForm`, then `SiteFooter`. Fully static, so it's compatible with `output: 'export'`.

### 4. Calls to action

**File**: `components/landing/Contact.tsx`. The primary button becomes "Start an inquiry" → `/inquiry`, with the mailto link kept as a smaller secondary line.

**File**: `components/landing/SiteHeader.tsx`. Point the header's "Let's talk" button at `/inquiry`, and make the nav links home-relative when rendered off the home page.

## Reused existing code

- `Button` from `components/landing/ui/Button.tsx` (glossary entry: `Button`), `Eyebrow` (`components/landing/ui/Eyebrow.tsx`), `SectionTitle` (`components/landing/ui/SectionTitle.tsx`), `Monogram` (`components/landing/ui/Monogram.tsx`)
- `SiteHeader` (`components/landing/SiteHeader.tsx`) and `SiteFooter` (`components/landing/SiteFooter.tsx`) for page chrome; `Contact` (`components/landing/Contact.tsx`) for the CTA change
- `navLinkProps` and `isScrollableAnchor` in `lib/landing/nav.ts`, the existing helpers for anchor links, extended for home-relative links off the home page
- Design tokens and `.btn` / `.btn-coral` styles in `app/globals.css`
- Existing-implementation survey: no form, inquiry route or submission helper exists in the repo today (the only contact path is the mailto link), so nothing equivalent is being duplicated.

## Scenarios to Demonstrate

- A current client: the short path (general questions only), then submit, then thank-you
- A prospective individual client who chose Referral: the referral box and the prospective client step appear, and the entity step stays hidden
- A prospective entity client: all steps appear, with Review showing every answer
- Validation: an empty Name and an invalid email show inline errors and block Continue
- Submit failure (network error): an error message with the `info@kolberglegal.com` fallback, with answers kept
- Mobile width (375px): steps, buttons and the notice read comfortably
- The home page closing section shows "Start an inquiry" plus the email link, and the header's "Let's talk" goes to `/inquiry`