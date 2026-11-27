import type Component from "../../components/landing/Credentials";
import type { ComponentProps } from "react";

type Props = ComponentProps<typeof Component>;

// Scenario data for this component's isolation route (see Credentials.render.tsx for
// the ancestor markup the landing CSS needs around it).
export const scenarios: Record<string, Props> = {
  "Default": {},
  "ShortList": {
    "items": [
      "Cleary Gottlieb",
      "Harvard Law School",
      "Admitted in Colorado & New York"
    ]
  }
} as unknown as Record<string, Props>;

// Full-width surface: the render sidecar sizes itself to the viewport.
export const captureWidth: number | undefined = undefined;
