import type { ComponentProps } from "react";
import Component from "../../components/landing/header/DesktopNav";

/** Renders DesktopNav inside the landing markup its CSS selectors expect. */
export default function Render(props: ComponentProps<typeof Component>) {
  return (
    <div style={{ width: "100vw" }}><header className="solid"><div className="nav"><div className="nav-right"><Component {...props} /></div></div></header></div>
  );
}
