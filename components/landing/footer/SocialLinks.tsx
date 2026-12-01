import LinkedInIcon from "./LinkedInIcon";
import EmailIcon from "./EmailIcon";
import { INQUIRY_MAILTO } from "@/lib/landing/inquiry";

/** LinkedIn and email icon links. */
export default function SocialLinks() {
  return (
    <span className="social">
      <a href="https://www.linkedin.com/in/allison-kolberg" target="_blank" rel="noopener" aria-label="LinkedIn"><LinkedInIcon /></a>
      <a href={INQUIRY_MAILTO} aria-label="Email"><EmailIcon /></a>
    </span>
  );
}
