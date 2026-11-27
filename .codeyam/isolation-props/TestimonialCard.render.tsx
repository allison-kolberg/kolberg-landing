import type { ComponentProps } from "react";
import Component from "../../components/landing/testimonials/TestimonialCard";

/** Renders TestimonialCard inside the landing markup its CSS selectors expect. */
export default function Render(props: ComponentProps<typeof Component>) {
  return (
    <div style={{ width: "100vw" }}><section className="quotes"><div className="wrap"><div className="quote-grid"><Component {...props} /></div></div></section></div>
  );
}
