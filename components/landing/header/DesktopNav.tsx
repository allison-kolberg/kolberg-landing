import { navLinkProps } from "@/lib/landing/nav";
import type { NavLink } from "@/lib/landing/content";

/** Desktop nav links; the one for the active section is highlighted. */
export default function DesktopNav({ links, activeKey }: { links: NavLink[]; activeKey: string }) {
  return (
    <ul>
      {links.map((l) => <li key={l.href}><a {...navLinkProps(l.href, activeKey)}>{l.label}</a></li>)}
    </ul>
  );
}
