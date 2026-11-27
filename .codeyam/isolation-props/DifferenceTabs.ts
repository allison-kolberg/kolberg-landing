import type Component from "../../components/landing/difference/DifferenceTabs";
import type { ComponentProps } from "react";

type Props = ComponentProps<typeof Component>;

// Scenario data for this component's isolation route (see DifferenceTabs.render.tsx for
// the ancestor markup the landing CSS needs around it).
export const scenarios: Record<string, Props> = {
  "FirstActive": {
    "titles": [
      "Big-firm pedigree",
      "Business-minded counsel",
      "Technology as a competitive advantage",
      "A fundamentally better economic model"
    ],
    "active": 0
  },
  "SelectThird": {
    "titles": [
      "Big-firm pedigree",
      "Business-minded counsel",
      "Technology as a competitive advantage",
      "A fundamentally better economic model"
    ],
    "active": 0
  }
} as unknown as Record<string, Props>;

// Full-width surface: the render sidecar sizes itself to the viewport.
export const captureWidth: number | undefined = undefined;
