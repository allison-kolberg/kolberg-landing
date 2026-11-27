import SocialLinks from "./SocialLinks";
import CodeYamCredit from "./CodeYamCredit";

/** Copyright line plus Privacy, social and credit links. */
export default function FooterBottom() {
  return (
    <div className="fbottom">
      <span>© 2026 Kolberg Law and Advisory PLLC.</span>
      <nav aria-label="Legal and social">
        <a href="#">Privacy</a>
        <span className="sep" aria-hidden="true"></span>
        <SocialLinks />
        <span className="sep" aria-hidden="true"></span>
        <CodeYamCredit />
      </nav>
    </div>
  );
}
