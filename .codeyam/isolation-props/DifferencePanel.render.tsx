import type { ComponentProps } from "react";
import Component from "../../components/landing/difference/DifferencePanel";

/** Renders DifferencePanel inside the landing markup its CSS selectors expect. */
export default function Render(props: ComponentProps<typeof Component>) {
  return (
    <div style={{ width: "100vw" }}><section className="diff"><div className="diff-stage"><div className="diff-panels"><Component {...props} /></div></div></section></div>
  );
}
