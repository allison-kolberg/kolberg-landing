import type Component from "../../components/landing/ui/SectionTitle";
import type { ComponentProps } from "react";

type Props = ComponentProps<typeof Component>;

// Scenario data for this component's isolation route (see SectionTitle.render.tsx for
// the ancestor markup the landing CSS needs around it).
export const scenarios: Record<string, Props> = {
  "WithAccent": {
    "lead": "The same caliber of counsel,",
    "accent": "built differently."
  },
  "LeadOnly": {
    "lead": "In their words."
  }
} as unknown as Record<string, Props>;

// Full-width surface: the render sidecar sizes itself to the viewport.
export const captureWidth: number | undefined = undefined;
