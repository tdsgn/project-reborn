/**
 * Runs a callback only once the page is fully hydrated.
 *
 * Effects that imperatively mutate the DOM (adding classes, data-attributes,
 * animating text) must not run while React is still hydrating suspended
 * subtrees — React would report the mutated DOM as a hydration mismatch and
 * throw away the server markup. Waiting for the `load` event plus two frames
 * puts every such mutation safely after hydration.
 */
export function whenHydrated(cb: () => void): () => void {
  if (typeof window === "undefined") return () => {};

  let cancelled = false;
  let raf1 = 0;
  let raf2 = 0;

  const run = () => {
    if (cancelled) return;
    raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => {
        if (!cancelled) cb();
      });
    });
  };

  if (document.readyState === "complete") {
    run();
  } else {
    window.addEventListener("load", run, { once: true });
  }

  return () => {
    cancelled = true;
    cancelAnimationFrame(raf1);
    cancelAnimationFrame(raf2);
    window.removeEventListener("load", run);
  };
}
