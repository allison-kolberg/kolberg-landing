"use client";

import { useState, type ComponentProps } from "react";
import Component from "../../components/landing/header/BurgerButton";

/** Interactive isolation wrapper: holds the state the parent normally owns. */
export default function Render(props: ComponentProps<typeof Component>) {
  const [open, setOpen] = useState(props.open);
  return (
    <div style={{ width: "100vw" }}>
      <header className={open ? "open" : undefined}><div className="nav"><div className="nav-right"><Component open={open} onToggle={() => setOpen((o) => !o)} /></div></div></header>
    </div>
  );
}
