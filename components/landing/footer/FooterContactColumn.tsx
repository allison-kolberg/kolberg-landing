import { INQUIRY_HREF } from "@/lib/landing/nav";

/** Footer Contact column: "Let's talk" link (to the inquiry page) and office address. */
export default function FooterContactColumn() {
  return (
    <div>
      <h4>Contact</h4>
      <ul><li><a className="talk" href={INQUIRY_HREF}>Let&apos;s talk</a></li><li className="loc">1001 Bannock St. #1135<br />Denver, Colorado 80204</li></ul>
    </div>
  );
}
