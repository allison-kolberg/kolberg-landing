import type { Metadata } from 'next';
import SiteHeader from '@/components/landing/SiteHeader';
import SiteFooter from '@/components/landing/SiteFooter';
import LandingMain from '@/components/landing/LandingMain';
import InquirySection from '@/components/landing/inquiry/InquirySection';

export const metadata: Metadata = {
  title: 'Start an inquiry | Kolberg Law & Advisory',
  description: 'Tell Kolberg Law and Advisory about your company and your matter. We respond to initial inquiries within two business days.',
  // Trailing slash: the Pages build serves /inquiry/, and the sitemap lists it that way.
  alternates: { canonical: '/inquiry/' },
};

export default function InquiryPage() {
  return (
    <>
      <SiteHeader onHome={false} />
      <LandingMain>
        <InquirySection />
      </LandingMain>
      <SiteFooter onHome={false} />
    </>
  );
}
