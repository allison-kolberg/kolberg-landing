import Component from "../../components/landing/about/AboutIntro";

/** Renders AboutIntro inside the landing markup its CSS selectors expect. */
export default function Render() {
  return (
    <div style={{ width: "100vw" }}><section className="about"><div className="wrap"><div className="top"><Component /></div></div></section></div>
  );
}
