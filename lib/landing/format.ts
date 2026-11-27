/** Two-digit, 1-based ordinal label for a zero-based index: 0 -> "01". */
export function padIndex(i: number): string {
  return String(i + 1).padStart(2, "0");
}
