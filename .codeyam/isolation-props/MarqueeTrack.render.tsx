import type { ComponentProps } from "react";
import Component from "../../components/landing/credentials/MarqueeTrack";

/** Renders MarqueeTrack inside the landing markup its CSS selectors expect. */
export default function Render(props: ComponentProps<typeof Component>) {
  return (
    <div style={{ width: "100vw" }}><div className="marquee"><Component {...props} /></div></div>
  );
}
