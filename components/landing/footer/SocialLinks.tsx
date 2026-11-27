import LinkedInIcon from "./LinkedInIcon";
import EmailIcon from "./EmailIcon";

/** LinkedIn and email icon links. */
export default function SocialLinks() {
  return (
    <span className="social">
      <a href="https://www.linkedin.com/in/allison-kolberg" target="_blank" rel="noopener" aria-label="LinkedIn"><LinkedInIcon /></a>
      <a href="mailto:info@kolberglegal.com" aria-label="Email"><EmailIcon /></a>
    </span>
  );
}
