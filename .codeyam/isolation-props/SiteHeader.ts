
type Props = { onHome?: boolean };

// Scenario data for this component's isolation route (see SiteHeader.render.tsx for
// the ancestor markup the landing CSS needs around it). OffHome is the header as
// the inquiry page shows it: links point back at the home page's sections.
export const scenarios: Record<string, Props> = {
  "Default": {},
  "BurgerTap": {}};

// Full-width surface: the render sidecar sizes itself to the viewport.
export const captureWidth: number | undefined = undefined;
