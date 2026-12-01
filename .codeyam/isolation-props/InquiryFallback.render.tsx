import Component from "../../components/landing/inquiry/InquiryFallback";

/** Renders InquiryFallback inside the landing markup its CSS selectors expect. */
export default function Render() {
  return (
    <div style={{ width: "100vw", background: "var(--cream)" }}><div className="wrap" style={{ padding: "40px 0" }}><div className="inquiry-card" style={{ marginTop: 0 }}><Component /></div></div></div>
  );
}
