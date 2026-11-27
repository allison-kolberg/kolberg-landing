import Component from "../../components/landing/hero/HeroMedia";

/** Renders HeroMedia inside the landing markup its CSS selectors expect. */
export default function Render() {
  return (
    <div style={{ width: "100vw" }}><section className="hero"><Component /></section></div>
  );
}
