import { useEffect, useRef, useState } from "react";

/**
 * Mobile menu state: `open` (un-hidden) and `shown` (faded in on the frame
 * after un-hiding). Locks body scroll while open, Escape closes and refocuses
 * the burger, widening past `desktopQuery` closes.
 */
export function useMobileMenu(initialOpen = false, desktopQuery = "(min-width: 1081px)") {
  const [open, setOpen] = useState(initialOpen);
  const [shown, setShown] = useState(initialOpen);
  const burgerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    document.body.classList.toggle("menu-open", open);
    if (!open) { setShown(false); return; }
    const raf = requestAnimationFrame(() => setShown(true));
    return () => cancelAnimationFrame(raf);
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) { setOpen(false); burgerRef.current?.focus(); }
    };
    const mq = window.matchMedia(desktopQuery);
    const onMq = (q: MediaQueryListEvent) => { if (q.matches) setOpen(false); };
    document.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      document.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, [open, desktopQuery]);

  return { open, shown, setOpen, burgerRef };
}
