import type Component from "../../components/landing/compare/CompareTable";
import type { ComponentProps } from "react";

type Props = ComponentProps<typeof Component>;

// Scenario data for this component's isolation route (see CompareTable.render.tsx for
// the ancestor markup the landing CSS needs around it).
export const scenarios: Record<string, Props> = {
  "ThreeRows": {
    "rows": [
      {
        "label": "Senior-level expertise",
        "largeFirm": "Yes, often at the partner level only",
        "inHouse": "Depends on the hire",
        "kla": "Yes, on every matter"
      },
      {
        "label": "Who does the work",
        "largeFirm": "A team, billed in layers",
        "inHouse": "One person",
        "kla": "A senior attorney, supported by technology"
      },
      {
        "label": "Overhead you pay for",
        "largeFirm": "High",
        "inHouse": "Salary, benefits, equity",
        "kla": "Minimal"
      }
    ]
  },
  "SingleRow": {
    "rows": [
      {
        "label": "Senior-level expertise",
        "largeFirm": "Yes, often at the partner level only",
        "inHouse": "Depends on the hire",
        "kla": "Yes, on every matter"
      }
    ]
  }
} as unknown as Record<string, Props>;

// Full-width surface: the render sidecar sizes itself to the viewport.
export const captureWidth: number | undefined = undefined;
