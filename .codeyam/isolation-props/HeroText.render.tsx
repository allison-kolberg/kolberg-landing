import Component from "../../components/landing/hero/HeroText";

/** Renders HeroText inside the landing markup its CSS selectors expect. */
export default function Render() {
  return (
    <div style={{ width: "100vw" }}><section className="hero"><Component /></section></div>
  );
}
