import { INDUSTRIES, SERVICES, type ServiceData } from "@/lib/landing/content";
import ServicesIntro from "./services/ServicesIntro";
import ServiceItem from "./services/ServiceItem";
import WhoWeServe from "./services/WhoWeServe";

/** What we do: five service areas plus who KLA serves. */
export default function Services({ services = SERVICES, industries = INDUSTRIES }: { services?: ServiceData[]; industries?: string[] }) {
  return (
    <section id="services" className="services">
      <div className="wrap grid">
        <ServicesIntro />
        <div>
          {services.map((s, i) => <ServiceItem key={s.title} index={i} title={s.title} body={s.body} />)}
          <WhoWeServe industries={industries} />
        </div>
      </div>
    </section>
  );
}
