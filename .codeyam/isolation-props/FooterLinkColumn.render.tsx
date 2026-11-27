import type { ComponentProps } from "react";
import Component from "../../components/landing/footer/FooterLinkColumn";

/** Renders FooterLinkColumn inside the landing markup its CSS selectors expect. */
export default function Render(props: ComponentProps<typeof Component>) {
  return (
    <div style={{ width: "100vw" }}><footer><div className="wrap"><div className="ftop"><Component {...props} /></div></div></footer></div>
  );
}
