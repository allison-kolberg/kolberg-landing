import { INQUIRY_EMAIL, INQUIRY_MAILTO } from "@/lib/landing/inquiry";

/** "or email …" line under the closing call to action, with the subject pre-filled. */
export default function ContactEmailAlt() {
  return (
    <p className="closing-alt">or email <a href={INQUIRY_MAILTO}>{INQUIRY_EMAIL}</a></p>
  );
}
