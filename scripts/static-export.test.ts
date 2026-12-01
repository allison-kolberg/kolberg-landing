import { describe, it, expect } from "vitest";
import { join } from "node:path";
import {
  STATIC_EXPORT_DIRS,
  isStaticExport,
  staticExportConfig,
  staticExportDirs,
} from "./static-export.mjs";

const ROOT = "/project";
const everything = () => true;

describe("isStaticExport", () => {
  // The Pages build sets STATIC_EXPORT=1, which must switch the static export on
  it("is true when STATIC_EXPORT is 1", () => {
    expect(isStaticExport({ STATIC_EXPORT: "1" })).toBe(true);
  });
  // An ordinary build, the dev server and the editor never set the flag
  it("is false when STATIC_EXPORT is unset", () => {
    expect(isStaticExport({})).toBe(false);
  });
  // Only the exact value 1 counts, so a stray value cannot break the dev server
  it("is false for any other value", () => {
    expect(isStaticExport({ STATIC_EXPORT: "true" })).toBe(false);
    expect(isStaticExport({ STATIC_EXPORT: "0" })).toBe(false);
    expect(isStaticExport({ STATIC_EXPORT: "" })).toBe(false);
  });
});

describe("staticExportDirs", () => {
  // A normal build must not move any routes aside
  it("returns nothing when the flag is off", () => {
    expect(staticExportDirs({ projectRoot: ROOT, env: {}, exists: everything })).toEqual([]);
  });
  // A Pages build parks every dev-only route, resolved against the project root
  it("returns every dev-only route under the project root when the flag is on", () => {
    expect(
      staticExportDirs({ projectRoot: ROOT, env: { STATIC_EXPORT: "1" }, exists: everything }),
    ).toEqual([
      join(ROOT, "app/api"),
      join(ROOT, "app/scenario"),
      join(ROOT, "app/codeyam-isolate"),
    ]);
  });
  // A fresh clone or CI checkout lacks the gitignored routes, so missing ones are skipped
  it("skips directories that do not exist", () => {
    const present = new Set([join(ROOT, "app/api")]);
    expect(
      staticExportDirs({
        projectRoot: ROOT,
        env: { STATIC_EXPORT: "1" },
        exists: (p) => present.has(p),
      }),
    ).toEqual([join(ROOT, "app/api")]);
  });
  // With none of the routes on disk there is nothing to park
  it("returns nothing when no dev-only route exists", () => {
    expect(
      staticExportDirs({ projectRoot: ROOT, env: { STATIC_EXPORT: "1" }, exists: () => false }),
    ).toEqual([]);
  });
  // The parked list covers exactly the three server routes a static export cannot build
  it("parks the api, scenario and isolation routes", () => {
    expect(STATIC_EXPORT_DIRS).toEqual(["app/api", "app/scenario", "app/codeyam-isolate"]);
  });
});

describe("staticExportConfig", () => {
  // Every non-Pages build keeps the normal server config untouched
  it("adds nothing when the flag is off", () => {
    expect(staticExportConfig({})).toEqual({});
  });
  // The Pages build needs a static export, unoptimized images and folder-style URLs
  it("turns on static export settings when the flag is on", () => {
    expect(staticExportConfig({ STATIC_EXPORT: "1" })).toEqual({
      output: "export",
      images: { unoptimized: true },
      trailingSlash: true,
    });
  });
  // A non-1 value must not switch the dev server into export mode
  it("adds nothing for other flag values", () => {
    expect(staticExportConfig({ STATIC_EXPORT: "yes" })).toEqual({});
  });
});
