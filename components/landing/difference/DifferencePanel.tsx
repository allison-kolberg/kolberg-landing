import type { ReactNode } from "react";
import { padIndex } from "@/lib/landing/format";

/** Body text for one Difference point; visible when `active` (always on small screens). */
export default function DifferencePanel({ index, title, body, active }: { index: number; title: string; body: ReactNode[]; active: boolean }) {
  return (
    <article className={active ? "diff-panel active" : "diff-panel"}>
      <div className="m-title"><div className="n">{padIndex(index)}</div><h3>{title}</h3></div>
      <div className="body">
        {body.map((p, j) => <p key={j}>{p}</p>)}
      </div>
    </article>
  );
}
