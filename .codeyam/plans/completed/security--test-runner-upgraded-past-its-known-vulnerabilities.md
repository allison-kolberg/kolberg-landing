---
title: "security -- Test runner upgraded past its known vulnerabilities"
mode: backend
createdAt: "2026-12-01T02:39:58Z"
prefix: "security"
source: codeyam-audit-security
---

## Summary

Upgrade the test runner (vitest) from 3.x to the current patched major so the project no longer carries its known advisories.

**Severity: Low** (from the 2026-12-01 security review). vitest 3, @vitest/mocker and tinypool carry advisories rated critical upstream (path traversal and code injection through mock registration; prototype pollution leading to code execution in worker options). They are dev-only: none of it ships in the published GitHub Pages site, and it is reachable only while a test process runs on a developer machine or in the editor container. Hence Low here, not Critical.

## Key Decisions

- Upgrade to the version `npm audit` names as the fix (vitest 5.x at review time; take the latest patched release when the plan runs).
- Keep the existing runner command in `.codeyam/editor.json` (`npx vitest run --reporter=json --outputFile=...`) working. The JSON reporter output is what the editor's test cache parses, so check its shape still matches after the upgrade.
- No change to test content unless the new major requires it.

## Implementation

1. Bump `vitest` in `package.json` devDependencies and refresh `package-lock.json`.
2. Read the vitest migration notes for each skipped major (3→4→5) and update `vitest.config.ts` for any renamed or removed options.
3. Run the full suite through the editor's configured runner. All 53 current tests must pass.
4. Confirm `npm audit` no longer lists vitest, @vitest/mocker or tinypool.

## Reused existing code

- `vitest.config.ts`, the existing tests (`scripts/static-export.test.ts` and the component tests), and the runner configuration in `.codeyam/editor.json`.

## Scenarios to Demonstrate

None visual. The demonstration is the full test suite passing on the new version, plus a clean `npm audit` for the test-runner packages.