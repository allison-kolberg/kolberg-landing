import type Component from "../../components/landing/ui/Button";
import type { ComponentProps } from "react";

type Props = ComponentProps<typeof Component>;

// Scenario data for this component's isolation route (see Button.render.tsx for
// the ancestor markup the landing CSS needs around it).
export const scenarios: Record<string, Props> = {
  "CoralArrow": {
    "href": "#contact",
    "variant": "coral",
    "arrow": true,
    "children": "Schedule an introductory conversation"
  },
  "Dark": {
    "href": "#contact",
    "variant": "dark",
    "arrow": true,
    "children": "Let's talk"
  },
  "Plain": {
    "href": "#contact",
    "children": "Let's talk"
  }
} as unknown as Record<string, Props>;

// Full-width surface: the render sidecar sizes itself to the viewport.
export const captureWidth: number | undefined = undefined;
