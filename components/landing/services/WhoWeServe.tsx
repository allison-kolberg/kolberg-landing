import IndustryChip from "./IndustryChip";

/** "Who KLA serves" block with industry chips. */
export default function WhoWeServe({ industries }: { industries: string[] }) {
  return (
    <div className="serves">
      <div className="n">WHO</div>
      <h3>Who KLA serves</h3>
      <p>Founder-led and venture-backed companies, private equity-backed businesses, family offices and investors, with particular experience in:</p>
      <div className="chips">{industries.map((l, i) => <IndustryChip key={l} index={i} label={l} />)}</div>
    </div>
  );
}
