import { COMPARE_ROWS, type CompareRowData } from "@/lib/landing/content";
import CompareIntro from "./compare/CompareIntro";
import CompareTable from "./compare/CompareTable";

/** How KLA compares: large firm vs in-house hire vs KLA table. */
export default function Compare({ rows = COMPARE_ROWS }: { rows?: CompareRowData[] }) {
  return (
    <section className="compare">
      <div className="wrap">
        <CompareIntro />
        <CompareTable rows={rows} />
      </div>
    </section>
  );
}
