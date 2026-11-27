import type { ComponentProps } from "react";
import Component from "../../components/landing/footer/FooterLegal";

/** Renders FooterLegal inside the landing markup its CSS selectors expect. */
export default function Render(props: ComponentProps<typeof Component>) {
  return (
    <div style={{ width: "100vw" }}><footer><div className="wrap"><Component {...props} /></div></footer></div>
  );
}
