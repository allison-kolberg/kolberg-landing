import Component from "../../components/landing/position/PositionColumns";

/** Renders PositionColumns inside the landing markup its CSS selectors expect. */
export default function Render() {
  return (
    <div style={{ width: "100vw" }}><section className="position"><div className="wrap"><Component /></div></section></div>
  );
}
