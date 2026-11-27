import { useEffect, useState } from "react";
import { activeSectionKey, sectionTops } from "../scrollMath";

/** Key of the section currently under the header, from [selector, key] marks. */
export function useActiveSection(marks: [string, string][], threshold = 140): string {
  const [activeKey, setActiveKey] = useState("");
  useEffect(() => {
    const els = new Map<string, Element | null>();
    for (const [sel] of marks) els.set(sel, document.querySelector(sel));
    const topOf = (sel: string) => els.get(sel)?.getBoundingClientRect().top ?? null;
    const update = () => setActiveKey(activeSectionKey(sectionTops(marks, topOf), threshold));
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [marks, threshold]);
  return activeKey;
}
