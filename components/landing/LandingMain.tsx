import type { ReactNode } from "react";

/** The page's <main> landmark; its id is the "#top" anchor target. */
export default function LandingMain({ children }: { children: ReactNode }) {
  return <main id="top">{children}</main>;
}
