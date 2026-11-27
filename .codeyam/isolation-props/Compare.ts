import type Component from "../../components/landing/Compare";
import type { ComponentProps } from "react";

type Props = ComponentProps<typeof Component>;

// Scenario data for this component's isolation route (see Compare.render.tsx for
// the ancestor markup the landing CSS needs around it).
export const scenarios: Record<string, Props> = {
  "Default": {},
  "TwoRows": {
    "rows": [
      {
        "label": "Senior-level expertise",
        "largeFirm": "Yes, often at the partner level only",
        "inHouse": "Depends on the hire",
        "kla": "Yes, on every matter"
      },
      {
        "label": "Overhead you pay for",
        "largeFirm": "High",
        "inHouse": "Salary, benefits, equity",
        "kla": "Minimal"
      }
    ]
  }
} as unknown as Record<string, Props>;

// Full-width surface: the render sidecar sizes itself to the viewport.
export const captureWidth: number | undefined = undefined;
