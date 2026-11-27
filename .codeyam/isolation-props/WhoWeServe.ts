import type Component from "../../components/landing/services/WhoWeServe";
import type { ComponentProps } from "react";

type Props = ComponentProps<typeof Component>;

// Scenario data for this component's isolation route (see WhoWeServe.render.tsx for
// the ancestor markup the landing CSS needs around it).
export const scenarios: Record<string, Props> = {
  "Default": {
    "industries": [
      "Technology",
      "Financial services",
      "Outdoor recreation",
      "Sports & entertainment"
    ]
  },
  "OneIndustry": {
    "industries": [
      "Technology"
    ]
  }
} as unknown as Record<string, Props>;

// Full-width surface: the render sidecar sizes itself to the viewport.
export const captureWidth: number | undefined = undefined;
