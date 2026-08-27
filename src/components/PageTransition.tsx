import { useEffect } from "react";
import { useRouter } from "@tanstack/react-router";
import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";

if (typeof window !== "undefined") {
  gsap.registerPlugin(CustomEase);
  if (!CustomEase.get?.("pageTransition")) {
    CustomEase.create("pageTransition", "M0,0 C0.38,0.05 0.48,0.58 0.65,0.82 0.82,1 1,1 1,1");
  }
}

// Values taken 1:1 from the Codrops "async page transitions" demo:
//   current → y -30vh, opacity .4, scale .8   (0.7s, custom ease)
//   next    → clip-path inset(100% 0 0 0) → inset(0)  (0.7s, same ease)
//   content enter animation starts at +0.32s
const EASE_MAIN = "pageTransition";
const DURATION = 0.68;
const ENTER_DELAY = 0.52;

export function PageTransition() {
  const router = useRouter();

  // Mark links pointing at the page we're already on, so they get
  // cursor: default and don't behave like navigation.
  useEffect(() => {
    if (typeof window === "undefined") return;
    const mark = () => {
      const here = window.location.pathname.replace(/\/$/, "") || "/";
      document.querySelectorAll<HTMLAnchorElement>("a[href]").forEach((a) => {
        const raw = a.getAttribute("href") || "";
        if (!raw || raw.startsWith("#") || raw.startsWith("mailto:") || raw.startsWith("tel:")) {
          a.removeAttribute("aria-current");
          return;
        }
        let url: URL;
        try {
          url = new URL(raw, window.location.href);
        } catch {
          return;
        }
        const path = url.pathname.replace(/\/$/, "") || "/";
        if (url.origin === window.location.origin && path === here && !url.hash) {
          a.setAttribute("aria-current", "page");
        } else {
          a.removeAttribute("aria-current");
        }
      });
    };
    // Wait until React has finished hydrating before touching the DOM,
    // otherwise these attribute writes show up as hydration mismatches.
    let observer: MutationObserver | undefined;
    let unsub: (() => void) | undefined;
    const raf = requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        mark();
        unsub = router.subscribe("onRendered", () => {
          requestAnimationFrame(mark);
        });
        observer = new MutationObserver(() => mark());
        observer.observe(document.body, { childList: true, subtree: true });
      });
    });
    return () => {
      cancelAnimationFrame(raf);
      unsub?.();
      observer?.disconnect();
    };
  }, [router]);


  useEffect(() => {
    if (typeof window === "undefined") return;

    const getRoot = () => document.getElementById("page-root");

    // The layout is proportionally scaled with `zoom` on <html> for desktop
    // breakpoints. Viewport units and getBoundingClientRect() live in the
    // *unzoomed* space, so every fixed overlay must be sized in local px.
    const getZoom = () => {
      const z = parseFloat(
        window.getComputedStyle(document.documentElement).zoom as string,
      );
      return Number.isFinite(z) && z > 0 ? z : 1;
    };
    const vw = () => window.innerWidth / getZoom();
    const vh = () => window.innerHeight / getZoom();

    let snapshot: HTMLDivElement | null = null;
    let stage: HTMLDivElement | null = null;
    let previousBodyBackground = "";
    let previousHtmlBackground = "";
    let previousRootVisibility = "";
    let isAnimating = false;
    let activeTl: gsap.core.Timeline | null = null;

    const stripIds = (el: HTMLElement) => {
      el.removeAttribute("id");
      el.querySelectorAll("[id]").forEach((child) => {
        // Keep SVG ids: gradients/masks are referenced via url(#id) and the
        // snapshot loses its colors if we strip them.
        if (child.closest("svg")) return;
        child.removeAttribute("id");
      });
    };

    /**
     * Videos flicker during a transition because a cloned <video> has no
     * decoded frame yet (it shows a blank/black box for a few frames).
     * We freeze every video in the clone into a <canvas> painted with the
     * exact frame that is currently on screen, so nothing ever blinks.
     */
    const freezeVideos = (source: HTMLElement, clone: HTMLElement) => {
      const sourceVideos = Array.from(source.querySelectorAll("video"));
      const cloneVideos = Array.from(clone.querySelectorAll("video"));
      cloneVideos.forEach((cloneVideo, i) => {
        const live = sourceVideos[i];
        // offsetWidth/Height are in the element's own (zoom-local) px, unlike
        // getBoundingClientRect() which is already scaled by the page zoom —
        // using the rect here made every frozen frame shrink by the zoom factor.
        const w = live?.offsetWidth ?? 0;
        const h = live?.offsetHeight ?? 0;
        if (!live || w === 0 || h === 0) {
          cloneVideo.style.visibility = "hidden";
          return;
        }
        let frozen: HTMLElement | null = null;
        if (live.readyState >= 2 && live.videoWidth > 0) {
          try {
            const canvas = document.createElement("canvas");
            canvas.width = live.videoWidth;
            canvas.height = live.videoHeight;
            const ctx = canvas.getContext("2d");
            if (ctx) {
              ctx.drawImage(live, 0, 0, canvas.width, canvas.height);
              const cs = window.getComputedStyle(live);
              canvas.className = cloneVideo.className;
              canvas.style.cssText = cloneVideo.style.cssText;
              canvas.style.display = "block";
              canvas.style.width = `${w}px`;
              canvas.style.height = `${h}px`;
              canvas.style.objectFit = cs.objectFit || "cover";
              canvas.style.objectPosition = cs.objectPosition || "center";
              canvas.style.borderRadius = cs.borderRadius;
              frozen = canvas;
            }
          } catch {
            frozen = null;
          }
        }
        if (frozen) {
          cloneVideo.replaceWith(frozen);
        } else {
          cloneVideo.style.visibility = "hidden";
        }
      });
    };

    /**
     * CSS animations (e.g. the marquee running line) restart from frame 0
     * when their element is cloned, which makes them visibly "snap"/blink
     * inside the snapshot. We kill the animation on the clone and bake the
     * live element's current transform/opacity into it, so it holds exactly
     * the frame that was on screen.
     */
    const freezeAnimations = (source: HTMLElement, clone: HTMLElement) => {
      const sourceAll = Array.from(source.querySelectorAll<HTMLElement>("*"));
      const cloneAll = Array.from(clone.querySelectorAll<HTMLElement>("*"));
      sourceAll.forEach((live, i) => {
        const cs = window.getComputedStyle(live);
        if (!cs.animationName || cs.animationName === "none") return;
        const target = cloneAll[i];
        if (!target) return;
        const liveStyle = window.getComputedStyle(live);
        target.style.animation = "none";
        if (liveStyle.transform && liveStyle.transform !== "none") {
          target.style.transform = liveStyle.transform;
        }
        if (liveStyle.opacity && liveStyle.opacity !== "1") {
          target.style.opacity = liveStyle.opacity;
        }
      });

    };



    const lockTransitionStage = () => {
      if (stage) return;
      previousBodyBackground = document.body.style.backgroundColor;
      previousHtmlBackground = document.documentElement.style.backgroundColor;
      document.body.classList.add("is__transitioning");
      document.body.style.backgroundColor = "#000000";
      document.documentElement.style.backgroundColor = "#000000";
    };

    const unlockTransitionStage = () => {
      document.body.classList.remove("is__transitioning");
      document.body.style.backgroundColor = previousBodyBackground;
      document.documentElement.style.backgroundColor = previousHtmlBackground;
    };

    const createStage = () => {
      if (stage) return stage;
      const el = document.createElement("div");
      el.setAttribute("data-page-transition-stage", "");
      Object.assign(el.style, {
        position: "fixed",
        top: "-8px",
        left: "-8px",
        width: `${vw() + 16}px`,
        height: `${vh() + 16}px`,
        zIndex: "2147483000",
        pointerEvents: "none",
        background: "#000",
        overflow: "hidden",
      } as unknown as CSSStyleDeclaration);
      document.body.appendChild(el);
      stage = el;
      return el;
    };

    const cleanupStage = () => {
      stage?.remove();
      stage = null;
    };

    const captureSnapshot = () => {
      const rootEl = getRoot();
      if (!rootEl || snapshot) return;

      const zoom = getZoom();
      const rootRect = rootEl.getBoundingClientRect();
      const offsetY = rootRect.top / zoom;
      const offsetX = rootRect.left / zoom;

      lockTransitionStage();
      const stageEl = createStage();

      const clone = rootEl.cloneNode(true) as HTMLElement;
      stripIds(clone);
      freezeVideos(rootEl, clone);
      freezeAnimations(rootEl, clone);


      const overlay = document.createElement("div");
      overlay.setAttribute("data-page-snapshot", "");
      Object.assign(overlay.style, {
        position: "absolute",
        top: "8px",
        left: "8px",
        width: `${vw()}px`,
        height: `${vh()}px`,
        overflow: "hidden",
        zIndex: "1",
        pointerEvents: "none",
        transformOrigin: "center center",
        willChange: "transform, opacity",
        background: "transparent",
      } as unknown as CSSStyleDeclaration);

      const inner = document.createElement("div");
      inner.style.position = "absolute";
      inner.style.top = `${offsetY}px`;
      inner.style.left = `${offsetX}px`;
      inner.style.width = `${vw()}px`;
      inner.appendChild(clone);
      overlay.appendChild(inner);

      stageEl.appendChild(overlay);
      snapshot = overlay;

      previousRootVisibility = rootEl.style.visibility;
      rootEl.style.visibility = "hidden";
    };

    const runEnterAnimation = () => {
      const rootEl = getRoot();
      if (!snapshot || !rootEl || isAnimating) return;
      isAnimating = true;

      const snap = snapshot;
      snapshot = null;

      window.scrollTo(0, 0);
      lockTransitionStage();
      createStage();

      // The incoming page is the REAL container (never a clone), so its
      // videos keep their live decoded frames — nothing blinks. We only
      // pin it to the viewport and reveal it with a clip-path; no DOM moves.
      const prevRootStyle = rootEl.getAttribute("style");
      Object.assign(rootEl.style, {
        position: "fixed",
        top: "0",
        left: "0",
        width: `${vw()}px`,
        height: `${vh()}px`,
        overflow: "hidden",
        zIndex: "2147483001",
        visibility: "visible",
        background: "var(--background, #fff)",
      } as unknown as CSSStyleDeclaration);

      gsap.set(rootEl, {
        clipPath: "inset(100% 0% 0% 0%)",
        opacity: 1,
        force3D: true,
      });

      // Staggered content reveal, same feel as the demo's enter timeline.
      // Only in-flow content sections — never the header, off-canvas menu or
      // any other fixed/absolute overlay (their own styles must stay intact).
      const mainEl = rootEl.querySelector("main");
      const revealTargets = (
        mainEl
          ? Array.from(mainEl.children)
          : Array.from(rootEl.children)
      ).filter((el): el is HTMLElement => {
        if (!(el instanceof HTMLElement)) return false;
        const pos = window.getComputedStyle(el).position;
        return pos === "static" || pos === "relative";
      });
      if (revealTargets.length) {
        gsap.set(revealTargets, { y: 138, opacity: 0, force3D: true });
      }


      const restore = () => {
        gsap.set(rootEl, { clearProps: "clipPath,opacity,willChange,transform" });
        // The style captured before the transition may still carry the
        // "visibility: hidden" used while the snapshot was on screen —
        // never restore that, or the new page stays blank.
        rootEl.removeAttribute("style");
        if (prevRootStyle) {
          const kept = prevRootStyle
            .split(";")
            .filter((d) => d.trim() && !/^\s*visibility\s*:/i.test(d))
            .join(";");
          if (kept.trim()) rootEl.setAttribute("style", kept);
        }
        snap.remove();
        cleanupStage();
        unlockTransitionStage();
        isAnimating = false;
        activeTl = null;
      };



      const tl = gsap.timeline({
        defaults: { ease: EASE_MAIN, duration: DURATION, force3D: true },
        onComplete: restore,
      });
      activeTl = tl;

      tl.to(
        snap,
        { y: -vh() * 0.3, opacity: 0.4, scale: 0.8, transformOrigin: "center center" },
        0,
      ).to(rootEl, { clipPath: "inset(0% 0% 0% 0%)" }, 0);

      // The content reveal keeps running after the stage is torn down, on the
      // real (restored) elements — so the page stays scrollable right away.
      const notifyDone = () =>
        window.dispatchEvent(new CustomEvent("page-transition:done"));

      if (revealTargets.length) {
        gsap.to(revealTargets, {
          y: 0,
          opacity: 1,
          duration: 1.18,
          delay: ENTER_DELAY,
          stagger: 0.05,
          ease: "expo.out",
          force3D: true,
          onComplete: () => {
            gsap.set(revealTargets, { clearProps: "transform,opacity,willChange" });
            notifyDone();
          },
        });
      } else {
        tl.eventCallback("onComplete", () => {
          restore();
          notifyDone();
        });
      }
    };


    // --- Router event hooks ---
    const unsubBefore = router.subscribe("onBeforeNavigate", (evt: any) => {
      const from = evt?.fromLocation?.pathname;
      const to = evt?.toLocation?.pathname;
      if (from && to && from === to) return;
      captureSnapshot();
    });

    const unsubRendered = router.subscribe("onRendered", () => {
      if (!snapshot) return;
      requestAnimationFrame(() => requestAnimationFrame(runEnterAnimation));
    });

    // --- Intercept raw <a> clicks so full reloads become client nav ---
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented) return;
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const a = target.closest("a");
      if (!a) return;
      const href = a.getAttribute("href");
      if (!href) return;
      if (isAnimating || snapshot) {
        e.preventDefault();
        return;
      }
      if (a.target && a.target !== "" && a.target !== "_self") return;
      if (a.hasAttribute("download")) return;
      if (
        href.startsWith("#") ||
        href.startsWith("mailto:") ||
        href.startsWith("tel:") ||
        href.startsWith("javascript:")
      )
        return;
      let url: URL;
      try {
        url = new URL(href, window.location.href);
      } catch {
        return;
      }
      if (url.origin !== window.location.origin) return;
      if (url.pathname === window.location.pathname && url.search === window.location.search && !url.hash) {
        // Already on this page — do nothing (no reload, no transition)
        e.preventDefault();
        return;
      }
      e.preventDefault();
      captureSnapshot();
      router.navigate({ to: url.pathname + url.search + url.hash });
    };

    document.addEventListener("click", onClick, true);

    return () => {
      document.removeEventListener("click", onClick, true);
      unsubBefore();
      unsubRendered();
      activeTl?.kill();
      if (snapshot) snapshot.remove();
      cleanupStage();
      unlockTransitionStage();
      const rootEl = getRoot();
      if (rootEl) rootEl.style.visibility = previousRootVisibility;
    };
  }, [router]);

  return null;
}
