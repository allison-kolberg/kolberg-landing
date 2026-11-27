import type { LegalNoticeData } from "@/lib/landing/content";
import LegalNotice from "./LegalNotice";

/** Disclaimers block (#disclaimers) and the closing rights line. */
export default function FooterLegal({ notices }: { notices: LegalNoticeData[] }) {
  return (
    <div className="legal" id="disclaimers">
      {notices.map((n) => <LegalNotice key={n.title} title={n.title} text={n.text} full={n.full} />)}
      <div className="full sign">
        <p>© 2026 Kolberg Law and Advisory PLLC. All rights reserved. Photography via Unsplash.</p>
      </div>
    </div>
  );
}
