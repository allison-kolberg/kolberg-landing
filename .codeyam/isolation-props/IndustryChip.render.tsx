import type { ComponentProps } from "react";
import Component from "../../components/landing/services/IndustryChip";

/** Renders IndustryChip inside the landing markup its CSS selectors expect. */
export default function Render(props: ComponentProps<typeof Component>) {
  return (
    <div style={{ width: "100vw" }}><section className="services"><div className="serves"><div className="chips"><Component {...props} /></div></div></section></div>
  );
}
