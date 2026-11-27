import Component from "../../components/landing/services/ServicesIntro";

/** Renders ServicesIntro inside the landing markup its CSS selectors expect. */
export default function Render() {
  return (
    <div style={{ width: "100vw" }}><section className="services"><div className="wrap grid"><Component /></div></section></div>
  );
}
