import { INQUIRY_HREF } from "@/lib/landing/nav";
import { FIRM_ADDRESS } from "@/lib/landing/content";

/** Footer Contact column: "Let's talk" link (to the inquiry page) and office address. */
export default function FooterContactColumn() {
  return (
    <div>
      <h4>Contact</h4>
      <ul><li><a className="talk" href={INQUIRY_HREF}>Let&apos;s talk</a></li><li className="loc">{FIRM_ADDRESS.street}<br />{FIRM_ADDRESS.city}, {FIRM_ADDRESS.region} {FIRM_ADDRESS.postalCode}</li></ul>
    </div>
  );
}
