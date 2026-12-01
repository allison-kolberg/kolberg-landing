import { FOOTER_FIRM_LINKS, FOOTER_SERVICE_LINKS } from "@/lib/landing/content";
import { brandHref, homeLinks } from "@/lib/landing/nav";
import BrandLink from "../ui/BrandLink";
import FooterLinkColumn from "./FooterLinkColumn";
import FooterContactColumn from "./FooterContactColumn";

/** Footer top row: brand plus Firm / Services / Contact columns. */
export default function FooterTop({ onHome = true }: { onHome?: boolean }) {
  return (
    <div className="ftop">
      <div className="fbrand">
        <BrandLink label={onHome ? "Kolberg Law and Advisory, back to top" : "Kolberg Law and Advisory, home"} href={brandHref(onHome)} />
      </div>
      <FooterLinkColumn title="Firm" links={homeLinks(FOOTER_FIRM_LINKS, onHome)} />
      <FooterLinkColumn title="Services" links={homeLinks(FOOTER_SERVICE_LINKS, onHome)} />
      <FooterContactColumn />
    </div>
  );
}
