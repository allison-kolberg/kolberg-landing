import type { Metadata, Viewport } from 'next';
import './globals.css';

const TITLE = 'Kolberg Law & Advisory';
const DESCRIPTION =
  'Kolberg Law and Advisory is a Denver-based firm providing fractional general counsel and transactional legal services to growth-stage companies, founders and investors.';

// Absolute base for the link-preview image. Set SITE_URL in the host's
// environment if the site lives somewhere other than kolberglegal.com.
const SITE_URL = process.env.SITE_URL ?? 'https://kolberglegal.com';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: '/' },
  title: TITLE,
  description: DESCRIPTION,
  // Link previews (LinkedIn, iMessage, Slack, email).
  openGraph: {
    type: 'website',
    siteName: TITLE,
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: '/images/hero-signing.jpg', alt: 'Kolberg Law & Advisory' }],
  },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, images: ['/images/hero-signing.jpg'] },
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
      </head>
      <body>{children}</body>
    </html>
  );
}
