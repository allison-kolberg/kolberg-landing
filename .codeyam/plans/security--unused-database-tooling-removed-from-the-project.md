---
title: "security -- Unused database tooling removed from the project"
mode: backend
createdAt: "2026-12-01T02:39:58Z"
prefix: "security"
source: codeyam-audit-security
---

## Summary

Remove the unused database tooling (Prisma, better-sqlite3 and the SQLite scaffold) so the project stops carrying a vulnerable library it never uses.

**Severity: Low** (from the 2026-12-01 security review). `prisma` / `@prisma/config` depend on a vulnerable version of `effect` (regular-expression denial of service). No page imports the database. `app/lib/prisma.ts` is referenced by nothing in `app/` or `components/`, and the site is published as static files. Exposure is limited to running the Prisma CLI on a developer machine, so the impact is availability only, locally.

## Key Decisions

- **Remove rather than upgrade.** `npm audit`'s suggested "fix" is a downgrade to Prisma 6.12, and the site has no data model. Removal leaves less to maintain.
- **Guard the editor's capture pipeline first.** The project was scaffolded as "Next.js + Prisma + SQLite", and the CodeYam editor's capture sandbox (`.codeyam/tmp/db-sandbox/capture.db`) and stack config reference a database. Before deleting anything, confirm with `codeyam-editor editor config-show` / `stack.json` what the editor expects. If the editor needs a DB adapter, switch the stack declaration to a no-database static-site profile as part of this plan, or fall back to keeping Prisma and upgrading it once a release with a patched `effect` exists.
- The queued inquiry-page plan submits to a Google Form and needs no database, so it does not block this.

## Implementation

1. Confirm nothing imports `app/lib/prisma.ts`, `app/lib/loadEnv.ts` or `@prisma/client` (grep `app/`, `components/`, `lib/`, `scripts/`).
2. Remove the dependencies `prisma`, `@prisma/client`, `@prisma/adapter-better-sqlite3`, `better-sqlite3` and `@types/better-sqlite3`.
3. Remove the `db:*` scripts and change `build` from `prisma generate && node scripts/build-app.mjs` to `node scripts/build-app.mjs`.
4. Delete `prisma/`, `prisma.config.ts` and `app/lib/prisma.ts` (plus `app/lib/loadEnv.ts` if it is only used by Prisma), and drop `serverExternalPackages: ['better-sqlite3']` from `next.config.ts`.
5. Update `.env` (drop `DATABASE_URL` or the whole file) and the docs that describe the database (`DATABASE.md`, the README's database section). Mark `AUTH_PATTERNS.md` / `AUTH_UPGRADE.md` as not applicable, or remove them if they only cover the database scaffold.
6. Update the CodeYam stack declaration if step 0 showed it depends on the database.
7. Run `npm run build`, `npm run build:pages`, the full test suite and a scenario recapture. Every screenshot must be unchanged.

## Reused existing code

- `scripts/build-app.mjs` and `scripts/static-export.mjs` stay as they are. Only the `prisma generate` prefix goes.

## Scenarios to Demonstrate

No visual change. Every existing scenario recaptures pixel-identical, and `npm audit` no longer lists `prisma`, `@prisma/config` or `effect`.