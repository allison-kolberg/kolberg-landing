"use client";

import { useSmoothAnchorScroll } from "@/lib/landing/hooks/useSmoothAnchorScroll";

/** Mounts the JS in-page anchor scrolling. Renders nothing. */
export default function SmoothAnchorScroll() {
  useSmoothAnchorScroll();
  return null;
}
