import { describe, expect, it } from "vitest";
import { syncMenuReveal, type MenuRevealDeps } from "./useMobileMenu";

function fakeDeps() {
  const classes = new Set<string>();
  const frames = new Map<number, () => void>();
  const shownCalls: boolean[] = [];
  const cancelled: number[] = [];
  let nextId = 1;
  const deps: MenuRevealDeps = {
    body: {
      classList: {
        toggle(token, force) {
          if (force) classes.add(token);
          else classes.delete(token);
          return force;
        },
      },
    },
    requestFrame(cb) {
      const id = nextId++;
      frames.set(id, cb);
      return id;
    },
    cancelFrame(id) {
      cancelled.push(id);
      frames.delete(id);
    },
    setShown(shown) {
      shownCalls.push(shown);
    },
  };
  const flushFrames = () => {
    const pending = [...frames.values()];
    frames.clear();
    pending.forEach((cb) => cb());
  };
  return { deps, classes, frames, shownCalls, cancelled, flushFrames };
}

describe("syncMenuReveal", () => {
  // Opening locks body scroll but must not set `shown` synchronously —
  // the fade-in only starts on the next animation frame.
  it("opening adds menu-open and defers shown to the next frame", () => {
    const f = fakeDeps();
    syncMenuReveal(true, f.deps);
    expect(f.classes.has("menu-open")).toBe(true);
    expect(f.shownCalls).toEqual([]);
    f.flushFrames();
    expect(f.shownCalls).toEqual([true]);
  });

  // The lint fix: a closed menu's effect body must not call setShown at all,
  // since setState inside an effect body triggers cascading renders.
  it("closed state removes menu-open and never sets shown synchronously", () => {
    const f = fakeDeps();
    f.classes.add("menu-open");
    const cleanup = syncMenuReveal(false, f.deps);
    expect(f.classes.has("menu-open")).toBe(false);
    expect(cleanup).toBeUndefined();
    expect(f.shownCalls).toEqual([]);
  });

  // Closing an open menu runs the cleanup, which must hide it so the next
  // open replays the fade-in instead of appearing instantly.
  it("cleanup after opening hides the menu", () => {
    const f = fakeDeps();
    const cleanup = syncMenuReveal(true, f.deps);
    f.flushFrames();
    cleanup?.();
    expect(f.shownCalls).toEqual([true, false]);
  });

  // Closing before the frame fires must cancel the pending fade-in so a
  // stale callback cannot mark a closed menu as shown.
  it("cleanup before the frame cancels the pending fade-in", () => {
    const f = fakeDeps();
    const cleanup = syncMenuReveal(true, f.deps);
    cleanup?.();
    expect(f.cancelled).toEqual([1]);
    f.flushFrames();
    expect(f.shownCalls).toEqual([false]);
  });

  // Reopening after a close must fade in again on a fresh frame.
  it("reopen after close fades in again", () => {
    const f = fakeDeps();
    syncMenuReveal(true, f.deps)?.();
    syncMenuReveal(false, f.deps);
    syncMenuReveal(true, f.deps);
    f.flushFrames();
    expect(f.shownCalls).toEqual([false, true]);
    expect(f.classes.has("menu-open")).toBe(true);
  });
});
