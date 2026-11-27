/** One quote card; `feature` makes it the large lead card. */
export default function TestimonialCard({ quote, who, role, feature = false }: { quote: string; who: string; role: string; feature?: boolean }) {
  return (
    <figure className={feature ? "quote feature" : "quote"}>
      <span className="qmark" aria-hidden="true">&ldquo;</span>
      <blockquote>{quote}</blockquote>
      <figcaption><span className="who">{who}</span><span className="role">{role}</span></figcaption>
    </figure>
  );
}
