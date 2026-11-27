import { TESTIMONIALS, type TestimonialData } from "@/lib/landing/content";
import TestimonialsHead from "./testimonials/TestimonialsHead";
import TestimonialCard from "./testimonials/TestimonialCard";

/** Client perspectives: placeholder testimonial slots. */
export default function Testimonials({ testimonials = TESTIMONIALS }: { testimonials?: TestimonialData[] }) {
  return (
    <section id="testimonials" className="quotes">
      <div className="wrap">
        <TestimonialsHead />
        <div className="quote-grid">
          {testimonials.map((t, i) => <TestimonialCard key={i} quote={t.quote} who={t.who} role={t.role} feature={t.feature} />)}
        </div>
      </div>
    </section>
  );
}
