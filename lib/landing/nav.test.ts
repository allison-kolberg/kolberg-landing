import { describe, it, expect } from "vitest";
import { headerClassName, navLinkProps, isScrollableAnchor, anchorScrollBehavior, mobileNavLinks, INQUIRY_HREF, homeHref, homeLinks, brandHref } from "./nav";
import { NAV, MOBILE_NAV, SHOW_TESTIMONIALS } from "./content";

describe("mobileNavLinks", () => {
  const nav = [
    { href: "#a", label: "A" },
    { href: "#b", label: "B" },
  ];
  // Hidden testimonials leave the main nav untouched
  it("returns the main nav when testimonials are hidden", () => {
    expect(mobileNavLinks(nav, false)).toEqual(nav);
  });
  // Shown testimonials add their link last
  it("appends the Testimonials link when testimonials are shown", () => {
    expect(mobileNavLinks(nav, true)).toEqual([...nav, { href: "#testimonials", label: "Testimonials" }]);
  });
  // The caller's nav array is never mutated
  it("does not mutate the input nav", () => {
    mobileNavLinks(nav, true);
    expect(nav).toHaveLength(2);
  });
  // An empty nav still gets the testimonials link
  it("handles an empty nav", () => {
    expect(mobileNavLinks([], true)).toEqual([{ href: "#testimonials", label: "Testimonials" }]);
    expect(mobileNavLinks([], false)).toEqual([]);
  });
  // The live mobile menu matches the testimonials switch
  it("keeps MOBILE_NAV in step with SHOW_TESTIMONIALS", () => {
    const hasLink = MOBILE_NAV.some((l) => l.href === "#testimonials");
    expect(hasLink).toBe(SHOW_TESTIMONIALS);
    expect(MOBILE_NAV.slice(0, NAV.length)).toEqual(NAV);
  });
});

describe("headerClassName", () => {
  // At rest the header has no class attribute
  it("is undefined when neither solid nor open", () => {
    expect(headerClassName(false, false)).toBeUndefined();
  });
  // Scrolled header is solid
  it("is solid when scrolled", () => {
    expect(headerClassName(true, false)).toBe("solid");
  });
  // Menu open adds open
  it("is open when the menu is open", () => {
    expect(headerClassName(false, true)).toBe("open");
  });
  // Both states combine in order
  it("combines solid and open", () => {
    expect(headerClassName(true, true)).toBe("solid open");
  });
});

describe("navLinkProps", () => {
  // The link matching the active section is marked active
  it("marks the matching link active", () => {
    expect(navLinkProps("#about", "about")).toEqual({ href: "#about", className: "active", "aria-current": "location" });
  });
  // Other links are not marked
  it("leaves other links unmarked", () => {
    expect(navLinkProps("#services", "about")).toEqual({ href: "#services", className: undefined, "aria-current": undefined });
  });
  // An empty active key highlights nothing, even a bare hash link
  it("highlights nothing when the key is empty", () => {
    expect(navLinkProps("#", "").className).toBeUndefined();
  });
});

describe("isScrollableAnchor", () => {
  // Section anchors scroll
  it("accepts section anchors", () => {
    expect(isScrollableAnchor("#contact")).toBe(true);
  });
  // A bare hash placeholder is left to the browser
  it("rejects a bare hash", () => {
    expect(isScrollableAnchor("#")).toBe(false);
  });
  // External and mailto links are not anchors
  it("rejects non hash links", () => {
    expect(isScrollableAnchor("mailto:info@kolberglegal.com")).toBe(false);
    expect(isScrollableAnchor("https://codeyam.com")).toBe(false);
  });
  // Missing href is not an anchor
  it("rejects null and undefined", () => {
    expect(isScrollableAnchor(null)).toBe(false);
    expect(isScrollableAnchor(undefined)).toBe(false);
  });
});

describe("INQUIRY_HREF", () => {
  // Every Let's talk call to action opens the inquiry page
  it("points at the inquiry page", () => {
    expect(INQUIRY_HREF).toBe("/inquiry");
  });
});

describe("homeHref", () => {
  // On the home page, section anchors stay in-page
  it("keeps anchors as-is on the home page", () => {
    expect(homeHref("#about", true)).toBe("#about");
  });
  // Off the home page, section anchors point back at the home page
  it("prefixes anchors with the root off the home page", () => {
    expect(homeHref("#about", false)).toBe("/#about");
  });
  // Page paths are never rewritten
  it("leaves page paths alone", () => {
    expect(homeHref("/inquiry", false)).toBe("/inquiry");
    expect(homeHref("/inquiry", true)).toBe("/inquiry");
  });
  // External and mailto links are never rewritten
  it("leaves external and mailto links alone", () => {
    expect(homeHref("https://codeyam.com", false)).toBe("https://codeyam.com");
    expect(homeHref("mailto:info@kolberglegal.com", false)).toBe("mailto:info@kolberglegal.com");
  });
  // A bare hash off the home page goes to the home page top
  it("turns a bare hash into the home page off home", () => {
    expect(homeHref("#", false)).toBe("/#");
  });
});

describe("homeLinks", () => {
  const links = [
    { href: "#about", label: "About" },
    { href: "/inquiry", label: "Inquiry" },
  ];
  // On the home page the list is unchanged
  it("returns equal links on the home page", () => {
    expect(homeLinks(links, true)).toEqual(links);
  });
  // Off the home page only anchors are rewritten, labels kept
  it("rewrites anchors and keeps labels off the home page", () => {
    expect(homeLinks(links, false)).toEqual([
      { href: "/#about", label: "About" },
      { href: "/inquiry", label: "Inquiry" },
    ]);
  });
  // The input list is not mutated
  it("does not mutate the input", () => {
    homeLinks(links, false);
    expect(links[0].href).toBe("#about");
  });
  // An empty list stays empty
  it("handles an empty list", () => {
    expect(homeLinks([], false)).toEqual([]);
  });
  // The real nav keeps its length and labels off the home page
  it("maps the real nav off the home page", () => {
    const out = homeLinks(NAV, false);
    expect(out.map((l) => l.label)).toEqual(NAV.map((l) => l.label));
    expect(out.every((l) => !l.href.startsWith("#"))).toBe(true);
  });
});

describe("brandHref", () => {
  // On the home page the wordmark scrolls back to the top
  it("is the top anchor on the home page", () => {
    expect(brandHref(true)).toBe("#top");
  });
  // Elsewhere the wordmark goes to the home page
  it("is the root off the home page", () => {
    expect(brandHref(false)).toBe("/");
  });
});

describe("anchorScrollBehavior", () => {
  // Reduced motion jumps instantly
  it("is auto with reduced motion", () => {
    expect(anchorScrollBehavior(true)).toBe("auto");
  });
  // Default is smooth scrolling
  it("is smooth otherwise", () => {
    expect(anchorScrollBehavior(false)).toBe("smooth");
  });
});
