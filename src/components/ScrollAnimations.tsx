import { useEffect, useRef, useState } from "react";
import { useRouterState, useRouter } from "@tanstack/react-router";
import { whenHydrated } from "@/lib/hydration";

export function ScrollReveal({
  children,
  direction = "up",
  delay = 0,
  duration = 0.8,
  className = "",
}: {
  children: React.ReactNode;
  direction?: "up" | "down" | "left" | "right";
  delay?: number;
  duration?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const getTransform = () => {
    if (isVisible) return "translate(0, 0)";
    switch (direction) {
      case "up": return "translate(0, 30px)";
      case "down": return "translate(0, -30px)";
      case "left": return "translate(30px, 0)";
      case "right": return "translate(-30px, 0)";
      default: return "translate(0, 30px)";
    }
  };

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: getTransform(),
        transition: `opacity ${duration}s cubic-bezier(0.22, 1, 0.36, 1) ${delay}s, transform ${duration}s cubic-bezier(0.22, 1, 0.36, 1) ${delay}s`,
        willChange: "opacity, transform",
      }}
    >
      {children}
    </div>
  );
}

export function Counter({
  end,
  duration = 2000,
  delay = 0,
  className = "",
}: {
  end: number;
  duration?: number;
  delay?: number;
  className?: string;
}) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    let startTimestamp: number | null = null;
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp - delay * 1000) / duration, 1);
      
      if (progress > 0) {
        setCount(Math.floor(progress * end));
      }
      
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  }, [isVisible, end, duration, delay]);

  return (
    <span ref={ref} className={className}>
      {count.toLocaleString()}
    </span>
  );
}


/**
 * Global scroll choreography:
 *  - blocks fade in from slightly below on a bezier curve (never linear)
 *  - any numeric label counts up from 0 when it enters the viewport
 */

const NUMBER_RE = /^\s*([^\d]*)(\d[\d\s\u00a0]*(?:[.,]\d+)?)(.*)$/;

function easeOutExpo(t: number) {
  return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
}

function animateCount(el: HTMLElement) {
  const raw = el.textContent ?? "";
  const m = raw.match(NUMBER_RE);
  if (!m) return;
  const prefix = m[1];
  const numText = m[2].replace(/[\s\u00a0]/g, "");
  const suffix = m[3];
  const target = parseFloat(numText.replace(",", "."));
  if (!isFinite(target) || target === 0) return;
  const decimals = numText.includes(",") || numText.includes(".")
    ? numText.split(/[.,]/)[1].length
    : 0;
  const grouped = /[\s\u00a0]/.test(m[2]);
  const format = (v: number) => {
    let s = v.toFixed(decimals);
    if (decimals && numText.includes(",")) s = s.replace(".", ",");
    if (grouped) {
      const [i, d] = s.split(/[.,]/);
      s = i.replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0") + (d ? (numText.includes(",") ? "," : ".") + d : "");
    }
    return s;
  };

  const duration = 900;
  const start = performance.now();
  el.style.fontVariantNumeric = "tabular-nums";
  const step = (now: number) => {
    if (el.dataset.countDone === "0") return; // reset while animating
    const t = Math.min(1, (now - start) / duration);
    const v = easeOutExpo(t) * target;
    el.textContent = prefix + format(t === 1 ? target : v) + suffix;
    if (t < 1) requestAnimationFrame(step);
  };
  el.textContent = prefix + format(0) + suffix;
  requestAnimationFrame(step);
}

