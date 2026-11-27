import Eyebrow from "./ui/Eyebrow";
import SectionTitle from "./ui/SectionTitle";
import PositionColumns from "./position/PositionColumns";

/** Positioning: the false choice growing companies face. */
export default function Position() {
  return (
    <section className="position">
      <div className="wrap">
        <Eyebrow>The KLA Difference</Eyebrow>
        <SectionTitle lead="Growing companies usually face a false choice." />
        <PositionColumns />
      </div>
    </section>
  );
}
