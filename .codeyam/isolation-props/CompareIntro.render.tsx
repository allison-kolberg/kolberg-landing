import Component from "../../components/landing/compare/CompareIntro";

/** Renders CompareIntro inside the landing markup its CSS selectors expect. */
export default function Render() {
  return (
    <div style={{ width: "100vw" }}><section className="compare"><div className="wrap"><Component /></div></section></div>
  );
}
