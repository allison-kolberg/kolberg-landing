---
title: "perf -- Let code checks skip when their files are unchanged"
mode: backend
createdAt: "2026-12-07T22:17:02Z"
prefix: "perf"
source: codeyam-audit-speed
---

## Summary

The project's three automatic code checks (`tsc`, `eslint`, `lockfile-sync`) declare no `inputs`, so the editor treats them as "always runs": they re-run at every gate instead of being credited as passing when the files they read have not changed. `codeyam-editor editor config-query` reports a `noInputs` advisory for all three, each with a suggested inputs list. This plan declares those inputs. Evidence (speed review 2026-12-07, `.codeyam/analysis/speed/2026-12-07.md`): `check-lockfile-sync` ran 58 times in 14 days (~1 s each); `tsc`/`eslint` are not timed separately. Estimated saving: under a minute per session (estimate, not measured). Tests owed per edit are unaffected (—).

## Key Decisions

- Use the advisory's suggested inputs as the starting point, then add every other file each check reads. A missing input makes a check skip when it should not have, which is worse than the current over-running. So `tsc` also needs `tsconfig.json` and `next-env.d.ts`, and `eslint` needs `eslint.config.mjs`, `package.json` and `tsconfig.json`, which its TypeScript rules read.
- Change the config through the editor's config commands where they exist. Only if no command covers `inputs`, edit `.codeyam/editor.json` with Edit.
- No source code or test changes.

## Implementation

### 1. Declare inputs on the three static checks

**File**: `.codeyam/editor.json`

- `tsc`: `inputs` = `**/*.ts`, `**/*.tsx`, `tsconfig.json`, `next-env.d.ts`, `package.json`
- `eslint`: `inputs` = `**/*.ts`, `**/*.tsx`, `**/*.mjs`, `**/*.js`, `eslint.config.mjs`, `package.json`, `tsconfig.json`
- `lockfile-sync`: `inputs` = `**/package.json`, `**/package-lock.json`

### 2. Verify

Run `codeyam-editor editor config-query --format json` and confirm the `noInputs` advisories are gone. Run each check once to confirm it still passes, then run again with no changes and confirm it is credited (skipped) rather than re-run.

## Reused existing code

- The `noInputs` advisory and its `suggestedInputs`, reported by `codeyam-editor editor config-query`

Done when `config-query` reports 0 `noInputs` advisories (currently 3).

## Scenarios to Demonstrate

- None. This is a configuration-only change with no visual effect.