"use client";

import { useState, type ComponentProps } from "react";
import Component from "../../components/landing/header/MobileMenu";

/** Interactive isolation wrapper: holds the state the parent normally owns. */
export default function Render(props: ComponentProps<typeof Component>) {
  const [open, setOpen] = useState(props.open);
  return (
    <div style={{ width: "100vw" }}>
      <><header className={open ? "open" : undefined} /><Component {...props} open={open} shown={open && props.shown} onClose={() => setOpen(false)} /></>
    </div>
  );
}
