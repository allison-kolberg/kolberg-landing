import Monogram from "./ui/Monogram";
import HeroText from "./hero/HeroText";
import HeroMedia from "./hero/HeroMedia";

/** Hero: headline and lead on the left, signing photo on the right. */
export default function Hero() {
  return (
    <section className="hero">
      <Monogram placement="seam" tone="cream" />
      <HeroText />
      <HeroMedia />
    </section>
  );
}
