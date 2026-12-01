import { LEGAL_NOTICES } from "@/lib/landing/content";
import FooterTop from "./footer/FooterTop";
import FooterBottom from "./footer/FooterBottom";
import FooterLegal from "./footer/FooterLegal";
import GiantWordmark from "./footer/GiantWordmark";

/** Footer: brand, link columns, legal disclaimers, giant wordmark. Off the home page, links point back at it. */
export default function SiteFooter({ onHome = true }: { onHome?: boolean }) {
  return (
    <footer>
      <div className="wrap">
        <FooterTop onHome={onHome} />
        <FooterBottom />
        <FooterLegal notices={LEGAL_NOTICES} />
      </div>
      <GiantWordmark />
    </footer>
  );
}
