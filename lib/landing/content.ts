/** Static copy for the Kolberg landing. Pure data, no rendering. */
import { mobileNavLinks } from "./nav";

export type NavLink = { href: string; label: string };

/** Office address, shown in the footer and published in the structured data. */
export const FIRM_ADDRESS = {
  street: "1001 Bannock St. #1135",
  city: "Denver",
  region: "Colorado",
  regionCode: "CO",
  postalCode: "80204",
  country: "US",
};

/** Allison Kolberg's LinkedIn profile: the footer icon link and the structured data's sameAs. */
export const LINKEDIN_URL = "https://www.linkedin.com/in/allison-kolberg";

export const NAV: NavLink[] = [
  { href: "#difference", label: "The KLA Difference" },
  { href: "#services", label: "What We Do" },
  { href: "#about", label: "About" },
];
/**
 * The "In their words" testimonials section. Off until real client quotes
 * replace the placeholders in TESTIMONIALS below; set to true to show the
 * section and its mobile-menu link again.
 */
export const SHOW_TESTIMONIALS = false;

export const MOBILE_NAV: NavLink[] = mobileNavLinks(NAV, SHOW_TESTIMONIALS);

/**
 * Sections that drive the nav highlight: [selector, key]. "How KLA compares"
 * has no link of its own, so it counts as The KLA Difference; Contact clears it.
 */
export const NAV_MARKS: [string, string][] = [
  ["#difference", "difference"], [".compare", "difference"], ["#services", "services"],
  ["#about", "about"], ["#testimonials", "testimonials"], ["#contact", ""],
];

export const CREDENTIALS: string[] = [
  "Cleary Gottlieb", "Hogan Lovells", "Faegre Drinker", "Harvard Law School", "Yale University",
  "Admitted in Colorado & New York",
];


export type CompareRowData = { label: string; largeFirm: string; inHouse: string; kla: string };

export const COMPARE_ROWS: CompareRowData[] = [
  { label: "Senior-level expertise", largeFirm: "Yes, often at the partner level only", inHouse: "Depends on the hire", kla: "Yes, on every matter" },
  { label: "Who does the work", largeFirm: "A team, billed in layers", inHouse: "One person", kla: "A senior attorney, supported by technology" },
  { label: "Scales with your needs", largeFirm: "Yes, at high cost", inHouse: "No, fixed salary", kla: "Yes, up or down, by design" },
  { label: "Knows your business", largeFirm: "Varies", inHouse: "Yes", kla: "Yes, as an embedded partner" },
  { label: "Overhead you pay for", largeFirm: "Pyramid model", inHouse: "Salary, benefits, equity", kla: "Minimum to support outcomes" },
];

export type ServiceData = { title: string; body: string };

export const SERVICES: ServiceData[] = [
  { title: "Fractional general counsel", body: "An embedded legal partner for your leadership team, on a flexible monthly arrangement that scales with your needs." },
  { title: "Mergers and acquisitions", body: "Buy-side and sell-side transactions, from structuring and diligence through negotiation and closing." },
  { title: "Financings and capital raises", body: "Equity and venture financings, investor agreements, SAFEs, and side letters." },
  { title: "Agreements and advice", body: "SaaS, data licensing, joint venture and vendor agreements, and practical guidance on the responsible use of AI." },
  { title: "Board counsel and governance", body: "Entity formation, operating and shareholder agreements, and corporate housekeeping that holds up in diligence." },
];

export const INDUSTRIES: string[] = ["Technology", "Financial services", "Outdoor recreation", "Sports & entertainment"];

export type TestimonialData = { quote: string; who: string; role: string; feature?: boolean };

export const TESTIMONIALS: TestimonialData[] = [
  { quote: "[Client testimonial placeholder. A longer quote about working with KLA on a key transaction goes here.]", who: "[Client name]", role: "[Title, Company]", feature: true },
  { quote: "[Client testimonial placeholder. A short quote goes here.]", who: "[Client name]", role: "[Title, Company]" },
  { quote: "[Client testimonial placeholder. A short quote goes here.]", who: "[Client name]", role: "[Title, Company]" },
];

export const FOOTER_FIRM_LINKS: NavLink[] = [
  { href: "#difference", label: "The KLA Difference" },
  { href: "#about", label: "About" },
];
export const FOOTER_SERVICE_LINKS: NavLink[] = SERVICES.map((s) => ({ href: "#services", label: s.title }));

export type LegalNoticeData = { title: string; text: string; full?: boolean };

export const LEGAL_NOTICES: LegalNoticeData[] = [
  { title: "ATTORNEY ADVERTISING.", text: "Prior results do not guarantee a similar outcome.", full: true },
  { title: "No legal advice or attorney-client relationship.", text: 'The information on this website is provided for general informational purposes only. It is not legal advice and does not create an attorney-client relationship between you and Kolberg Law and Advisory PLLC ("KLA"). An attorney-client relationship is formed only after KLA has confirmed in a signed engagement agreement that it will represent you. Do not rely on anything on this website as a substitute for advice from a qualified attorney about your specific situation.' },
  { title: "Confidentiality.", text: "Please do not send confidential or time-sensitive information to KLA through this website or by email until an attorney-client relationship has been established. Messages sent to KLA before that time may not be privileged or confidential." },
  { title: "Jurisdictions.", text: "KLA's attorney is admitted to practice in Colorado and New York. KLA does not provide advice on the laws of any other jurisdiction except where permitted, and may work with qualified local counsel where a matter requires it." },
  { title: "Use of technology.", text: "KLA uses artificial intelligence and other technology tools to support its work. All legal work product is reviewed by a licensed attorney, who remains responsible for it, and client information is handled in accordance with KLA's confidentiality obligations." },
  { title: "Past experience.", text: "Descriptions of past experience and client types are general and do not identify any client's confidential information." },
  { title: "No guarantee.", text: "Descriptions of services and past work are not predictions or guarantees. The outcome of any matter depends on its specific facts and circumstances." },
];
