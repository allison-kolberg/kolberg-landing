"use client";

import { MOBILE_NAV, NAV, NAV_MARKS } from "@/lib/landing/content";
import { headerClassName } from "@/lib/landing/nav";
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
 * and the nav link for the section under the header turns coral.
 */
export default function SiteHeader({ initialMenuOpen = false }: { initialMenuOpen?: boolean }) {
  const solid = useScrolledPast(40);
  const activeKey = useActiveSection(NAV_MARKS);
  const { open, shown, setOpen, burgerRef } = useMobileMenu(initialMenuOpen);

  return (
    <>
      <header className={headerClassName(solid, open)}>
        <div className="nav">
          <BrandLink label="Kolberg Law and Advisory, home" />
          <div className="nav-right">
            <DesktopNav links={NAV} activeKey={activeKey} />
            <Button href="#contact" variant="coral">Let&apos;s talk</Button>
            <BurgerButton open={open} onToggle={() => setOpen((o) => !o)} buttonRef={burgerRef} />
          </div>
        </div>
      </header>
      <MobileMenu links={MOBILE_NAV} activeKey={activeKey} open={open} shown={shown} onClose={() => setOpen(false)} />
    </>
  );
}
