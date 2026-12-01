---
title: "security -- kolberglegal.com locked to the firm's GitHub account"
mode: backend
createdAt: "2026-12-01T03:15:27Z"
prefix: "security"
source: codeyam-audit-security
---

## Summary

Make the go-live guide (`DOMAIN_SETUP.md`) a **handover-first** runbook for the go-live meeting with Allison: the repository moves from nseldeib to Allison's GitHub account first, and only then is kolberglegal.com pointed at GitHub Pages and verified, all under her account. This way the domain is set up once, in the firm's name, and kolberglegal.com is locked to the account that owns the site.

**Severity: Medium** (from the 2026-12-01 security review, re-scoped 2026-12-01). The review flagged that an unclaimed custom domain can be taken over by another GitHub account. On re-reading, `DOMAIN_SETUP.md` step 4 **already** includes the account-level verification TXT record (`_github-pages-challenge-<owner>`), so the original finding was overstated. The real remaining risk is the **transfer**: verification is per account, and the guide's `<owner>` placeholders, closing note and README links all assume the current owner. Going live under one account and moving later would leave a window where the `www` record and verification point at the wrong account. The user chose (2026-12-01) to transfer to Allison **before** going live.

## Key Decisions

- **Order on the day: transfer → enable Pages → verify domain → DNS → HTTPS → checks.** Doing it once, under Allison's account, avoids redoing DNS and verification and avoids a takeover window.
- **Documentation and links only.** The transfer, Pages settings, verification and DNS edits happen in GitHub and Squarespace, by the account owners, in the meeting. No application code changes.
- **Allison's GitHub username may not be known when this plan runs.** Write the guide to work with it unknown ("your GitHub username"), and update owner-specific links (README Codespaces button and clone URL) only if the username is known at execution. Otherwise leave them, since GitHub redirects the old repository URLs after a transfer, and list them in the guide's after-the-move checklist.
- Keep the guide's plain, click-by-click style, naming each site, screen and button.

## Implementation

1. **New "Before the meeting" section** at the top of `DOMAIN_SETUP.md`: Allison has a GitHub account with two-factor authentication and knows her username; she can sign in to Squarespace (Domains) and Google Workspace; someone has a screenshot of the current DNS page; a decision on whether the inquiry form's Google Form is ready to publish (not needed to go live).
2. **New step 0, "Move the project to your GitHub account"**, done by the current owner (Nadia): repository **Settings → General → Danger Zone → Transfer ownership** → enter Allison's username → Allison accepts from the email GitHub sends. Then Allison: **Settings → Collaborators** → re-invite Nadia and Dani with **Write** access if they are not already listed (confirm against GitHub's docs at execution which collaborators survive a user-to-user transfer).
3. **New step, "Switch on GitHub Pages"**, under Allison's account: repository **Settings → Pages → Build and deployment → Source: GitHub Actions**; then **Actions → Deploy to GitHub Pages → Run workflow**, and confirm it finishes green before touching DNS.
4. **Rework steps 1 and 4** so `<owner>` reads as "your GitHub username" (the account that now owns the repository), with the verification TXT done under Allison's account, before the DNS change.
5. **Replace the closing "If the repository moves" note** with a short "If it ever moves again" checklist: verify the domain in the new account **before** transferring, update the `www` CNAME to `<new-owner>.github.io`, re-save the custom domain in **Settings → Pages**, then remove the old account's verification.
6. **Troubleshooting:** add "GitHub says the domain is already taken or verified elsewhere" → check the old account's **Settings → Pages → Verified domains** and remove it there.
7. **README:** if Allison's username is known, repoint the Codespaces button and the clone URL (`README.md` lines 12 and 205) from `nseldeib` to her account. Otherwise leave them and note it in the guide's after-the-move checklist.

## Reused existing code

- `DOMAIN_SETUP.md` (steps 1–7, troubleshooting, "Accounts you own") and the README hosting section, both from the GitHub Pages hosting feature. The DNS record table and the existing verification TXT row stay as they are.

## Scenarios to Demonstrate

None visual. Evidence: `DOMAIN_SETUP.md` reads top to bottom in handover-first order (before the meeting → transfer → Pages on → verify → DNS → HTTPS → checks), with no step that assumes nseldeib owns the repository.