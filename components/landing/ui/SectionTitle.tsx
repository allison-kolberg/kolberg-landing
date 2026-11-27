import type { ReactNode } from "react";

/**
 * Section h2: a lead phrase and an optional muted accent phrase in a <span>.
 * A string lead is emitted with its trailing space as ONE text node, exactly
 * like the original HTML; `{lead} <span>` would split it in two and Chromium
 * rasterizes the split run slightly differently.
 */
export default function SectionTitle({ lead, accent }: { lead: ReactNode; accent?: ReactNode }) {
  if (accent === undefined) return <h2>{lead}</h2>;
  return <h2>{typeof lead === "string" ? `${lead} ` : <>{lead}{" "}</>}<span>{accent}</span></h2>;
}
