import { INQUIRY_FORM_EMBED } from "@/lib/landing/inquiry";
import InquiryFallback from "./InquiryFallback";

/** Allison's live Google intake form, embedded, with a new-tab and email fallback below it. */
export default function InquiryEmbed() {
  return (
    <div className="inquiry-card">
      <iframe
        className="inquiry-embed"
        src={INQUIRY_FORM_EMBED}
        title="Informational Intake Form for Kolberg Law and Advisory"
        loading="lazy"
      >
        Loading…
      </iframe>
      <InquiryFallback />
    </div>
  );
}
