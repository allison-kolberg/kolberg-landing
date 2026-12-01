import Component from "../../components/landing/footer/FooterTop";

/** Renders FooterTop inside the landing markup its CSS selectors expect. */
export default function Render({ onHome }: { onHome?: boolean }) {
  return (
    <div style={{ width: "100vw" }}><footer><div className="wrap"><Component onHome={onHome} /></div></footer></div>
  );
}
