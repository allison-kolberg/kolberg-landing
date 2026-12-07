import type { Metadata, Viewport } from 'next';
import './globals.css';
import { SEARCH_TITLE, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from '@/lib/landing/site';
import StructuredData from '@/components/seo/StructuredData';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: '/' },
  title: SEARCH_TITLE,
  description: SITE_DESCRIPTION,
  // Link previews (LinkedIn, iMessage, Slack, email).
  openGraph: {
    type: 'website',
    siteName: SITE_NAME,
    title: SEARCH_TITLE,
    description: SITE_DESCRIPTION,
    images: [{ url: '/images/hero-signing.jpg', width: 1600, height: 1200, alt: SITE_NAME }],
  },
  twitter: { card: 'summary_large_image', title: SEARCH_TITLE, description: SITE_DESCRIPTION, images: ['/images/hero-signing.jpg'] },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  colorScheme: 'light',
};

// Only the families the page uses (see the font variables at the top of
// globals.css): Manrope, Source Serif 4, Lexend Exa (footer wordmark) and
// Fraunces Light (the credentials ticker).
const FONTS_HREF =
  'https://fonts.googleapis.com/css2?family=Manrope:wght@300;400;500;600&family=Fraunces:opsz,wght@9..144,300&family=Source+Serif+4:ital,opsz,wght@0,8..60,400;0,8..60,500;1,8..60,400&family=Lexend+Exa:wght@400&display=swap';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link href={FONTS_HREF} rel="stylesheet" />
        <StructuredData />
      </head>
      <body>{children}</body>
    </html>
  );
}
