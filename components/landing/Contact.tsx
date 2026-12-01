import Monogram from "./ui/Monogram";
import Eyebrow from "./ui/Eyebrow";
import Button from "./ui/Button";
import ContactHeadline from "./contact/ContactHeadline";
import ContactEmailAlt from "./contact/ContactEmailAlt";
import { INQUIRY_HREF } from "@/lib/landing/nav";

/** Closing call to action: start an inquiry, or email the firm. */
export default function Contact() {
  return (
    <section id="contact" className="closing">
      <Monogram placement="closing-mono" tone="navy" />
      <div className="wrap">
        <Eyebrow>Let&apos;s talk</Eyebrow>
        <ContactHeadline />
        <p>Tell us about your company and what&apos;s ahead. We&apos;ll take it from there.</p>
        <div className="ctas">
          <Button href={INQUIRY_HREF} arrow>Start an inquiry</Button>
        </div>
        <ContactEmailAlt />
      </div>
    </section>
  );
}
