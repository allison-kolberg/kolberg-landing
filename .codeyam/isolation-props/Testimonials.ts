import type Component from "../../components/landing/Testimonials";
import type { ComponentProps } from "react";

type Props = ComponentProps<typeof Component>;

// Scenario data for this component's isolation route (see Testimonials.render.tsx for
// the ancestor markup the landing CSS needs around it).
export const scenarios: Record<string, Props> = {
  "Default": {},
  "RealQuotes": {
    "testimonials": [
      {
        "quote": "KLA ran our Series B like a big-firm team, but we only ever dealt with one senior lawyer who knew the business.",
        "who": "Dana Whitfield",
        "role": "CEO, Trailhead Analytics",
        "feature": true
      },
      {
        "quote": "Fast, practical and always focused on getting the deal closed.",
        "who": "Marcus Lee",
        "role": "CFO, Summit Outdoor Co."
      },
      {
        "quote": "The first outside counsel who reads our board deck before the call.",
        "who": "Priya Raman",
        "role": "Founder, Ledgerline"
      }
    ]
  }
} as unknown as Record<string, Props>;

// Full-width surface: the render sidecar sizes itself to the viewport.
export const captureWidth: number | undefined = undefined;
