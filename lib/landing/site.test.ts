import { describe, it, expect } from "vitest";
import { SEARCH_TITLE, SITE_NAME, SITE_URL, absoluteUrl } from "./site";

describe("absoluteUrl", () => {
  // The home page is the bare origin with one trailing slash
  it("maps the root path to the origin with a slash", () => {
    expect(absoluteUrl("/")).toBe(`${SITE_URL}/`);
  });
  // An empty path is treated as the home page
  it("treats an empty path as the root", () => {
    expect(absoluteUrl("")).toBe(`${SITE_URL}/`);
  });
  // Page paths get the trailing slash the Pages build serves
  it("adds a trailing slash to a page path", () => {
    expect(absoluteUrl("/inquiry")).toBe(`${SITE_URL}/inquiry/`);
  });
  // A path that already ends in a slash is not doubled
  it("does not double an existing trailing slash", () => {
    expect(absoluteUrl("/inquiry/")).toBe(`${SITE_URL}/inquiry/`);
  });
  // A path without a leading slash still lands under the origin
  it("accepts a path without a leading slash", () => {
    expect(absoluteUrl("inquiry")).toBe(`${SITE_URL}/inquiry/`);
  });
  // Nested paths keep their inner slashes
  it("keeps nested segments", () => {
    expect(absoluteUrl("/a/b")).toBe(`${SITE_URL}/a/b/`);
  });
});

describe("SITE_URL", () => {
  // The origin never ends in a slash, so joined URLs stay clean
  it("has no trailing slash", () => {
    expect(SITE_URL.endsWith("/")).toBe(false);
  });
  // Without an override the site lives on kolberglegal.com
  it("defaults to kolberglegal.com", () => {
    if (!process.env.SITE_URL) expect(SITE_URL).toBe("https://kolberglegal.com");
  });
});

describe("SEARCH_TITLE", () => {
  // The search title starts with the unchanged site name
  it("leads with the site name", () => {
    expect(SITE_NAME).toBe("Kolberg Law & Advisory");
    expect(SEARCH_TITLE.startsWith(SITE_NAME)).toBe(true);
  });
  // The search title carries the service and city keywords
  it("names the service and the city", () => {
    expect(SEARCH_TITLE).toContain("Fractional General Counsel");
    expect(SEARCH_TITLE).toContain("Denver");
  });
});
