import { padIndex } from "@/lib/landing/format";

/** Numbered industry chip. */
export default function IndustryChip({ index, label }: { index: number; label: string }) {
  return <div><span>{padIndex(index)}</span>{label}</div>;
}
