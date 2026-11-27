import type { ComponentProps } from "react";
import Component from "../../components/landing/ui/BrandLink";

/** Renders BrandLink inside the landing markup its CSS selectors expect. */
export default function Render(props: ComponentProps<typeof Component>) {
  return (
    <div style={{ width: "100vw" }}><div className="nav" style={{ background: "#0b1a2e", color: "#f4f0e8" }}><Component {...props} /></div></div>
  );
}
