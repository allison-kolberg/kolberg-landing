import { useCallback, useEffect, useRef, useState } from "react";
import { activeIndexFromScroll, jumpScrollTop } from "../scrollMath";

/**
 * Active index for a tall scroll track split into `n` slices, plus `jumpTo(k)`
 * which smooth-scrolls to the middle of slice k. Attach `trackRef` to the track.
 */
export function useScrollDrivenIndex(n: number, initial = 0) {
  const [active, setActive] = useState(initial);
  const trackRef = useRef<HTMLDivElement>(null);

  const geometry = useCallback(() => {
    const track = trackRef.current!;
    return {
      range: track.offsetHeight - window.innerHeight,
      top: track.getBoundingClientRect().top + window.scrollY,
    };
  }, []);

  useEffect(() => {
    function onScroll() {
      const { range, top } = geometry();
      const k = activeIndexFromScroll(window.scrollY, top, range, n);
      if (k !== null) setActive(k); // null: small screens, the stage is not sticky
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [geometry, n]);

  const jumpTo = useCallback((k: number) => {
    const { range, top } = geometry();
    window.scrollTo({ top: jumpScrollTop(top, range, k, n), behavior: "smooth" });
  }, [geometry, n]);

  return { active, trackRef, jumpTo };
}
