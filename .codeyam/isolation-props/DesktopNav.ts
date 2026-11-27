import type Component from "../../components/landing/header/DesktopNav";
import type { ComponentProps } from "react";

type Props = ComponentProps<typeof Component>;

// Scenario data for this component's isolation route (see DesktopNav.render.tsx for
// the ancestor markup the landing CSS needs around it).
export const scenarios: Record<string, Props> = {
  "Default": {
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
      }
    ],
    "activeKey": ""
  },
  "ServicesActive": {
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
      }
    ],
    "activeKey": "services"
  }
} as unknown as Record<string, Props>;

// Full-width surface: the render sidecar sizes itself to the viewport.
export const captureWidth: number | undefined = undefined;
