import type Component from "../../components/landing/footer/FooterLegal";
import type { ComponentProps } from "react";

type Props = ComponentProps<typeof Component>;

// Scenario data for this component's isolation route (see FooterLegal.render.tsx for
// the ancestor markup the landing CSS needs around it).
export const scenarios: Record<string, Props> = {
  "ThreeNotices": {
    "notices": [
      {
        "title": "ATTORNEY ADVERTISING.",
        "text": "Prior results do not guarantee a similar outcome.",
        "full": true
      },
      {
        "title": "Confidentiality.",
        "text": "Please do not send confidential or time-sensitive information to KLA through this website or by email until an attorney-client relationship has been established."
      },
      {
        "title": "No guarantee.",
        "text": "Descriptions of services and past work are not predictions or guarantees."
      }
    ]
  }
} as unknown as Record<string, Props>;

// Full-width surface: the render sidecar sizes itself to the viewport.
export const captureWidth: number | undefined = undefined;
