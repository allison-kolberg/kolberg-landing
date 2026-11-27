import type Component from "../../components/landing/ui/Eyebrow";
import type { ComponentProps } from "react";

type Props = ComponentProps<typeof Component>;

// Scenario data for this component's isolation route (see Eyebrow.render.tsx for
// the ancestor markup the landing CSS needs around it).
export const scenarios: Record<string, Props> = {
  "Default": {
    "children": "The KLA Difference"
  },
  "MarqueeLabel": {
    "children": "Trained at",
    "className": "label"
  }
} as unknown as Record<string, Props>;

// Full-width surface: the render sidecar sizes itself to the viewport.
export const captureWidth: number | undefined = undefined;
