import DifferenceTab from "./DifferenceTab";

/** Left-hand list of point titles; selecting one calls `onSelect(index)`. */
export default function DifferenceTabs({ titles, active, onSelect }: { titles: string[]; active: number; onSelect: (k: number) => void }) {
  return (
    <ol className="diff-list" role="tablist" aria-label="The KLA Difference">
      {titles.map((t, k) => <DifferenceTab key={t} index={k} title={t} active={k === active} onSelect={() => onSelect(k)} />)}
    </ol>
  );
}
