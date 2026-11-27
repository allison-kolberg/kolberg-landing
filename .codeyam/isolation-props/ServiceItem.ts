import type Component from "../../components/landing/services/ServiceItem";
import type { ComponentProps } from "react";

type Props = ComponentProps<typeof Component>;

// Scenario data for this component's isolation route (see ServiceItem.render.tsx for
// the ancestor markup the landing CSS needs around it).
export const scenarios: Record<string, Props> = {
  "First": {
    "index": 0,
    "title": "Fractional general counsel",
    "body": "An embedded legal partner for your leadership team, on a flexible monthly arrangement that scales with your needs."
  },
  "TenthLongTitle": {
    "index": 9,
    "title": "Regulatory, licensing and compliance programs for fintech and payments companies",
    "body": "Money transmission, lending and data-privacy questions, mapped to a practical compliance calendar."
  }
} as unknown as Record<string, Props>;

// Full-width surface: the render sidecar sizes itself to the viewport.
export const captureWidth: number | undefined = undefined;
