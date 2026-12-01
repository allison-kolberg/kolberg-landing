import { INQUIRY_HREF } from "@/lib/landing/nav";
import Button from "../ui/Button";

/** Hero headline, lead paragraph and primary CTA. */
export default function HeroText() {
  return (
    <div className="hero-text">
      <h1>Senior legal counsel. <span>Built for the way you grow.</span></h1>
      <p className="lead">Fractional general counsel and transactional legal services for growth-stage companies, founders and investors. Big-firm judgment, on a scale that fits your business.</p>
      <div className="ctas"><Button href={INQUIRY_HREF} variant="coral" arrow>Schedule an introductory conversation</Button></div>
    </div>
  );
}
