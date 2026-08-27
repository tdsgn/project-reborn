/**
 * Hydration gate.
 *
 * Effects that imperatively mutate the DOM (adding classes, data-attributes,
 * animating text) must not run while React is still hydrating the lazily
 * loaded route subtree — React reports the mutated DOM as a hydration
 * mismatch and throws the server markup away.
 *
 * Root-level effects (page transitions, scroll choreography) run *before* the
 * route subtree hydrates, so the page itself signals readiness: `Header` is
 * rendered inside every page subtree and calls `markHydrated()` from its
 * mount effect, which only fires once that subtree has committed.
 */

const HYDRATED_EVENT = "app:hydrated";
let hydrated = false;

export function markHydrated() {
  if (typeof window === "undefined" || hydrated) return;
  hydrated = true;
  window.dispatchEvent(new Event(HYDRATED_EVENT));
}

export function whenHydrated(cb: () => void): () => void {
  if (typeof window === "undefined") return () => {};

  let cancelled = false;
  let raf1 = 0;
  let raf2 = 0;
  let fallback = 0;

  const run = () => {
    if (cancelled) return;
    cancelled = true; // one-shot
    window.removeEventListener(HYDRATED_EVENT, run);
    window.clearTimeout(fallback);
    raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(cb);
    });
  };

  // Create the safety timer before `run()` can execute synchronously. On
  // client-side navigations `hydrated` is already true, so doing this after
  // the branch used to access the timer in its temporal dead zone.
  fallback = window.setTimeout(run, 3000);

  if (hydrated) {
    run();
  } else {
    window.addEventListener(HYDRATED_EVENT, run);
  }

  return () => {
    cancelled = true;
    window.removeEventListener(HYDRATED_EVENT, run);
    window.clearTimeout(fallback);
    cancelAnimationFrame(raf1);
    cancelAnimationFrame(raf2);
  };
}
