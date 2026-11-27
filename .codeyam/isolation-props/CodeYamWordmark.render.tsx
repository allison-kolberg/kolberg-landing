import Component from "../../components/landing/footer/CodeYamWordmark";

/** Renders CodeYamWordmark inside the landing markup its CSS selectors expect. */
export default function Render() {
  return (
    <div style={{ width: "100vw" }}><footer><div className="wrap"><div className="fbottom"><nav><a className="credit"><Component /></a></nav></div></div></footer></div>
  );
}
