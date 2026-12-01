import Component from "../../components/landing/inquiry/InquiryEmbed";

/** Renders InquiryEmbed inside the landing markup its CSS selectors expect. */
export default function Render() {
  return (
    <div style={{ width: "100vw", background: "var(--cream)" }}><div className="wrap" style={{ padding: "20px 0 60px" }}><Component /></div></div>
  );
}
