import type Component from "../../components/landing/footer/FooterLinkColumn";
import type { ComponentProps } from "react";

type Props = ComponentProps<typeof Component>;

// Scenario data for this component's isolation route (see FooterLinkColumn.render.tsx for
// the ancestor markup the landing CSS needs around it).
export const scenarios: Record<string, Props> = {
  "Firm": {
    "title": "Firm",
    "links": [
      {
        "href": "#difference",
        "label": "The KLA Difference"
      },
      {
        "href": "#about",
        "label": "About"
      }
    ]
  }
} as unknown as Record<string, Props>;

// Full-width surface: the render sidecar sizes itself to the viewport.
export const captureWidth: number | undefined = undefined;
