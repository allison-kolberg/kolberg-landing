import { useEffect, useRef, useState } from "react";

export interface MenuRevealDeps {
  body: { classList: { toggle(token: string, force: boolean): unknown } };
  requestFrame(cb: () => void): number;
  cancelFrame(id: number): void;
  setShown(shown: boolean): void;
}

/**
 * Effect body for the mobile menu's open state: locks body scroll via the
 * `menu-open` class, fades the menu in on the next frame, and returns a
 * cleanup that hides it again. `shown` is only ever set from the frame
 * callback or the cleanup, never synchronously in the effect body.
 */
export function syncMenuReveal(open: boolean, deps: MenuRevealDeps): (() => void) | undefined {
  deps.body.classList.toggle("menu-open", open);
  if (!open) return undefined;
  const id = deps.requestFrame(() => deps.setShown(true));
  return () => {
    deps.cancelFrame(id);
    deps.setShown(false);
  };
}

/**
 * Mobile menu state: `open` (un-hidden) and `shown` (faded in on the frame
 * after un-hiding). Locks body scroll while open, Escape closes and refocuses
 * the burger, widening past `desktopQuery` closes.
 */
export function useMobileMenu(initialOpen = false, desktopQuery = "(min-width: 1081px)") {
  const [open, setOpen] = useState(initialOpen);
  const [shown, setShown] = useState(initialOpen);
  const burgerRef = useRef<HTMLButtonElement>(null);

  useEffect(
    () =>
      syncMenuReveal(open, {
        body: document.body,
        requestFrame: requestAnimationFrame,
        cancelFrame: cancelAnimationFrame,
        setShown,
      }),
    [open],
  );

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
