"use client";

import { useState, type ComponentProps } from "react";
import Component from "../../components/landing/difference/DifferenceTab";

/** Interactive isolation wrapper: holds the state the parent normally owns. */
export default function Render(props: ComponentProps<typeof Component>) {
  const [active, setActive] = useState(props.active);
  return (
    <div style={{ width: "100vw" }}>
      <section className="diff"><div className="diff-stage"><ol className="diff-list"><Component index={props.index} title={props.title} active={active} onSelect={() => setActive(true)} /></ol></div></section>
    </div>
  );
}
