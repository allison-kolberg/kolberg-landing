import type Component from "../../components/landing/testimonials/TestimonialCard";
import type { ComponentProps } from "react";

type Props = ComponentProps<typeof Component>;

// Scenario data for this component's isolation route (see TestimonialCard.render.tsx for
// the ancestor markup the landing CSS needs around it).
export const scenarios: Record<string, Props> = {
  "Feature": {
    "quote": "KLA ran our Series B like a big-firm team, but we only ever dealt with one senior lawyer who knew the business.",
    "who": "Dana Whitfield",
    "role": "CEO, Trailhead Analytics",
    "feature": true
  },
  "Regular": {
    "quote": "Fast, practical and always focused on getting the deal closed.",
    "who": "Marcus Lee",
    "role": "CFO, Summit Outdoor Co."
  },
  "LongQuote": {
    "quote": "We came to KLA mid-diligence with a buyer pushing hard on reps, an earn-out nobody liked and a board that wanted answers by Friday. Within a week we had a clean disclosure schedule, a restructured earn-out the buyer accepted, and a board memo our investors still quote back to us. It felt like having a top-tier deal team, without the layers.",
    "who": "Alexandra Montgomery-Vasquez",
    "role": "Co-founder and Chief Executive Officer, Front Range Outfitters Holdings"
  }
} as unknown as Record<string, Props>;

// Full-width surface: the render sidecar sizes itself to the viewport.
export const captureWidth: number | undefined = undefined;
