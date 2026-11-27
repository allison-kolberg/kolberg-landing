import type Component from "../../components/landing/compare/CompareCell";
import type { ComponentProps } from "react";

type Props = ComponentProps<typeof Component>;

// Scenario data for this component's isolation route (see CompareCell.render.tsx for
// the ancestor markup the landing CSS needs around it).
export const scenarios: Record<string, Props> = {
  "Dim": {
    "label": "Large firm",
    "value": "A team, billed in layers"
  },
  "Kla": {
    "label": "KLA",
    "value": "Yes, on every matter",
    "kla": true
  },
  "KlaLast": {
    "label": "KLA",
    "value": "Minimal",
    "kla": true,
    "last": true
  }
} as unknown as Record<string, Props>;

// Full-width surface: the render sidecar sizes itself to the viewport.
export const captureWidth: number | undefined = undefined;
