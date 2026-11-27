import type Component from "../../components/landing/footer/LegalNotice";
import type { ComponentProps } from "react";

type Props = ComponentProps<typeof Component>;

// Scenario data for this component's isolation route (see LegalNotice.render.tsx for
// the ancestor markup the landing CSS needs around it).
export const scenarios: Record<string, Props> = {
  "Regular": {
    "title": "Confidentiality.",
    "text": "Please do not send confidential or time-sensitive information to KLA through this website or by email until an attorney-client relationship has been established."
  },
  "FullWidth": {
    "title": "ATTORNEY ADVERTISING.",
    "text": "Prior results do not guarantee a similar outcome.",
    "full": true
  }
} as unknown as Record<string, Props>;

// Full-width surface: the render sidecar sizes itself to the viewport.
export const captureWidth: number | undefined = undefined;
