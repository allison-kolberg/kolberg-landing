---
title: "security -- kolberglegal.com locked to the firm's GitHub account"
mode: backend
createdAt: "2026-12-01T03:15:27Z"
prefix: "security"
source: codeyam-audit-security
---

## Summary

Add a domain-verification step to the go-live guide (`DOMAIN_SETUP.md`), so kolberglegal.com can only ever be used by the firm's own GitHub account.

**Severity: Medium** (from the 2026-12-01 security review). Once kolberglegal.com's DNS points at GitHub Pages, any gap in which no repository claims the domain (Pages switched off, the repository renamed, deleted or transferred) lets another GitHub account attach the domain to its own Pages site and serve content on the firm's address. The planned transfer of the repository to Allison makes such a gap more likely. Verifying the domain at the account or organisation level closes it. The precondition is unusual, which is why this is Medium and not High; the impact is impersonation of a law firm on its own domain.

## Key Decisions

- This is a documentation change: the verification itself happens in GitHub and Squarespace, by the account owner, at go-live.
- Verify at the level that owns the repository: the personal account (currently nseldeib) or, after the transfer, Allison's account or organisation. The guide says to redo it after any transfer.
- Write it in the same plain, click-by-click style as the rest of `DOMAIN_SETUP.md`, naming each screen and button.

## Implementation

1. Add a new step to `DOMAIN_SETUP.md` **before** the step that changes DNS records at Squarespace: "Lock the domain to your GitHub account".
   - In GitHub: profile picture → **Settings** → **Pages** (under "Code, planning, and automation") → **Add a domain** → enter `kolberglegal.com` → GitHub shows a TXT record name and value.
   - In Squarespace: **Domains → kolberglegal.com → DNS** → add a **TXT** record with exactly that host and value, next to the existing email records. Nothing else changes.
   - Back in GitHub, click **Verify**. It can take up to 24 hours for the record to be seen.
2. Add a short "If the project moves to a new GitHub account" note: verify the domain in the new account before the old one is removed, then delete the old verification.
3. In the troubleshooting section, add: "GitHub says the domain is already taken" → it is verified by another account; check the verified domains list.
4. Add one line to the README's hosting section pointing at the new step.

## Reused existing code

- `DOMAIN_SETUP.md` and the README hosting section, both added by the GitHub Pages hosting feature.

## Scenarios to Demonstrate

None visual. Evidence: the guide contains the verification step before the DNS change, plus the transfer note.