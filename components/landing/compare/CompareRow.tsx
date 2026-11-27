import type { CompareRowData } from "@/lib/landing/content";
import CompareCell from "./CompareCell";

/** Row header plus the three option cells (grid children, no wrapper). */
export default function CompareRow({ row, last = false }: { row: CompareRowData; last?: boolean }) {
  return (
    <>
      <div className="rowh" role="rowheader">{row.label}</div>
      <CompareCell label="Large firm" value={row.largeFirm} />
      <CompareCell label="In-house hire" value={row.inHouse} />
      <CompareCell label="KLA" value={row.kla} kla last={last} />
    </>
  );
}
