import type { ComponentProps } from "react";
import Component from "../../components/landing/ui/Monogram";

/** Renders Monogram inside the landing markup its CSS selectors expect. */
export default function Render(props: ComponentProps<typeof Component>) {
  return (
    <section className="about" style={{ width: "100vw", minHeight: 600 }}><Component {...props} /></section>
  );
}
