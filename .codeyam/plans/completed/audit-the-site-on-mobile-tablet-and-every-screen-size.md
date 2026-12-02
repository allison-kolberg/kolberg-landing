---
title: "Audit the site on mobile, tablet and every screen size"
mode: ui
createdAt: "2026-12-01T22:40:52Z"
source: manual
---

## Goal

Make sure kolberglegal.com looks right and works well on every common device and
screen size, not just the four sizes captured today (Desktop 1440, Laptop 1280,
Tablet 768, Mobile 390). Find and fix anything that breaks, overlaps, overflows
or becomes hard to read or tap.

## Pages in scope

- Home page (`app/page.tsx`): Header, Hero, Credentials, Position, The KLA
  Difference (scroll-driven track), How KLA compares (table), Services, About,
  Contact, Footer. Testimonials is hidden, so it is out of scope unless re-enabled.
- Inquiry page (`app/inquiry/page.tsx`): the embedded Google intake form and the
  email fallback.

## Screen sizes to check

Small phone 320x568, standard phone 375x667, current phone 390x844, large phone
430x932, phone landscape 844x390, small tablet 600x960, tablet portrait 768x1024,
tablet landscape 1024x768, small laptop 1280x800, desktop 1440x900, wide desktop
1920x1080, ultra-wide 2560x1440.

## What to check at each size

1. No horizontal scrolling or content cut off at the right edge.
2. Text stays readable: no overlap, no awkward one-word lines in headings.
3. Images (hero photo, monograms, About watermark/map) scale and never cover text.
4. The Difference track: every point is reachable by scrolling and by tapping
   its tab, the sticky panel never hides content, and landscape phones work.
5. The comparison table reads cleanly on narrow screens (stacking or scrolling is
   intentional, not accidental).
6. The header and mobile menu open, close and scroll lock correctly. Every menu
   link jumps to the right section and isn't hidden under the fixed header.
7. Tap targets (buttons, links, menu items) are at least 44px on touch sizes.
8. Every "Let's talk" button reaches the Inquiry page. The Google form embed is
   usable on a phone (not clipped, scrolls, fields reachable), and the email
   fallback works.
9. Browser zoom at 200% and the larger text settings don't break layout.
10. Real-browser spot check: iOS Safari and Android Chrome (dynamic toolbar,
    safe-area notch, `100vh` issues), plus desktop Safari, Firefox and Edge.

## Approach

- Add any missing sizes to the project's screen-size list (Small phone, Large
  phone, phone landscape, tablet landscape, wide desktop) so captures cover them,
  and capture the home and Inquiry page scenarios at each.
- Review every capture. Record each problem with the size, section and a
  screenshot.
- Fix CSS issues in `app/globals.css` and the section components, keeping the
  desktop design pixel-identical to the approved version.
- Re-capture and confirm each fix. Add a regression scenario for anything that
  broke.
- Write up the real-device checks (item 10) as manual tests for someone with
  the devices.

## Done when

- No layout defects remain at any listed size. Any deliberate trade-off is
  written down.
- Captures exist for the new sizes and are committed.
- Manual device checks are listed for a human to run.
- Changes are pushed and live on kolberglegal.com.