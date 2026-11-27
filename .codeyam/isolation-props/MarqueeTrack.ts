import type Component from "../../components/landing/credentials/MarqueeTrack";
import type { ComponentProps } from "react";

type Props = ComponentProps<typeof Component>;

// Scenario data for this component's isolation route (see MarqueeTrack.render.tsx for
// the ancestor markup the landing CSS needs around it).
export const scenarios: Record<string, Props> = {
  "Default": {
    "items": [
      "Cleary Gottlieb",
      "Hogan Lovells",
      "Faegre Drinker",
      "Harvard Law School",
      "Yale University",
      "Admitted in Colorado & New York"
    ]
  }
} as unknown as Record<string, Props>;

// Full-width surface: the render sidecar sizes itself to the viewport.
export const captureWidth: number | undefined = undefined;
