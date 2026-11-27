import type { ComponentProps } from "react";
import Component from "../../components/landing/LandingMain";

/** Renders LandingMain inside the landing markup its CSS selectors expect. */
export default function Render(props: ComponentProps<typeof Component>) {
  return (
    <div style={{ width: "100vw" }}><Component {...props} /></div>
  );
}
