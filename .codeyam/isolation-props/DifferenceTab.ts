import type Component from "../../components/landing/difference/DifferenceTab";
import type { ComponentProps } from "react";

type Props = ComponentProps<typeof Component>;

// Scenario data for this component's isolation route (see DifferenceTab.render.tsx for
// the ancestor markup the landing CSS needs around it).
export const scenarios: Record<string, Props> = {
  "Inactive": {
    "index": 1,
    "title": "In-house experience",
    "active": false
  },
  "Active": {
    "index": 0,
    "title": "Big-firm pedigree",
    "active": true
  },
  "ClickToActivate": {
    "index": 1,
    "title": "In-house experience",
    "active": false
  }
} as unknown as Record<string, Props>;

// Full-width surface: the render sidecar sizes itself to the viewport.
export const captureWidth: number | undefined = undefined;
