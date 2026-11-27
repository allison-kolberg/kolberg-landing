/** Infinite-scroll track: the items, then an aria-hidden copy for the seamless loop. */
export default function MarqueeTrack({ items }: { items: string[] }) {
  return (
    <div className="viewport">
      <div className="track">
        {items.map((t) => <span key={t}>{t}</span>)}
        {items.map((t) => <span key={`dup-${t}`} aria-hidden="true">{t}</span>)}
      </div>
    </div>
  );
}
