import { describe, it, expect } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import StructuredData from "./StructuredData";
import { structuredData } from "@/lib/landing/structuredData";

const render = () => renderToStaticMarkup(<StructuredData />);

describe("StructuredData", () => {
  // It renders exactly one JSON-LD script tag
  it("renders one ld+json script", () => {
    const html = render();
    expect(html.startsWith('<script type="application/ld+json">')).toBe(true);
    expect(html.match(/<script/g)).toHaveLength(1);
  });
  // The script body parses back to the site graph
  it("inlines the structured data graph", () => {
    const body = render().replace(/^<script[^>]*>/, "").replace(/<\/script>$/, "");
    expect(JSON.parse(body)).toEqual(structuredData());
  });
  // Nothing visible is rendered around the script
  it("renders no visible markup", () => {
    expect(render().replace(/<script[^>]*>[\s\S]*<\/script>/, "")).toBe("");
  });
});
