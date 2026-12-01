import { describe, it, expect } from "vitest";
import { INQUIRY_EMAIL, INQUIRY_EMAIL_SUBJECT, INQUIRY_FORM_EMBED, INQUIRY_MAILTO } from "./inquiry";

describe("INQUIRY_MAILTO", () => {
  // The email link addresses the firm's inbox
  it("addresses the firm email", () => {
    expect(INQUIRY_MAILTO.startsWith(`mailto:${INQUIRY_EMAIL}?`)).toBe(true);
  });
  // The subject line is pre-filled and URL-encoded
  it("pre-fills the encoded subject", () => {
    expect(INQUIRY_EMAIL_SUBJECT).toBe("Request for information about KLA");
    expect(INQUIRY_MAILTO).toBe("mailto:info@kolberglegal.com?subject=Request%20for%20information%20about%20KLA");
  });
  // The encoded subject decodes back to the original
  it("round-trips the subject", () => {
    const subject = new URL(INQUIRY_MAILTO).searchParams.get("subject");
    expect(subject).toBe(INQUIRY_EMAIL_SUBJECT);
  });
});

describe("INQUIRY_FORM_EMBED", () => {
  // The embed uses Google's embeddable view
  it("is the embedded Google Forms view", () => {
    expect(INQUIRY_FORM_EMBED.startsWith("https://docs.google.com/forms/")).toBe(true);
    expect(INQUIRY_FORM_EMBED.endsWith("viewform?embedded=true")).toBe(true);
  });
});
