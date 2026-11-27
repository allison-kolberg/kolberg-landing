import type { NavLink } from "@/lib/landing/content";

/** Footer column: heading and a list of links. */
export default function FooterLinkColumn({ title, links }: { title: string; links: NavLink[] }) {
  return (
    <div>
      <h4>{title}</h4>
      <ul>{links.map((l) => <li key={l.label}><a href={l.href}>{l.label}</a></li>)}</ul>
    </div>
  );
}
