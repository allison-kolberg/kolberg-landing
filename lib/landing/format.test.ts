import { describe, it, expect } from "vitest";
import { padIndex } from "./format";

describe("padIndex", () => {
  // The first item is labelled 01
  it("labels index 0 as 01", () => {
    expect(padIndex(0)).toBe("01");
  });
  // Single-digit ordinals get a leading zero
  it("pads single digit ordinals", () => {
    expect(padIndex(3)).toBe("04");
  });
  // Ordinal 10 needs no padding
  it("leaves two digit ordinals alone", () => {
    expect(padIndex(9)).toBe("10");
  });
  // Three-digit ordinals are not truncated
  it("does not truncate three digit ordinals", () => {
    expect(padIndex(119)).toBe("120");
  });
});
