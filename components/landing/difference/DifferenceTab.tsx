import { padIndex } from "@/lib/landing/format";

/** One numbered point title in the Difference tab list. */
export default function DifferenceTab({ index, title, active, onSelect }: { index: number; title: string; active: boolean; onSelect: () => void }) {
  return (
    <li>
      <button
        className={active ? "active" : undefined}
        role="tab"
        aria-selected={active ? "true" : "false"}
        onClick={onSelect}
      >
        <span className="n">{padIndex(index)}</span>
        <span className="t">{title}</span>
      </button>
    </li>
  );
}
