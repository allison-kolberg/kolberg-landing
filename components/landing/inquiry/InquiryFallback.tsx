import { INQUIRY_EMAIL, INQUIRY_FORM_LINK, INQUIRY_MAILTO } from "@/lib/landing/inquiry";

/** Line under the embedded form: open it in a new tab, or email the firm instead. */
export default function InquiryFallback() {
  return (
    <p className="inquiry-fallback">
      Trouble seeing the form? <a href={INQUIRY_FORM_LINK} target="_blank" rel="noopener">Open it in a new tab</a>{" "}
      or email <a href={INQUIRY_MAILTO}>{INQUIRY_EMAIL}</a>.
    </p>
  );
}
