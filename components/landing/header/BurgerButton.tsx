import type { Ref } from "react";

/** Two-bar burger toggling the mobile menu (#mnav). */
export default function BurgerButton({ open, onToggle, buttonRef }: { open: boolean; onToggle: () => void; buttonRef?: Ref<HTMLButtonElement> }) {
  return (
    <button
      ref={buttonRef}
      className="burger"
      type="button"
      aria-label={open ? "Close menu" : "Open menu"}
      aria-expanded={open}
      aria-controls="mnav"
      onClick={onToggle}
    ><span></span><span></span></button>
  );
}
