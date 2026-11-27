/**
 * Index of the active item while scrolling through a tall track split into
 * `n` equal slices. Returns null when the track is not taller than the
 * viewport (range <= 0), meaning the caller should keep its current value.
 */
export function activeIndexFromScroll(scrollY: number, top: number, range: number, n: number): number | null {
  if (range <= 0 || n <= 0) return null;
  const p = (scrollY - top) / range;
  return Math.max(0, Math.min(n - 1, Math.floor(p * n)));
}

/** Scroll position that lands in the middle of slice `k` of an `n`-slice track. */
export function jumpScrollTop(top: number, range: number, k: number, n: number): number {
  return top + (range * (k + 0.5)) / n;
}

/**
 * Key of the last section whose top has crossed `threshold` px from the top
 * of the viewport, or "" when none has. Marks are in document order.
 */
export function activeSectionKey(marks: { top: number; key: string }[], threshold = 140): string {
  let key = "";
  for (const m of marks) if (m.top <= threshold) key = m.key;
  return key;
}

/**
 * Current top of each [selector, key] mark, in order, skipping selectors that
 * `topOf` cannot resolve (returns null).
 */
export function sectionTops(marks: [string, string][], topOf: (selector: string) => number | null): { top: number; key: string }[] {
  const out: { top: number; key: string }[] = [];
  for (const [sel, key] of marks) {
    const top = topOf(sel);
    if (top !== null) out.push({ top, key });
  }
  return out;
}
