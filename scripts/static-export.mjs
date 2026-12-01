// The GitHub Pages build (`npm run build:pages` sets STATIC_EXPORT=1).
//
// Shared by scripts/build-app.mjs (which parks the dev-only routes) and
// next.config.ts (which switches Next.js to a static export), so the two can
// never disagree about whether this is a Pages build. Plain JS with no
// dependencies: build-app.mjs runs under bare node, before anything compiles.

import { join } from "node:path";

// Dev-only server routes a static export cannot build: the revalidate API,
// the scenario previews and the isolation layout. Visitors never use them.
export const STATIC_EXPORT_DIRS = ["app/api", "app/scenario", "app/codeyam-isolate"];

/**
 * True only for the GitHub Pages build.
 * @param {Record<string, string | undefined>} env
 */
export function isStaticExport(env) {
  return env.STATIC_EXPORT === "1";
}

/**
 * Absolute paths of the dev-only route directories to park for a Pages build.
 * Empty for every other build; directories missing on disk are skipped.
 * @param {{ projectRoot: string, env: Record<string, string | undefined>, exists: (path: string) => boolean }} options
 * @returns {string[]}
 */
export function staticExportDirs({ projectRoot, env, exists }) {
  if (!isStaticExport(env)) return [];
  return STATIC_EXPORT_DIRS.map((dir) => join(projectRoot, dir)).filter((abs) => exists(abs));
}

/**
 * The Next.js config fields that turn a build into a static export, or an
 * empty object when this is not a Pages build.
 * @param {Record<string, string | undefined>} env
 */
export function staticExportConfig(env) {
  if (!isStaticExport(env)) return {};
  return {
    output: /** @type {const} */ ("export"),
    images: { unoptimized: true },
    trailingSlash: true,
  };
}
