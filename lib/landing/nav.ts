import type { NavLink } from "./content";

/** Mobile-menu links: the main nav, plus a Testimonials link only while that section is shown. */
export function mobileNavLinks(nav: NavLink[], showTestimonials: boolean): NavLink[] {
  return showTestimonials ? [...nav, { href: "#testimonials", label: "Testimonials" }] : nav;
}

/** class attribute for the site header: "solid", "open", both, or none. */
export function headerClassName(solid: boolean, open: boolean): string | undefined {
  return [solid && "solid", open && "open"].filter(Boolean).join(" ") || undefined;
}

/** href/className/aria-current for a nav link given the active section key. */
export function navLinkProps(href: string, activeKey: string) {
  const on = activeKey !== "" && href === "#" + activeKey;
  return { href, className: on ? "active" : undefined, "aria-current": on ? ("location" as const) : undefined };
}

/** True for in-page links that should scroll with JS ("#about"), false for bare "#" placeholders and anything else. */
export function isScrollableAnchor(href: string | null | undefined): href is string {
  return typeof href === "string" && href.startsWith("#") && href !== "#";
}

/** The inquiry page every "Let's talk" call to action opens. */
export const INQUIRY_HREF = "/inquiry";

/** An in-page anchor ("#about") as-is on the home page, or pointed back at it ("/#about") from other pages. */
export function homeHref(href: string, onHome: boolean): string {
  return onHome || !href.startsWith("#") ? href : `/${href}`;
}

/** A link list with every in-page anchor pointed back at the home page when off it (see `homeHref`). */
export function homeLinks(links: NavLink[], onHome: boolean): NavLink[] {
  return links.map((l) => ({ ...l, href: homeHref(l.href, onHome) }));
}

/** Where the wordmark links: the top of the home page, or the home page from elsewhere. */
export function brandHref(onHome: boolean): string {
  return onHome ? "#top" : "/";
}

/** scrollIntoView behavior honoring prefers-reduced-motion. */
export function anchorScrollBehavior(reduceMotion: boolean): ScrollBehavior {
  return reduceMotion ? "auto" : "smooth";
}
