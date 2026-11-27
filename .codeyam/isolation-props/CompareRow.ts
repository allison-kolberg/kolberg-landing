import type Component from "../../components/landing/compare/CompareRow";
import type { ComponentProps } from "react";

type Props = ComponentProps<typeof Component>;

// Scenario data for this component's isolation route (see CompareRow.render.tsx for
// the ancestor markup the landing CSS needs around it).
export const scenarios: Record<string, Props> = {
  "Middle": {
    "row": {
      "label": "Who does the work",
      "largeFirm": "A team, billed in layers",
      "inHouse": "One person",
      "kla": "A senior attorney, supported by technology"
    }
  },
  "Last": {
    "row": {
      "label": "Overhead you pay for",
      "largeFirm": "High",
      "inHouse": "Salary, benefits, equity",
      "kla": "Minimal"
    },
    "last": true
  }
} as unknown as Record<string, Props>;

// Full-width surface: the render sidecar sizes itself to the viewport.
export const captureWidth: number | undefined = undefined;
