import type Component from "../../components/landing/header/MobileMenu";
import type { ComponentProps } from "react";

type Props = ComponentProps<typeof Component>;

// Scenario data for this component's isolation route (see MobileMenu.render.tsx for
// the ancestor markup the landing CSS needs around it).
export const scenarios: Record<string, Props> = {
  "Open": {
    "links": [
      {
        "href": "#difference",
        "label": "The KLA Difference"
      },
      {
        "href": "#services",
        "label": "What We Do"
      },
      {
        "href": "#about",
        "label": "About"
      },
      {
        "href": "#testimonials",
        "label": "Testimonials"
      }
    ],
    "activeKey": "",
    "open": true,
    "shown": true
  },
  "AboutActiveHover": {
    "links": [
      {
        "href": "#difference",
        "label": "The KLA Difference"
      },
      {
        "href": "#services",
        "label": "What We Do"
      },
      {
        "href": "#about",
        "label": "About"
      },
      {
        "href": "#testimonials",
        "label": "Testimonials"
      }
    ],
    "activeKey": "about",
    "open": true,
    "shown": true
  }
} as unknown as Record<string, Props>;

// Full-width surface: the render sidecar sizes itself to the viewport.
export const captureWidth: number | undefined = undefined;
