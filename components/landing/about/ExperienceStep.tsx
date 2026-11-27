/** One step on the experience path: kicker, role, description. */
export default function ExperienceStep({ kicker, title, body }: { kicker: string; title: string; body: string }) {
  return (
    <div className="step">
      <div className="n">{kicker}</div>
      <h3>{title}</h3>
      <p>{body}</p>
    </div>
  );
}
