import Button from "../ui/Button";

/** Bottom of the mobile menu: CTA and location line. */
export default function MobileMenuFoot() {
  return (
    <div className="mnav-foot">
      <Button href="#contact" variant="coral">Let&apos;s talk <span aria-hidden="true">&rarr;</span></Button>
      <p>Denver, Colorado<br />Admitted in Colorado and New York</p>
    </div>
  );
}
