import Eyebrow from "../ui/Eyebrow";
import SectionTitle from "../ui/SectionTitle";

/** Inquiry page intro: "Let's talk" kicker and the page heading. */
export default function InquiryHead() {
  return (
    <div className="inquiry-head">
      <Eyebrow>Let&apos;s talk</Eyebrow>
      <SectionTitle lead="Tell us a little about what you're looking for." />
    </div>
  );
}
