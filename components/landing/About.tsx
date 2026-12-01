import Monogram from "./ui/Monogram";
import AboutIntro from "./about/AboutIntro";
import UsMap from "./about/UsMap";
import AboutCloser from "./about/AboutCloser";

/** About KLA: Denver intro, US dot map, closing line. */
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
        <AboutCloser />
      </div>
    </section>
  );
}
