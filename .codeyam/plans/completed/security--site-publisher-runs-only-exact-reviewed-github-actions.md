---
title: "security -- Site publisher runs only exact, reviewed GitHub Actions"
mode: backend
createdAt: "2026-12-01T02:39:58Z"
prefix: "security"
source: codeyam-audit-security
---

## Summary

Pin every GitHub Action in the publishing workflow to an exact commit, so the job that puts kolberglegal.com online only ever runs reviewed code.

**Severity: Low** (from the 2026-12-01 security review). `.github/workflows/pages.yml` uses `actions/checkout@v4`, `actions/setup-node@v4`, `actions/upload-pages-artifact@v3` and `actions/deploy-pages@v4`. These are GitHub's own actions, so the chance of a version tag being moved maliciously is low. But if one were, the moved code would run in the job that publishes the live site (supply chain; integrity of the published site).

## Key Decisions

- Pin each `uses:` to the full 40-character commit SHA of the current release, with the version as a trailing comment (`# v4.2.2`), so the file stays readable.
- Add `.github/dependabot.yml` with a `github-actions` ecosystem entry (weekly), so the pinned SHAs get update PRs instead of going stale.
- Keep the trigger (`workflow_dispatch` only until launch day) and the permissions block exactly as they are.

## Implementation

1. For each action, look up the commit SHA of its latest release tag (for example `gh api repos/actions/checkout/git/ref/tags/v4.2.2`; dereference annotated tags to the commit).
2. Replace the four `uses:` lines with `owner/action@<sha> # vX.Y.Z`.
3. Add `.github/dependabot.yml` covering `github-actions` (and optionally `npm`).
4. Validate the workflow syntax (`actionlint` if installed; otherwise check the Actions tab after pushing) and run the workflow once by hand once Pages is switched on.

## Reused existing code

- `.github/workflows/pages.yml` from the GitHub Pages hosting feature. Only the `uses:` lines change.

## Scenarios to Demonstrate

None visual. Evidence: the workflow file shows SHA pins, the next manual run of "Deploy to GitHub Pages" succeeds, and Dependabot shows the actions ecosystem in the repository's Insights → Dependency graph → Dependabot tab.