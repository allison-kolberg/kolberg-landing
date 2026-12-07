import { structuredDataJson } from "@/lib/landing/structuredData";

/** schema.org JSON-LD for search engines and AI answer tools. Renders nothing visible. */
export default function StructuredData() {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: structuredDataJson() }} />;
}
