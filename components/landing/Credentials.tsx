import { CREDENTIALS } from "@/lib/landing/content";
import Eyebrow from "./ui/Eyebrow";
import MarqueeTrack from "./credentials/MarqueeTrack";

/** Scrolling 'Trained at' credentials strip. */
export default function Credentials({ items = CREDENTIALS }: { items?: string[] }) {
  return (
    <div className="marquee" aria-label="Background and credentials">
      <Eyebrow className="label">Trained at</Eyebrow>
      <MarqueeTrack items={items} />
    </div>
  );
}
