import type Component from "../../components/landing/difference/DifferencePanel";
import type { ComponentProps } from "react";

type Props = ComponentProps<typeof Component>;

// Scenario data for this component's isolation route (see DifferencePanel.render.tsx for
// the ancestor markup the landing CSS needs around it).
export const scenarios: Record<string, Props> = {
  "Active": {
    "index": 1,
    "title": "Business-minded counsel",
    "body": [
      "A lawyer who only answers legal questions leaves the real work to you. KLA starts with your commercial objectives, weighs risk in the context of your business, and focuses on getting the deal done.",
      "Its in-house experience as general counsel of a fast-growing, AI-driven company means advice that reflects how operators think."
    ],
    "active": true
  }
} as unknown as Record<string, Props>;

// Full-width surface: the render sidecar sizes itself to the viewport.
export const captureWidth: number | undefined = undefined;
