import Component from "../../components/landing/SiteHeader";

/** Renders SiteHeader inside the landing markup its CSS selectors expect. */
export default function Render({ onHome }: { onHome?: boolean }) {
  return (
    <div style={{ width: "100vw", minHeight: 300 }}><Component onHome={onHome} /></div>
  );
}
