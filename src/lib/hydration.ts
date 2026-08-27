import type { AnyRouter } from "@tanstack/react-router";

/**
 * Runs a callback only once the current route subtree is fully hydrated.
 *
 * Effects that imperatively mutate the DOM (adding classes, data-attributes,
 * animating text) must not run while React is still hydrating lazily loaded
 * route subtrees — React would report the mutated DOM as a hydration mismatch
 * and throw away the server markup. Root-level effects run *before* the route
 * component finishes hydrating, so we wait for the router's `onRendered`
 * event plus two frames.
 */
export function whenHydrated(router: AnyRouter, cb: () => void): () => void {
  if (typeof window === "undefined") return () => {};

  let cancelled = false;
  let raf1 = 0;
  let raf2 = 0;
  let unsub: (() => void) | undefined;

  const run = () => {
    if (cancelled) return;
    cancelled = true; // one-shot
    unsub?.();
    window.clearTimeout(fallback);
    raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => {
        // React hydrates lazily loaded subtrees in scheduler tasks that can
        // outlive `onRendered`; an idle callback lands after them.
        const idle = (
          window as unknown as {
            requestIdleCallback?: (fn: () => void, opts?: { timeout: number }) => number;
          }
        ).requestIdleCallback;
        if (idle) idle(cb, { timeout: 2000 });
        else window.setTimeout(cb, 200);
      });
    });
  };

  unsub = router.subscribe("onRendered", run);
  // Safety net in case the event already fired before we subscribed.
  const fallback = window.setTimeout(run, 1200);

  return () => {
    cancelled = true;
    unsub?.();
    window.clearTimeout(fallback);
    cancelAnimationFrame(raf1);
    cancelAnimationFrame(raf2);
  };
}
