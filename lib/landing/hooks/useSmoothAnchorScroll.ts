import { useEffect } from "react";
import { anchorScrollBehavior, isScrollableAnchor } from "../nav";

/**
 * In-page links (#about, #contact...) scroll with JS instead of relying on the
 * browser's fragment navigation, which some previews and embeds block. Plain
 * "#" placeholders are left alone.
 */
export function useSmoothAnchorScroll() {
  useEffect(() => {
    function onClick(e: MouseEvent) {
      const a = (e.target as Element | null)?.closest?.('a[href^="#"]');
      const id = a?.getAttribute("href");
      if (!isScrollableAnchor(id)) return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      target.scrollIntoView({ behavior: anchorScrollBehavior(reduce), block: "start" });
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
}
