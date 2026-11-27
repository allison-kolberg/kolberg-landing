import Logo from "../Logo";

/** Wordmark linking back to the top of the page. */
export default function BrandLink({ label }: { label: string }) {
  return (
    <a className="brand" href="#top" aria-label={label}>
      <Logo />
    </a>
  );
}
