import Eyebrow from "../ui/Eyebrow";
import SectionTitle from "../ui/SectionTitle";

/** Left column of the comparison: kicker and title. */
export default function CompareIntro() {
  return (
    <div className="side">
      <Eyebrow>How KLA compares</Eyebrow>
      <SectionTitle lead="The same caliber of counsel," accent="built differently." />
    </div>
  );
}
