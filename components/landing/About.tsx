import Monogram from "./ui/Monogram";
import AboutIntro from "./about/AboutIntro";
import UsMap from "./about/UsMap";
import ExperienceStep from "./about/ExperienceStep";
import AboutCloser from "./about/AboutCloser";

/** About KLA: Denver intro, US dot map, in-house experience. */
export default function About() {
  return (
    <section id="about" className="about">
      <Monogram placement="watermark" tone="navy" />
      <div className="wrap">
        <div className="top">
          <AboutIntro />
          <figure className="map">
            <UsMap />
          </figure>
        </div>
        <div className="path">
          <ExperienceStep
            kicker="In-house experience"
            title="General counsel, AI-driven fintech"
            body="As general counsel of an AI-driven fintech platform, they then served as the company's chief legal officer, working alongside the CEO, board and senior leadership on capital raises, acquirer negotiations, regulatory questions, and technology and data agreements."
          />
        </div>
        <AboutCloser />
      </div>
    </section>
  );
}
