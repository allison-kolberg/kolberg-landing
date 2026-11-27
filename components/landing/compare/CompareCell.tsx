/** One comparison cell; `label` is the column name shown on narrow screens. */
export default function CompareCell({ label, value, kla = false, last = false }: { label: string; value: string; kla?: boolean; last?: boolean }) {
  const cls = kla ? (last ? "kla last" : "kla") : "dim";
  return <div className={cls}><span className="cell-label">{label}</span>{value}</div>;
}
