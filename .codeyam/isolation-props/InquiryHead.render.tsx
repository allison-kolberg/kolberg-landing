import Component from "../../components/landing/inquiry/InquiryHead";

/** Renders InquiryHead inside the landing markup its CSS selectors expect. */
export default function Render() {
  return (
    <div style={{ width: "100vw" }}><section className="inquiry" style={{ paddingBottom: 60 }}><div className="wrap"><Component /></div></section></div>
  );
}
