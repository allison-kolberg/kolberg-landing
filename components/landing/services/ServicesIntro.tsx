import Eyebrow from "../ui/Eyebrow";
import SectionTitle from "../ui/SectionTitle";

/** Sticky left column of What we do. */
export default function ServicesIntro() {
  return (
    <div className="sticky">
      <Eyebrow>What we do</Eyebrow>
      <SectionTitle lead="Big-firm brains." accent="A better way to buy them." />
      <p>We provide full-scope transactional and corporate legal services focusing on the following areas:</p>
    </div>
  );
}
