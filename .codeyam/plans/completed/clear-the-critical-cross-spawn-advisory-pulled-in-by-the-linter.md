---
title: "Clear the critical cross-spawn advisory pulled in by the linter"
mode: backend
createdAt: "2026-12-02T01:53:38Z"
source: proposed-plan
---

## Root cause
The linter (eslint 9.39.5) depends on cross-spawn 7.0.6, which has a critical Windows-only command-injection advisory (GHSA-ghv9-86vm-4v8m). It is a dev-only dependency, so the production audit is clean. But the full npm audit keeps reporting one critical issue, and two sessions have noted it and set it aside.

## Evidence
- fnd-0e532b146337, fnd-1050135a057b
- package-lock.json:3280 (`node_modules/cross-spawn` resolved at 7.0.6)
- package.json:27 (`"eslint": "^9"`, the package that pulls it in)

## Smallest fix
Add an `overrides` entry for `cross-spawn` (>=7.0.7) in package.json, or bump eslint to a release that depends on a fixed cross-spawn. Then regenerate package-lock.json and confirm `npm audit` shows 0 critical issues and lint still runs.

## Implementation
Researched 2026-12-02: cross-spawn 7.1.0–7.1.2 are published and fall outside the advisory range (7.0.0–7.0.6). eslint 9 declares `cross-spawn: ^7.0.6` (package-lock.json:3779), so 7.1.2 already satisfies it. No override and no eslint upgrade are needed.

1. Run `npm update cross-spawn`, which moves the `node_modules/cross-spawn` entry in `package-lock.json` from 7.0.6 to 7.1.2. `package.json` is unchanged.
2. Verify: `npm audit` reports 0 vulnerabilities; `npm run lint` and the static-export build still succeed; the full test suite still passes.

No application source, tests or scenarios change. Nothing on the published site changes.

## Cost of leaving it
Low real risk (Windows-only, dev-only), but every security scan keeps a standing critical issue, which trains readers to ignore the audit output.