"use client";

import { MOBILE_NAV, NAV, NAV_MARKS } from "@/lib/landing/content";
import { INQUIRY_HREF, brandHref, headerClassName, homeLinks } from "@/lib/landing/nav";
import { useActiveSection } from "@/lib/landing/hooks/useActiveSection";
import { useMobileMenu } from "@/lib/landing/hooks/useMobileMenu";
import { useScrolledPast } from "@/lib/landing/hooks/useScrolledPast";
import BrandLink from "./ui/BrandLink";
import Button from "./ui/Button";
import DesktopNav from "./header/DesktopNav";
import BurgerButton from "./header/BurgerButton";
import MobileMenu from "./header/MobileMenu";

/**
 * Site header (brand, desktop nav, "Let's talk", burger) plus the full-screen
 * mobile menu it opens. The header turns solid once the page leaves the top,
 * and the nav link for the section under the header turns coral. Off the
 * home page (`onHome={false}`), the links point back at the home page's sections.
 */
export default function SiteHeader({ initialMenuOpen = false, onHome = true }: { initialMenuOpen?: boolean; onHome?: boolean }) {
  const solid = useScrolledPast(40);
  const activeKey = useActiveSection(NAV_MARKS);
  const { open, shown, setOpen, burgerRef } = useMobileMenu(initialMenuOpen);
  const nav = homeLinks(NAV, onHome);
  const mobileNav = homeLinks(MOBILE_NAV, onHome);

  return (
    <>
      <header className={headerClassName(solid, open)}>
        <div className="nav">
          <BrandLink label="Kolberg Law and Advisory, home" href={brandHref(onHome)} />
          <div className="nav-right">
            <DesktopNav links={nav} activeKey={activeKey} />
            <Button href={INQUIRY_HREF} variant="coral">Let&apos;s talk</Button>
            <BurgerButton open={open} onToggle={() => setOpen((o) => !o)} buttonRef={burgerRef} />
          </div>
        </div>
      </header>
      <MobileMenu links={mobileNav} activeKey={activeKey} open={open} shown={shown} onClose={() => setOpen(false)} />
    </>
  );
}
