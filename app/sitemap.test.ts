import { describe, it, expect } from "vitest";
import sitemap from "./sitemap";
import { absoluteUrl } from "@/lib/landing/site";

describe("sitemap", () => {
  // The sitemap lists the home page and the inquiry page
  it("lists home and inquiry", () => {
    expect(sitemap().map((e) => e.url)).toEqual([absoluteUrl("/"), absoluteUrl("/inquiry")]);
  });
  // Every URL ends in a slash to match the canonical URLs
  it("uses trailing-slash URLs", () => {
    for (const entry of sitemap()) expect(entry.url.endsWith("/")).toBe(true);
  });
  // Every URL is absolute on https
  it("uses absolute https URLs", () => {
    for (const entry of sitemap()) expect(entry.url.startsWith("https://")).toBe(true);
  });
  // The home page carries the highest priority
  it("ranks the home page first", () => {
    const [home, inquiry] = sitemap();
    expect(home.priority).toBe(1);
    expect(inquiry.priority).toBeLessThan(1);
  });
});
