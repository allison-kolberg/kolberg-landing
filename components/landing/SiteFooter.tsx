import { LEGAL_NOTICES } from "@/lib/landing/content";
import FooterTop from "./footer/FooterTop";
import FooterBottom from "./footer/FooterBottom";
import FooterLegal from "./footer/FooterLegal";
import GiantWordmark from "./footer/GiantWordmark";

/** Footer: brand, link columns, legal disclaimers, giant wordmark. */
export default function SiteFooter() {
  return (
    <footer>
      <div className="wrap">
        <FooterTop />
        <FooterBottom />
        <FooterLegal notices={LEGAL_NOTICES} />
      </div>
      <GiantWordmark />
    </footer>
  );
}
