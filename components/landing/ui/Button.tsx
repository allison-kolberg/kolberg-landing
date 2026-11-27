import type { ReactNode } from "react";

export type ButtonVariant = "plain" | "coral" | "dark";

/** Pill link button. `arrow` adds the trailing arrow drawn by CSS. */
export default function Button({ href, variant = "plain", arrow = false, children }: {
  href: string;
  variant?: ButtonVariant;
  arrow?: boolean;
  children: ReactNode;
}) {
  const cls = ["btn", variant !== "plain" && `btn-${variant}`, arrow && "arrow"].filter(Boolean).join(" ");
  return <a className={cls} href={href}>{children}</a>;
}
