import type { ReactNode } from "react";

/** Small uppercase kicker above a section title. */
export default function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={className ? `eyebrow ${className}` : "eyebrow"}>{children}</div>;
}
