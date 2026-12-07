---
title: "Make the linter run again"
mode: backend
createdAt: "2026-12-07T20:49:55Z"
source: proposed-plan
---

## Root cause
eslint.config.mjs imports `eslint-config-next/core-web-vitals` and `eslint-config-next/typescript` as flat-config modules (the eslint-config-next v16 layout), but package.json pins `eslint-config-next` ^15.3.3, which does not export those paths. ESLint fails at config load with ERR_MODULE_NOT_FOUND, so no file is ever linted.

## Evidence
fnd-1eb8fb124d6f, fnd-be8c11d4e4de. `eslint.config.mjs:2` imports `eslint-config-next/core-web-vitals`; `package.json:28` pins `"eslint-config-next": "^15.3.3"`. Re-ran `npm run lint` on a5331d1: same ERR_MODULE_NOT_FOUND.

## Smallest fix
Align the two: either bump `eslint-config-next` in package.json to the major matching the installed `next`, or rewrite eslint.config.mjs to the v15 FlatCompat form. Then fix or suppress whatever lint errors surface, and consider adding lint as a static check in .codeyam/editor.json.

## Cost of leaving it
Every change ships unlinted; hook-rule and accessibility mistakes that eslint-config-next catches go unnoticed, and each session spends time re-confirming the crash is pre-existing.