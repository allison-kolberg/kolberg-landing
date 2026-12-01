import Eyebrow from "../ui/Eyebrow";
import SectionTitle from "../ui/SectionTitle";
import Button from "../ui/Button";
import { INQUIRY_HREF } from "@/lib/landing/nav";

/** KLA Difference intro: kicker, title, paragraph, CTA. */
export default function DifferenceHead() {
  return (
    <div className="wrap diff-head">
      <Eyebrow>A new model</Eyebrow>
      <SectionTitle lead="Not discounted legal service." accent="A better way to access it." />
      <p>The quality of the advice is the same as you would expect from a leading firm. What changes is how it is built, staffed and priced.</p>
      <Button href={INQUIRY_HREF} variant="coral" arrow>Let&apos;s start a conversation</Button>
    </div>
  );
}
