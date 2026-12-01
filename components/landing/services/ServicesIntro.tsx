import Eyebrow from "../ui/Eyebrow";
import SectionTitle from "../ui/SectionTitle";

/** Sticky left column of What we do. */
export default function ServicesIntro() {
  return (
    <div className="sticky">
      <Eyebrow>What we do</Eyebrow>
      <SectionTitle lead="Big-firm brains." accent="A better way to buy them." />
      <p>What&apos;s on the menu:</p>
    </div>
  );
}
