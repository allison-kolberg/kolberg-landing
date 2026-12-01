import Logo from "../Logo";

/** Wordmark linking back to the top of the page (or to `href`, e.g. the home page from elsewhere). */
export default function BrandLink({ label, href = "#top" }: { label: string; href?: string }) {
  return (
    <a className="brand" href={href} aria-label={label}>
      <Logo />
    </a>
  );
}
