import { describe, it, expect } from "vitest";
import robots from "./robots";
import { SITE_URL } from "@/lib/landing/site";

describe("robots", () => {
  // Every crawler, AI crawlers included, may read the whole site
  it("allows all crawlers everywhere", () => {
    expect(robots().rules).toEqual({ userAgent: "*", allow: "/" });
  });
  // Nothing is disallowed
  it("has no disallow rule", () => {
    expect(JSON.stringify(robots())).not.toContain("disallow");
  });
  // Crawlers are pointed at the absolute sitemap URL
  it("points at the sitemap", () => {
    expect(robots().sitemap).toBe(`${SITE_URL}/sitemap.xml`);
  });
  // The host is the site origin
  it("names the site host", () => {
    expect(robots().host).toBe(SITE_URL);
  });
});
