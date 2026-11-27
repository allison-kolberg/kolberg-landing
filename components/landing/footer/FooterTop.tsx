import { FOOTER_FIRM_LINKS, FOOTER_SERVICE_LINKS } from "@/lib/landing/content";
import BrandLink from "../ui/BrandLink";
import FooterLinkColumn from "./FooterLinkColumn";
import FooterContactColumn from "./FooterContactColumn";

/** Footer top row: brand plus Firm / Services / Contact columns. */
export default function FooterTop() {
  return (
    <div className="ftop">
      <div className="fbrand">
        <BrandLink label="Kolberg Law and Advisory, back to top" />
      </div>
      <FooterLinkColumn title="Firm" links={FOOTER_FIRM_LINKS} />
      <FooterLinkColumn title="Services" links={FOOTER_SERVICE_LINKS} />
      <FooterContactColumn />
    </div>
  );
}
