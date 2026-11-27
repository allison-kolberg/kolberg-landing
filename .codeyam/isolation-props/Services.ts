import type Component from "../../components/landing/Services";
import type { ComponentProps } from "react";

type Props = ComponentProps<typeof Component>;

// Scenario data for this component's isolation route (see Services.render.tsx for
// the ancestor markup the landing CSS needs around it).
export const scenarios: Record<string, Props> = {
  "Default": {},
  "TwoServicesTwoIndustries": {
    "services": [
      {
        "title": "Fractional general counsel",
        "body": "An embedded legal partner for your leadership team, on a flexible monthly arrangement that scales with your needs."
      },
      {
        "title": "Mergers and acquisitions",
        "body": "Buy-side and sell-side transactions, from structuring and diligence through negotiation and closing."
      }
    ],
    "industries": [
      "Technology",
      "Financial services"
    ]
  }
} as unknown as Record<string, Props>;

// Full-width surface: the render sidecar sizes itself to the viewport.
export const captureWidth: number | undefined = undefined;
