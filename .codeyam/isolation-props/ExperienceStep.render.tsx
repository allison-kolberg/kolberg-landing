import type { ComponentProps } from "react";
import Component from "../../components/landing/about/ExperienceStep";

/** Renders ExperienceStep inside the landing markup its CSS selectors expect. */
export default function Render(props: ComponentProps<typeof Component>) {
  return (
    <div style={{ width: "100vw" }}><section className="about"><div className="wrap"><div className="path"><Component {...props} /></div></div></section></div>
  );
}
