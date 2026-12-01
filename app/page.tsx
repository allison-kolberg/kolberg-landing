import SiteHeader from '@/components/landing/SiteHeader';
import Hero from '@/components/landing/Hero';
import Credentials from '@/components/landing/Credentials';
import Position from '@/components/landing/Position';
import Difference from '@/components/landing/Difference';
import Compare from '@/components/landing/Compare';
import Services from '@/components/landing/Services';
import About from '@/components/landing/About';
import Testimonials from '@/components/landing/Testimonials';
import Contact from '@/components/landing/Contact';
import SiteFooter from '@/components/landing/SiteFooter';
import SmoothAnchorScroll from '@/components/landing/SmoothAnchorScroll';
import LandingMain from '@/components/landing/LandingMain';
import { SHOW_TESTIMONIALS } from '@/lib/landing/content';

export default function Home() {
  return (
    <>
      <SiteHeader />
      <LandingMain>
        <Hero />
        <Credentials />
        <Position />
        <Difference />
        <Compare />
        <Services />
        <About />
        {SHOW_TESTIMONIALS && <Testimonials />}
        <Contact />
      </LandingMain>
      <SiteFooter />
      <SmoothAnchorScroll />
    </>
  );
}
