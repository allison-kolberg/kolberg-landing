import { INQUIRY_HREF } from "@/lib/landing/nav";
import Button from "../ui/Button";

/** Two-column positioning copy with the "Let's talk" CTA. */
export default function PositionColumns() {
  return (
    <div className="cols">
      <p>Pay a large firm&apos;s rates for work passed down a staffing pyramid, or hire a full-time lawyer before the workload justifies one. <strong>KLA offers a third path.</strong></p>
      <div>
        <p>You get a senior, business-minded lawyer who knows your company, steps in when you need them, and scales up or down with the pace of your deals. Big-firm judgment, delivered through modern technology, on a scale that fits your business.</p>
        <Button href={INQUIRY_HREF} variant="dark" arrow>Let&apos;s talk</Button>
      </div>
    </div>
  );
}
