import InquiryHead from "./InquiryHead";
import InquiryEmbed from "./InquiryEmbed";

/** The inquiry page body: intro heading, then Allison's embedded intake form. */
export default function InquirySection() {
  return (
    <section className="inquiry">
      <div className="wrap">
        <InquiryHead />
        <InquiryEmbed />
      </div>
    </section>
  );
}
