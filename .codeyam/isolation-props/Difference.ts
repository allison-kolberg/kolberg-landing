
type Props = Record<string, never>;

// Scenario data for this component's isolation route (see Difference.render.tsx for
// the ancestor markup the landing CSS needs around it).
export const scenarios: Record<string, Props> = {
  "Default": {},
  "ClickLastPoint": {}
} as unknown as Record<string, Props>;

// Full-width surface: the render sidecar sizes itself to the viewport.
export const captureWidth: number | undefined = undefined;
