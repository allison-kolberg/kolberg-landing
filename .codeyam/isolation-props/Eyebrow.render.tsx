import type { ComponentProps } from "react";
import Component from "../../components/landing/ui/Eyebrow";

/** Renders Eyebrow inside the landing markup its CSS selectors expect. */
export default function Render(props: ComponentProps<typeof Component>) {
  return (
    <div style={{ width: "100vw" }}><section className="position"><div className="wrap"><Component {...props} /></div></section></div>
  );
}