export function ScrollAnimations() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const router = useRouter();

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let revealObserver: IntersectionObserver | null = null;
    let countObserver: IntersectionObserver | null = null;
    let mutationObserver: MutationObserver | null = null;

    const isAnimatable = (el: Element): el is HTMLElement => {
      if (!(el instanceof HTMLElement)) return false;
      if (el.hasAttribute("data-no-reveal")) return false;
      // Dividers / rules should already be in place, never fade in.
      if (el.tagName === "HR") return false;
      const cs = window.getComputedStyle(el);
      if (cs.position !== "static" && cs.position !== "relative") return false;
      if (cs.display === "none") return false;
      return true;
    };

    // A container that paints its own surface (background or divider borders)
    // must stay put — only its content animates.
    const hasChrome = (el: HTMLElement) => {
      const cs = window.getComputedStyle(el);
      const bg = cs.backgroundColor;
      const hasBg =
        (!!bg && bg !== "transparent" && !/rgba\(\s*0,\s*0,\s*0,\s*0\s*\)/.test(bg)) ||
        (cs.backgroundImage && cs.backgroundImage !== "none");
      const hasBorder = [
        cs.borderTopWidth,
        cs.borderBottomWidth,
        cs.borderLeftWidth,
        cs.borderRightWidth,
      ].some((w) => parseFloat(w) > 0);
      return !!hasBg || hasBorder;
    };

    const collectTargets = () => {
      const root = document.getElementById("page-root");
      if (!root) return [] as HTMLElement[];
      const containers: Element[] = [];
      root.querySelectorAll("main").forEach((m) => containers.push(m));
      if (!containers.length) containers.push(root);

      const vh = window.innerHeight;
      const targets: HTMLElement[] = [];
      const MAX_DELAY = 0.6;
      const UNIT_TAGS = new Set(["LI", "A", "ARTICLE", "FIGURE", "BUTTON", "LABEL"]);
      const pushUnit = (el: HTMLElement, base: number) => {
        if (base > 0 && el.dataset.revealDelay === undefined) {
          el.dataset.revealDelay = String(base);
        }
        targets.push(el);
      };
      const pushExpanded = (el: HTMLElement, base = 0) => {
        // Semantic units (cards, cases, articles) always reveal as a whole —
        // never split cover from caption.
        if (el.hasAttribute("data-reveal-unit") || UNIT_TAGS.has(el.tagName)) {
          pushUnit(el, base);
          return;
        }
        if (el.hasAttribute("data-reveal-stagger")) {
          const step = parseFloat(el.getAttribute("data-reveal-stagger") || "") || 0.1;
          const wrap = parseInt(el.getAttribute("data-reveal-wrap") || "0", 10);
          const kids = Array.from(el.children).filter(isAnimatable);
          kids.forEach((k, i) => {
            const n = wrap > 0 ? i % wrap : i;
            k.dataset.revealDelay = String(Math.min(MAX_DELAY, base + n * step));
            targets.push(k);
          });
          return;
        }

        const cs = window.getComputedStyle(el);
        const kids = Array.from(el.children).filter(isAnimatable);
        // Surfaces (tinted blocks, blocks with divider rules) stay static —
        // drill in so only their content animates.
        if (kids.length && hasChrome(el)) {
          kids.forEach((k, i) => pushExpanded(k, Math.min(MAX_DELAY, base + i * 0.1)));
          return;
        }
        const gridLike =
          cs.display.includes("grid") ||
          (cs.display.includes("flex") && cs.flexWrap === "wrap");
        const holdsStagger = !!el.querySelector("[data-reveal-stagger]");
        // Tall wrappers shouldn't reveal as one lump — split them so text
        // inside also animates on scroll.
        const tall = el.getBoundingClientRect().height > vh * 0.75;
        if (tall && kids.length === 1) {
          // Single wrapper (e.g. a max-width container) — keep drilling down.
          pushExpanded(kids[0], base);
          return;
        }
        if ((gridLike || holdsStagger || (tall && kids.length > 1)) && kids.length) {
          // "Ladder" loading: every next sibling comes slightly later.
          kids.forEach((k, i) => pushExpanded(k, Math.min(MAX_DELAY, base + i * 0.1)));
        } else {
          if (base > 0 && el.dataset.revealDelay === undefined) {
            el.dataset.revealDelay = String(base);
          }
          targets.push(el);
        }
      };
      containers.forEach((c) => {
        Array.from(c.children).forEach((child) => {
          if (!isAnimatable(child)) return;
          if (child.hasAttribute("data-reveal-stagger")) {
            pushExpanded(child);
            return;
          }
          const tall = child.getBoundingClientRect().height > vh * 1.4;
          const inner = tall ? Array.from(child.children).filter(isAnimatable) : [];
          if (inner.length > 1) inner.forEach((k, i) => pushExpanded(k, Math.min(MAX_DELAY, i * 0.1)));
          else pushExpanded(child);
        });
      });

      return targets;
    };

    const collectNumbers = () => {
      const root = document.getElementById("page-root");
      if (!root) return [] as HTMLElement[];
      const out: HTMLElement[] = [];
      root.querySelectorAll<HTMLElement>("span, div, p, h1, h2, h3, h4, strong, em, li").forEach(
        (el) => {
          if (el.children.length) return;
          if (el.hasAttribute("data-no-count")) return;
          const text = (el.textContent ?? "").trim();
          if (!text || text.length > 12) return;
          if (!/\d/.test(text)) return;
          if (!/^[^\d]{0,2}\d[\d\s\u00a0.,]*[^\d]{0,3}$/.test(text)) return;
          out.push(el);
        },
      );
      return out;
    };

    let timer = 0;
    let started = false;

    // Apply reveal to a single element — used both for the initial targets
    // and for content added later via "load more" / filters.
    const setupTarget = (el: HTMLElement) => {
      if (el.classList.contains("lv-reveal") || el.classList.contains("lv-reveal-in")) return;
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.9) return; // already on screen
      const explicit = el.dataset.revealDelay;
      const delay =
        explicit !== undefined
          ? parseFloat(explicit)
          : Math.min(0.16, Math.max(0, rect.left / Math.max(1, window.innerWidth)) * 0.2);
      if (delay > 0.01) el.style.transitionDelay = `${delay.toFixed(3)}s`;
      el.classList.add("lv-reveal");
      revealObserver?.observe(el);
    };

    const start = () => {
      if (started) return;
      started = true;
      const targets = collectTargets();
      const viewportBottom = window.innerHeight;

      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            const el = entry.target as HTMLElement;
            if (entry.isIntersecting) {
              el.classList.add("lv-reveal-in");
            } else if (entry.boundingClientRect.top > 0) {
              // scrolled back up past it — reset so it replays on the way down
              el.classList.remove("lv-reveal-in");
            }
          });
        },
        { rootMargin: "0px 0px -8% 0px", threshold: 0.05 },
      );

      targets.forEach(setupTarget);

      countObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            const el = entry.target as HTMLElement;
            if (entry.isIntersecting) {
              if (el.dataset.countDone === "1") return;
              if (el.dataset.countOriginal === undefined) {
                el.dataset.countOriginal = el.textContent ?? "";
              }
              el.dataset.countDone = "1";
              animateCount(el);
            } else if (entry.boundingClientRect.top > 0) {
              if (el.dataset.countOriginal !== undefined) {
                el.textContent = el.dataset.countOriginal;
              }
              el.dataset.countDone = "0";
            }
          });
        },
        { threshold: 0.4 },
      );
      collectNumbers().forEach((el) => countObserver?.observe(el));

      // Content appended after the initial scan (team "load more", cases
      // streaming in) must join the same scroll choreography instead of
      // staying permanently visible. Observe new nodes and reveal them with
      // a sibling ladder once they scroll into view.
      mutationObserver = new MutationObserver((muts) => {
        const units: HTMLElement[] = [];
        const seen = new Set<HTMLElement>();
        const pushUnit = (el: HTMLElement) => {
          if (seen.has(el)) return;
          seen.add(el);
          if (el.classList.contains("lv-reveal") || el.classList.contains("lv-reveal-in")) return;
          // Elements with their own one-shot re-entry animation (media filters)
          // stay out of the scroll choreography.
          if (el.classList.contains("lv-appear")) return;
          if (el.hasAttribute("data-no-reveal")) return;
          units.push(el);
        };
        muts.forEach((m) => {
          m.addedNodes.forEach((n) => {
            if (!(n instanceof HTMLElement)) return;
            // A ladder container expands its children instead of revealing whole.
            if (n.hasAttribute("data-reveal-stagger")) {
              Array.from(n.children).forEach((k) => {
                if (isAnimatable(k as HTMLElement)) pushUnit(k as HTMLElement);
              });
              return;
            }
            pushUnit(n);
          });
        });
        if (!units.length) return;
        window.clearTimeout(timer);
        timer = window.setTimeout(() => {
          units.forEach((el) => {
            const rect = el.getBoundingClientRect();
            if (rect.top < window.innerHeight * 0.9) return; // already visible
            const sib = el.parentElement ? Array.from(el.parentElement.children).indexOf(el) : 0;
            const delay = Math.min(0.6, sib * 0.1);
            if (delay > 0.01) el.style.transitionDelay = `${delay.toFixed(3)}s`;
            el.classList.add("lv-reveal");
            revealObserver?.observe(el);
          });
        }, 50);
      });
      const rootEl = document.getElementById("page-root");
      if (rootEl) mutationObserver.observe(rootEl, { childList: true, subtree: true });
    };

    // During a page transition #page-root is position:fixed / clipped and its
    // sections carry GSAP transforms, so measuring then yields garbage and no
    // element ever gets the reveal class. Wait for the transition to finish.
    const onTransitionDone = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(start, 60);
    };
    window.addEventListener("page-transition:done", onTransitionDone);

    const transitioning =
      document.body.classList.contains("is__transitioning") ||
      !!document.querySelector("[data-page-transition-stage]");
    // Safety net: if no transition event arrives (direct load / refresh).
    const cancelHydrated = whenHydrated(router, () => {
      timer = window.setTimeout(start, transitioning ? 2400 : 260);
    });

    return () => {
      cancelHydrated();
      window.clearTimeout(timer);
      window.removeEventListener("page-transition:done", onTransitionDone);
      revealObserver?.disconnect();
      countObserver?.disconnect();
      mutationObserver?.disconnect();
      document.querySelectorAll<HTMLElement>(".lv-reveal").forEach((el) => {
        el.classList.remove("lv-reveal", "lv-reveal-in");
        el.style.transitionDelay = "";
      });
    };
  }, [pathname, router]);

  return null;
}
