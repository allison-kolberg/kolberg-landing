"use client";

import { DIFFERENCE_POINTS } from "@/lib/landing/differencePoints";
import { useScrollDrivenIndex } from "@/lib/landing/hooks/useScrollDrivenIndex";
import DifferenceHead from "./difference/DifferenceHead";
import DifferenceTabs from "./difference/DifferenceTabs";
import DifferencePanel from "./difference/DifferencePanel";

const POINTS = DIFFERENCE_POINTS;

/**
 * The KLA Difference: heading, then a tall scroll track whose sticky stage shows
 * a list of points (left) and the active point's text (right). Scroll position
 * through the track picks the active point; clicking a title scrolls to its slice.
 */
export default function Difference({ initialActive = 0 }: { initialActive?: number }) {
  const { active, trackRef, jumpTo } = useScrollDrivenIndex(POINTS.length, initialActive);

  return (
    <section id="difference" className="diff">
      <DifferenceHead />
      <div className="diff-track" ref={trackRef}>
        <div className="diff-stage">
          <DifferenceTabs titles={POINTS.map((p) => p.title)} active={active} onSelect={jumpTo} />
          <div className="diff-panels">
            {POINTS.map((pt, k) => <DifferencePanel key={pt.title} index={k} title={pt.title} body={pt.body} active={k === active} />)}
          </div>
        </div>
      </div>
    </section>
  );
}
