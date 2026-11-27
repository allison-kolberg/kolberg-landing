import type { ComponentProps } from "react";
import Component from "../../components/landing/services/ServiceItem";

/** Renders ServiceItem inside the landing markup its CSS selectors expect. */
export default function Render(props: ComponentProps<typeof Component>) {
  return (
    <div style={{ width: "100vw" }}><section className="services"><div className="wrap grid"><div /><div><Component {...props} /></div></div></section></div>
  );
}
