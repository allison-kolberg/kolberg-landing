import { navLinkProps } from "@/lib/landing/nav";
import { padIndex } from "@/lib/landing/format";
import type { NavLink } from "@/lib/landing/content";
import MobileMenuFoot from "./MobileMenuFoot";

/**
 * Full-screen mobile menu under the header. `open` un-hides it, `shown`
 * fades it in; clicking any link calls `onClose`.
 */
export default function MobileMenu({ links, activeKey, open, shown, onClose }: {
  links: NavLink[];
  activeKey: string;
  open: boolean;
  shown: boolean;
  onClose: () => void;
}) {
  return (
    <nav
      id="mnav"
      className={shown ? "mnav show" : "mnav"}
      aria-label="Menu"
      hidden={!open}
      onClick={(e) => { if ((e.target as Element).closest("a")) onClose(); }}
    >
      <ul>
        {links.map((l, i) => (
          <li key={l.href}><a {...navLinkProps(l.href, activeKey)}><span className="i">{padIndex(i)}</span>{l.label}</a></li>
        ))}
      </ul>
      <MobileMenuFoot />
    </nav>
  );
}
