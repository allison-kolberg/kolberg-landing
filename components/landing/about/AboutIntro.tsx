import Eyebrow from "../ui/Eyebrow";
import SectionTitle from "../ui/SectionTitle";

/** About KLA kicker, title and lead. */
export default function AboutIntro() {
  return (
    <div className="intro">
      <Eyebrow>About KLA</Eyebrow>
      <SectionTitle lead="A Denver firm" accent="with a national outlook." />
      <p className="lead">Kolberg Law and Advisory (KLA) is a Denver-based law firm built on a simple idea: sophisticated legal counsel should be available to every ambitious company, in the amount it needs and at the moment it needs it.</p>
    </div>
  );
}
