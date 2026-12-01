---
title: "ne -- Site republishes automatically after every saved change"
mode: backend
createdAt: "2026-12-01T03:52:37Z"
prefix: "ne"
source: manual
---

## Summary

Switch on automatic publishing: every change saved to `main` rebuilds and republishes kolberglegal.com within a few minutes, as `DOMAIN_SETUP.md` step 7 already promises Allison.

Run this **after** the site is live under Allison's account (the go-live meeting). Until then the publishing workflow stays manual on purpose, so nothing is published by accident before the domain is ready.

## Key Decisions

- Add a `push` trigger on `main` to `.github/workflows/pages.yml` and keep `workflow_dispatch`, so it can still be run by hand.
- Only publish when site files change: add `paths-ignore` for `.codeyam/**`, `*.md` and `.devcontainer/**`, so editor bookkeeping and doc commits (including the many `[skip ci]` plan commits) do not republish needlessly. GitHub already skips `[skip ci]` commits for push triggers.
- Keep `concurrency: group: pages` with `cancel-in-progress: false`, so two quick saves publish in order and never cancel a deploy halfway.
- No change to permissions or build steps.

## Implementation

1. In `.github/workflows/pages.yml`, replace the commented-out `push` block in the header with a real trigger:
   ```yaml
   on:
     workflow_dispatch:
     push:
       branches: [main]
       paths-ignore:
         - '.codeyam/**'
         - '**/*.md'
         - '.devcontainer/**'
   ```
   Update the header comment to say publishing is automatic.
2. In `DOMAIN_SETUP.md` step 7 and the README's publishing section, say it is now on, and how to see a publish happening (repository **Actions** tab → "Deploy to GitHub Pages").
3. Push and confirm a run starts automatically and finishes green.

## Reused existing code

- `.github/workflows/pages.yml` from the GitHub Pages hosting feature. Only the `on:` block changes.

## Scenarios to Demonstrate

None visual. Evidence: a push touching site files starts "Deploy to GitHub Pages" on its own, and a push touching only `.codeyam/` does not.