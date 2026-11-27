import type Component from "../../components/landing/about/ExperienceStep";
import type { ComponentProps } from "react";

type Props = ComponentProps<typeof Component>;

// Scenario data for this component's isolation route (see ExperienceStep.render.tsx for
// the ancestor markup the landing CSS needs around it).
export const scenarios: Record<string, Props> = {
  "Default": {
    "kicker": "In-house experience",
    "title": "General counsel, AI-driven fintech",
    "body": "As general counsel of an AI-driven fintech platform, they then served as the company's chief legal officer, working alongside the CEO, board and senior leadership on capital raises, acquirer negotiations, regulatory questions, and technology and data agreements."
  }
} as unknown as Record<string, Props>;

// Full-width surface: the render sidecar sizes itself to the viewport.
export const captureWidth: number | undefined = undefined;
