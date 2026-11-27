import type { CompareRowData } from "@/lib/landing/content";
import CompareRow from "./CompareRow";

/** Large firm vs in-house hire vs KLA grid. */
export default function CompareTable({ rows }: { rows: CompareRowData[] }) {
  return (
    <div className="ctable" role="table" aria-label="Comparison of a traditional large firm, a full-time in-house hire and KLA">
      <div className="colh" aria-hidden="true"></div>
      <div className="colh" role="columnheader">Large firm</div>
      <div className="colh" role="columnheader">In-house hire</div>
      <div className="colh kla" role="columnheader">KLA</div>
      {rows.map((r, i) => <CompareRow key={r.label} row={r} last={i === rows.length - 1} />)}
    </div>
  );
}
