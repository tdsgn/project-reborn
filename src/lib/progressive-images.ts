/**
 * Прогрессивная загрузка изображений на всём сайте.
 *
 * Что делает (поверх обычного lazy-loading, он остаётся):
 * 1. Каждой картинке ставит decoding="async" и мягкое проявление
 *    (blur → sharp) при готовности — без «мигания» уже закешированных.
 * 2. Приоритеты сети: то, что в первом экране — fetchpriority="high",
 *    остальное — "low" + loading="lazy", чтобы не конкурировать с hero/видео.
 * 3. Когда браузер простаивает (requestIdleCallback), тихо префетчит
 *    картинки чуть ниже вьюпорта — к моменту скролла они уже готовы.
 *
 * Работает и для контента, добавленного позже (MutationObserver).
 */

const SEEN = new WeakSet<HTMLImageElement>();
const PREFETCHED = new Set<string>();

const idle = (fn: () => void, timeout = 2000) => {
  const ric = (window as unknown as { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => void })
    .requestIdleCallback;
  if (ric) ric(fn, { timeout });
  else setTimeout(fn, 300);
};

function markLoaded(img: HTMLImageElement) {
  img.classList.add("is-loaded");
}

function prepare(img: HTMLImageElement) {
  if (SEEN.has(img) || img.dataset.noProgressive === "true") return;
  SEEN.add(img);

  if (!img.getAttribute("decoding")) img.decoding = "async";

  const rect = img.getBoundingClientRect();
  const inFirstScreen = rect.top < window.innerHeight * 1.1 && rect.bottom > -200;

  if (!img.getAttribute("loading")) img.loading = inFirstScreen ? "eager" : "lazy";
  if (!img.getAttribute("fetchpriority")) {
    (img as HTMLImageElement & { fetchPriority?: string }).fetchPriority = inFirstScreen ? "high" : "low";
  }

  img.classList.add("lv-img");
  if (img.complete && img.naturalWidth > 0) {
    markLoaded(img);
    return;
  }
  img.addEventListener("load", () => markLoaded(img), { once: true });
  img.addEventListener("error", () => markLoaded(img), { once: true });
}

/** Тихий префетч ближайших картинок в простое браузера. */
function prefetchNear() {
  idle(() => {
    const vh = window.innerHeight;
    const imgs = Array.from(document.images)
      .filter((img) => !img.complete)
      .filter((img) => {
        const r = img.getBoundingClientRect();
        return r.top > 0 && r.top < vh * 3;
      })
      .slice(0, 6);

    for (const img of imgs) {
      const src = img.currentSrc || img.src;
      if (!src || PREFETCHED.has(src)) continue;
      PREFETCHED.add(src);
      const pre = new Image();
      pre.decoding = "async";
      pre.src = src;
    }
  });
}

export function initProgressiveImages() {
  if (typeof window === "undefined") return;

  const scan = () => document.querySelectorAll("img").forEach((img) => prepare(img as HTMLImageElement));
  scan();

  const mo = new MutationObserver((records) => {
    for (const rec of records) {
      for (const node of Array.from(rec.addedNodes)) {
        if (!(node instanceof HTMLElement)) continue;
        if (node instanceof HTMLImageElement) prepare(node);
        else node.querySelectorAll?.("img").forEach((img) => prepare(img as HTMLImageElement));
      }
    }
  });
  mo.observe(document.documentElement, { childList: true, subtree: true });

  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      ticking = false;
      prefetchNear();
    });
  };
  window.addEventListener("scroll", onScroll, { passive: true });

  if (document.readyState === "complete") prefetchNear();
  else window.addEventListener("load", prefetchNear, { once: true });
}
