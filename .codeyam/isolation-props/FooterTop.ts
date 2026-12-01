
type Props = { onHome?: boolean };

// Scenario data for this component's isolation route (see FooterTop.render.tsx for
// the ancestor markup the landing CSS needs around it). OffHome is the footer as
// the inquiry page shows it: links point back at the home page's sections.
export const scenarios: Record<string, Props> = {
  "Default": {}};

// Full-width surface: the render sidecar sizes itself to the viewport.
export const captureWidth: number | undefined = undefined;
