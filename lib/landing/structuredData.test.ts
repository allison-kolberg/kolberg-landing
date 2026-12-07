import { describe, it, expect } from "vitest";
import { structuredData, structuredDataJson } from "./structuredData";
import { FIRM_ADDRESS, LINKEDIN_URL, SERVICES } from "./content";
import { INQUIRY_EMAIL } from "./inquiry";
import { SITE_NAME, absoluteUrl } from "./site";

type Node = Record<string, unknown>;
const graph = () => structuredData()["@graph"] as Node[];
const byType = (type: string) => graph().find((n) => n["@type"] === type) as Node;

describe("structuredData", () => {
  // The graph declares the schema.org vocabulary
  it("uses the schema.org context", () => {
    expect(structuredData()["@context"]).toBe("https://schema.org");
  });
  // The graph describes the firm, the attorney and the website
  it("holds a LegalService, a Person and a WebSite", () => {
    expect(graph().map((n) => n["@type"])).toEqual(["LegalService", "Person", "WebSite"]);
  });
  // The firm name matches the site name exactly
  it("names the firm with the site name and legal name", () => {
    const firm = byType("LegalService");
    expect(firm.name).toBe(SITE_NAME);
    expect(firm.legalName).toBe("Kolberg Law and Advisory PLLC");
  });
  // The published address is the same value the footer shows
  it("uses the footer address", () => {
    const address = byType("LegalService").address as Node;
    expect(address.streetAddress).toBe(FIRM_ADDRESS.street);
    expect(address.addressLocality).toBe(FIRM_ADDRESS.city);
    expect(address.addressRegion).toBe("CO");
    expect(address.postalCode).toBe(FIRM_ADDRESS.postalCode);
  });
  // The contact email is the inquiry inbox
  it("uses the inquiry email", () => {
    expect(byType("LegalService").email).toBe(INQUIRY_EMAIL);
  });
  // There is one knowsAbout entry per service on the page
  it("lists one knowsAbout entry per service", () => {
    expect(byType("LegalService").knowsAbout).toEqual(SERVICES.map((s) => s.title));
  });
  // Both the firm and the attorney link to the same LinkedIn profile
  it("links the firm and attorney to LinkedIn", () => {
    expect(byType("LegalService").sameAs).toEqual([LINKEDIN_URL]);
    expect(byType("Person").sameAs).toEqual([LINKEDIN_URL]);
  });
  // The attorney's schools come from the credentials ticker
  it("lists the attorney's schools", () => {
    const schools = (byType("Person").alumniOf as Node[]).map((s) => s.name);
    expect(schools).toEqual(["Harvard Law School", "Yale University"]);
  });
  // The person, firm and website reference each other by id
  it("cross-references nodes by id", () => {
    const firm = byType("LegalService");
    expect(byType("Person").worksFor).toEqual({ "@id": firm["@id"] });
    expect(byType("WebSite").publisher).toEqual({ "@id": firm["@id"] });
  });
  // URLs are absolute and use the trailing-slash home URL
  it("uses the absolute home URL", () => {
    expect(byType("LegalService").url).toBe(absoluteUrl("/"));
    expect(byType("WebSite").url).toBe(absoluteUrl("/"));
  });
  // Facts not printed on the site are never published
  it("omits phone, hours and ratings", () => {
    const json = JSON.stringify(structuredData());
    for (const key of ["telephone", "openingHours", "aggregateRating", "review"]) {
      expect(json).not.toContain(`"${key}"`);
    }
  });
});

describe("structuredDataJson", () => {
  // The inline script content parses back to the same graph
  it("round-trips through JSON", () => {
    expect(JSON.parse(structuredDataJson())).toEqual(structuredData());
  });
  // A less-than sign cannot close the script tag early
  it("escapes less-than signs", () => {
    expect(structuredDataJson()).not.toContain("<");
  });
});
