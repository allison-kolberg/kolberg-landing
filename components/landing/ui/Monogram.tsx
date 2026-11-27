/** Decorative KLA monogram (background image set in CSS). */
export default function Monogram({ placement, tone }: { placement: "seam" | "watermark" | "closing-mono"; tone: "cream" | "navy" }) {
  return <span className={`${placement} mono mono-${tone}`} aria-hidden="true"></span>;
}
