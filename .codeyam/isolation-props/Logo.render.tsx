import Component from "../../components/landing/Logo";

/** Renders Logo inside the landing markup its CSS selectors expect. */
export default function Render() {
  return (
    <div style={{ width: "100vw" }}><div style={{ background: "var(--navy, #0b1a2e)", color: "#f4f0e8", padding: 40 }}><Component /></div></div>
  );
}
