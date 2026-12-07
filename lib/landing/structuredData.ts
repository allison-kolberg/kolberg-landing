/**
 * schema.org JSON-LD for the site: the firm (LegalService), its attorney
 * (Person) and the website. Every fact here is already printed on the site;
 * nothing is invented (no phone, hours or ratings).
 */
import { CREDENTIALS, FIRM_ADDRESS, LINKEDIN_URL, SERVICES } from "./content";
import { INQUIRY_EMAIL } from "./inquiry";
import { LEGAL_NAME, SITE_DESCRIPTION, SITE_NAME, absoluteUrl } from "./site";

const SCHOOLS = ["Harvard Law School", "Yale University"];

export function structuredData() {
  const home = absoluteUrl("/");
  const firmId = `${home}#firm`;
  const personId = `${home}#allison-kolberg`;
  const websiteId = `${home}#website`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LegalService",
        "@id": firmId,
        name: SITE_NAME,
        legalName: LEGAL_NAME,
        alternateName: "KLA",
        description: SITE_DESCRIPTION,
        url: home,
        logo: `${home}images/monogram-navy.svg`,
        image: `${home}images/hero-signing.jpg`,
        email: INQUIRY_EMAIL,
        address: {
          "@type": "PostalAddress",
          streetAddress: FIRM_ADDRESS.street,
          addressLocality: FIRM_ADDRESS.city,
          addressRegion: FIRM_ADDRESS.regionCode,
          postalCode: FIRM_ADDRESS.postalCode,
          addressCountry: FIRM_ADDRESS.country,
        },
        areaServed: [
          { "@type": "State", name: "Colorado" },
          { "@type": "State", name: "New York" },
          { "@type": "Country", name: "United States" },
        ],
        knowsAbout: SERVICES.map((s) => s.title),
        founder: { "@id": personId },
        employee: { "@id": personId },
        sameAs: [LINKEDIN_URL],
      },
      {
        "@type": "Person",
        "@id": personId,
        name: "Allison Kolberg",
        jobTitle: "Attorney",
        worksFor: { "@id": firmId },
        alumniOf: SCHOOLS.filter((school) => CREDENTIALS.includes(school)).map((name) => ({
          "@type": "CollegeOrUniversity",
          name,
        })),
        sameAs: [LINKEDIN_URL],
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        name: SITE_NAME,
        url: home,
        publisher: { "@id": firmId },
        inLanguage: "en-US",
      },
    ],
  };
}

/** The JSON-LD as a string safe to inline in a <script> tag. */
export function structuredDataJson(): string {
  return JSON.stringify(structuredData()).replace(/</g, "\\u003c");
}
