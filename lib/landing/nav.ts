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

/** scrollIntoView behavior honoring prefers-reduced-motion. */
export function anchorScrollBehavior(reduceMotion: boolean): ScrollBehavior {
  return reduceMotion ? "auto" : "smooth";
}
