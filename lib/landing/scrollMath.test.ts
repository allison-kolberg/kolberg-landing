import { describe, it, expect } from "vitest";
import { activeIndexFromScroll, jumpScrollTop, activeSectionKey, sectionTops } from "./scrollMath";

describe("activeIndexFromScroll", () => {
  // Before the track starts the first item is active
  it("clamps to 0 above the track", () => {
    expect(activeIndexFromScroll(0, 1000, 3000, 4)).toBe(0);
  });
  // Each quarter of the range selects the next of four items
  it("picks the slice under the scroll position", () => {
    expect(activeIndexFromScroll(1000 + 750, 1000, 3000, 4)).toBe(1);
    expect(activeIndexFromScroll(1000 + 1600, 1000, 3000, 4)).toBe(2);
  });
  // A slice boundary belongs to the following slice
  it("assigns a boundary to the next slice", () => {
    expect(activeIndexFromScroll(1000 + 2250, 1000, 3000, 4)).toBe(3);
  });
  // Past the end of the track the last item stays active
  it("clamps to the last index below the track", () => {
    expect(activeIndexFromScroll(99999, 1000, 3000, 4)).toBe(3);
  });
  // A track no taller than the viewport yields no index
  it("returns null when range is not positive", () => {
    expect(activeIndexFromScroll(500, 0, 0, 4)).toBeNull();
    expect(activeIndexFromScroll(500, 0, -10, 4)).toBeNull();
  });
  // An empty list yields no index
  it("returns null when there are no items", () => {
    expect(activeIndexFromScroll(500, 0, 1000, 0)).toBeNull();
  });
});

describe("jumpScrollTop", () => {
  // The target is the middle of the requested slice
  it("targets the middle of slice k", () => {
    expect(jumpScrollTop(1000, 4000, 0, 4)).toBe(1500);
    expect(jumpScrollTop(1000, 4000, 3, 4)).toBe(4500);
  });
  // Jumping to a slice and reading it back selects the same slice
  it("round trips through activeIndexFromScroll", () => {
    for (let k = 0; k < 4; k++) {
      expect(activeIndexFromScroll(jumpScrollTop(800, 2400, k, 4), 800, 2400, 4)).toBe(k);
    }
  });
  // A zero range targets the track top
  it("returns top when range is zero", () => {
    expect(jumpScrollTop(700, 0, 2, 4)).toBe(700);
  });
});

describe("activeSectionKey", () => {
  const marks = (tops: number[]) =>
    ["difference", "difference", "services", "about", "testimonials", ""].map((key, i) => ({ key, top: tops[i] }));
  // At the top of the page no section is highlighted
  it("returns empty string when no section crossed the threshold", () => {
    expect(activeSectionKey(marks([500, 900, 1500, 2000, 2500, 3000]))).toBe("");
  });
  // The last crossed section wins
  it("returns the last section above the threshold", () => {
    expect(activeSectionKey(marks([-900, -100, 100, 800, 1500, 2000]))).toBe("services");
  });
  // A section exactly at the threshold counts as crossed
  it("treats top equal to threshold as crossed", () => {
    expect(activeSectionKey(marks([140, 900, 1500, 2000, 2500, 3000]))).toBe("difference");
  });
  // Reaching the contact section clears the highlight
  it("clears the highlight at a mark with an empty key", () => {
    expect(activeSectionKey(marks([-5000, -4000, -3000, -2000, -1000, 0]))).toBe("");
  });
  // A custom threshold is honored
  it("honors a custom threshold", () => {
    expect(activeSectionKey([{ key: "a", top: 50 }], 10)).toBe("");
    expect(activeSectionKey([{ key: "a", top: 50 }], 60)).toBe("a");
  });
  // No marks means no highlight
  it("returns empty string for no marks", () => {
    expect(activeSectionKey([])).toBe("");
  });
});

describe("sectionTops", () => {
  const marks: [string, string][] = [["#difference", "difference"], [".compare", "difference"], ["#contact", ""]];
  // Every resolvable selector yields its top with its key, in order
  it("returns tops in mark order", () => {
    const tops: Record<string, number> = { "#difference": -50, ".compare": 300, "#contact": 900 };
    expect(sectionTops(marks, (s) => tops[s])).toEqual([
      { top: -50, key: "difference" }, { top: 300, key: "difference" }, { top: 900, key: "" },
    ]);
  });
  // Selectors missing from the page are skipped
  it("skips unresolved selectors", () => {
    expect(sectionTops(marks, (s) => (s === ".compare" ? null : 10))).toEqual([
      { top: 10, key: "difference" }, { top: 10, key: "" },
    ]);
  });
  // A top of zero is kept, not treated as missing
  it("keeps a zero top", () => {
    expect(sectionTops([["#a", "a"]], () => 0)).toEqual([{ top: 0, key: "a" }]);
  });
  // No marks gives no tops
  it("returns an empty list for no marks", () => {
    expect(sectionTops([], () => 1)).toEqual([]);
  });
  // Combined with activeSectionKey it picks the crossed section
  it("feeds activeSectionKey", () => {
    const tops: Record<string, number> = { "#difference": -50, ".compare": 100, "#contact": 900 };
    expect(activeSectionKey(sectionTops(marks, (s) => tops[s]))).toBe("difference");
  });
});
