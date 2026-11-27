import Component from "../../components/landing/about/UsMap";

/** Renders UsMap inside the landing markup its CSS selectors expect. */
export default function Render() {
  return (
    <div style={{ width: "100vw" }}><section className="about"><div className="wrap"><div className="top"><div /><figure className="map"><Component /></figure></div></div></section></div>
  );
}
