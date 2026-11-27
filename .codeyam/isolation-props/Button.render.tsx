import type { ComponentProps } from "react";
import Component from "../../components/landing/ui/Button";

/**
 * Renders Button where the landing uses it: the plain variant only appears in
 * the coral Contact block (`.closing .btn` gives it the navy fill); the coral
 * and dark variants sit on the cream page background.
 */
export default function Render(props: ComponentProps<typeof Component>) {
  if (!props.variant || props.variant === "plain") {
    return (
      <div style={{ width: "100vw" }}><div className="closing" style={{ minHeight: 0, padding: 40 }}><div className="ctas" style={{ marginTop: 0 }}><Component {...props} /></div></div></div>
    );
  }
  return (
    <div style={{ width: "100vw" }}><div style={{ padding: 40, display: "flex", gap: 16, background: "#f4f0e8" }}><Component {...props} /></div></div>
  );
}
