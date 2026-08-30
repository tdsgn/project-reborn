import { useEffect, useRef, useState } from "react";

const LOADED_KEY = "tm_preloader_shown_v1";

const PHRASES = [
  "-студия",
  "ворчество",
  "ехнологии",
  "актичность",
  "рансформация",
  "еплота",
  "очность",
];

const STEPS = [0, 14, 22, 46, 71, 95, 100];
const STEP_DURATIONS = [320, 240, 440, 380, 380, 200];
const HOLD_START = 120;
const HOLD_END = 260;
const NUMBER_SWITCH_MS = 320;
const AFTER_NUMBER_SWITCH_HOLD = 40;

/**
 * Real site preloader. Shows on hard page loads (refresh / first visit),
 * waits for `window.load` (all images, fonts, videos metadata) before letting
 * the progress bar reach 100%, then fades out. Subsequent SPA navigations
 * skip it via sessionStorage.
 */
export function SitePreloader() {
  const [mounted, setMounted] = useState(false);
  const [step, setStep] = useState(0);
  const [progress, setProgress] = useState(0);
  const [hidden, setHidden] = useState(false);
  const [fading, setFading] = useState(false);
  const loadedRef = useRef(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const shell = document.getElementById("__preloader_shell");
    // Skip on SPA navigations within same session
    if (sessionStorage.getItem(LOADED_KEY)) {
      if (shell) shell.remove();
      setHidden(true);
      requestAnimationFrame(() =>
        window.dispatchEvent(new Event("site-preloader:done")),
      );
      return;
    }
    setMounted(true);

    // Lock scroll while preloader is up
    const prevOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const lockScroll = () => {
      document.body.style.overflow = "hidden";
      document.documentElement.style.overflow = "hidden";
    };
    const unlockScroll = () => {
      document.body.style.overflow = prevOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
    };
    const blockScroll = (e: Event) => e.preventDefault();
    const blockKeys = (e: KeyboardEvent) => {
      if (["ArrowUp","ArrowDown","PageUp","PageDown","Home","End"," "].includes(e.key)) {
        e.preventDefault();
      }
    };
    lockScroll();
    window.scrollTo(0, 0);
    window.addEventListener("wheel", blockScroll, { passive: false });
    window.addEventListener("touchmove", blockScroll, { passive: false });
    window.addEventListener("keydown", blockKeys);

    const markLoaded = () => {
      loadedRef.current = true;
    };
    if (document.readyState === "complete") {
      loadedRef.current = true;
    } else {
      window.addEventListener("load", markLoaded, { once: true });
    }
    // Safety net: медленная сеть или «зависшее» видео не должны держать
    // прелоадер вечно — максимум 6 секунд.
    const loadFailsafe = setTimeout(markLoaded, 6000);

    let cancelled = false;
    let raf = 0;
    let timer: ReturnType<typeof setTimeout> | null = null;

    const finish = () => {
      sessionStorage.setItem(LOADED_KEY, "1");
      setFading(true);
      // fade out the static shell together with the React overlay
      if (shell) {
        shell.style.transition = "opacity 500ms ease";
        shell.style.opacity = "0";
        shell.style.pointerEvents = "none";
      }
      setTimeout(() => {
        setHidden(true);
        if (shell) shell.remove();
        unlockScroll();
        window.removeEventListener("wheel", blockScroll);
        window.removeEventListener("touchmove", blockScroll);
        window.removeEventListener("keydown", blockKeys);
        window.dispatchEvent(new Event("site-preloader:done"));
      }, 550);
    };

    const play = (i: number) => {
      if (cancelled) return;
      // If we're about to jump into the final segment (→ 100%), wait for load
      if (i >= STEPS.length - 1) {
        const done = () => {
          if (cancelled) return;
          timer = setTimeout(finish, HOLD_END);
        };
        if (loadedRef.current) done();
        else {
          const check = () => {
            if (cancelled) return;
            if (loadedRef.current) done();
            else timer = setTimeout(check, 100);
          };
          check();
        }
        return;
      }

      const from = STEPS[i];
      const to = STEPS[i + 1];
      // Stall before the final push if content isn't ready yet
      const isPreFinal = i === STEPS.length - 2;
      if (isPreFinal && !loadedRef.current) {
        timer = setTimeout(() => play(i), 120);
        return;
      }
      const dur = STEP_DURATIONS[i];
      const start = performance.now();
      const tick = (t: number) => {
        if (cancelled) return;
        const p = Math.min(1, (t - start) / dur);
        // easeOutQuint — плавный вход, мягкое торможение к контрольной точке (bezier ~ 0.22, 1, 0.36, 1)
        // cubic-bezier(0.65, 0, 0.35, 1) — ускорение и мягкое торможение, не линейно
        const eased = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
        setProgress(p === 1 ? to : from + (to - from) * eased);
        if (p < 1) raf = requestAnimationFrame(tick);
        else {
          setStep(i + 1);
          timer = setTimeout(
            () => play(i + 1),
            NUMBER_SWITCH_MS + AFTER_NUMBER_SWITCH_HOLD,
          );
        }
      };
      raf = requestAnimationFrame(tick);
    };

    timer = setTimeout(() => play(0), HOLD_START);

    return () => {
      cancelled = true;
      if (raf) cancelAnimationFrame(raf);
      if (timer) clearTimeout(timer);
      clearTimeout(loadFailsafe);
      window.removeEventListener("load", markLoaded);
      window.removeEventListener("wheel", blockScroll);
      window.removeEventListener("touchmove", blockScroll);
      window.removeEventListener("keydown", blockKeys);
      unlockScroll();
    };
  }, []);

  if (!mounted || hidden) return null;

  return (
    <div
      className="fixed inset-0 bg-white"
      style={{
        zIndex: 2147483647,
        opacity: fading ? 0 : 1,
        transition: "opacity 500ms ease",
        pointerEvents: fading ? "none" : "auto",
      }}
      aria-hidden="true"
    >
      {/* Numbers */}
      <div
        className="lv-preloader-nums absolute right-0 overflow-hidden text-[#181818]"
        style={{
          bottom: "calc(50% + clamp(7px, 0.8vw, 17px))",
          paddingRight: "clamp(25px, 3vw, 57px)",
          height: "1em",
          fontFamily: '"TT Firs Neue", Helvetica, Arial, sans-serif',
          fontWeight: 500,
          fontSize: "clamp(97px, 13vw, 221px)",
          lineHeight: 1,
          letterSpacing: "-0.03em",
        }}
      >
        <div
          style={{
            transform: `translateY(${-step}em)`,
            transition: `transform ${NUMBER_SWITCH_MS}ms cubic-bezier(0.76, 0, 0.24, 1)`,
            willChange: "transform",
          }}
        >
          {STEPS.map((n) => (
            <div key={n} style={{ height: "1em", lineHeight: 1 }}>
              {n}%
            </div>
          ))}
        </div>
      </div>

      {/* Logo + phrase */}
      <div
        className="absolute left-0 flex items-end gap-[2px]"
        style={{
          bottom: "calc(50% + clamp(19px, 2vw, 37px) + 1.5vh)",
          paddingLeft: "clamp(25px, 3vw, 57px)",
          color: "#181818",
          fontFamily: '"Panton", "TT Firs Neue", Helvetica, Arial, sans-serif',
        }}
      >
        <svg
          viewBox="0 0 859 412"
          xmlns="http://www.w3.org/2000/svg"
          aria-label="Логотип"
          style={{
            height: "clamp(33px, 4vw, 65px)",
            width: "auto",
            display: "block",
            overflow: "visible",
          }}
        >
          <path
            d="M658.213 76.8312C687.9 64.9437 719.205 59 753.209 59C823.916 59 859 94.6623 859 166.527V330.25C859 342.677 855.222 347 842.807 347H813.121C800.707 347 796.389 342.677 796.389 330.25V168.689C796.389 133.567 779.117 116.276 744.033 116.276C727.841 116.276 710.569 119.518 691.678 126.002C695.456 136.268 697.615 149.777 697.615 166.527V330.25C697.615 342.677 693.297 347 680.883 347H651.736C639.322 347 635.004 342.677 635.004 330.25V168.689C635.004 133.567 617.192 116.276 582.109 116.276C566.456 116.276 552.423 118.437 538.929 122.76C536.23 123.841 534.611 126.002 534.611 129.244V330.25C534.611 342.677 530.833 347 518.418 347H488.732C476.318 347 472 342.677 472 330.25V108.171C472 90.8799 476.318 84.3959 493.05 77.3715C522.736 64.9437 555.661 59 591.285 59C619.891 59 642.021 64.9437 658.213 76.8312Z"
            fill="black"
          />
          <g
            style={{
              transformOrigin: "206px 206px",
              transform: `rotate(${step * 45}deg)`,
              transition: `transform ${NUMBER_SWITCH_MS}ms cubic-bezier(0.76, 0, 0.24, 1)`,
              willChange: "transform",
            }}
          >
            <path
              d="M174.659 0L172.833 2.43068V109.381L178.919 135.51L175.876 136.726L159.445 111.811L85.808 38.2832L80.9394 38.8909L41.9911 77.7817L37.7312 84.4661L113.194 159.817L133.276 171.971L137.536 178.047L107.716 172.578L0.608567 173.186L0 237.599L108.934 238.814L130.233 233.345H136.928L136.319 236.991L113.802 250.968L42.5997 321.457L37.7312 328.142L80.9394 372.501L84.5908 373.717L160.053 298.973L173.442 277.097L177.702 274.667L178.919 279.528L172.833 301.404V409.569L174.659 411.392L236.124 412L239.167 409.569V303.227L233.081 278.92L233.69 275.274L236.124 274.667L248.904 294.72L326.192 373.109L329.843 373.717L373.66 329.965L374.269 326.926L303.675 255.829L291.504 246.106L275.681 236.991L274.464 233.953L282.375 233.345H303.066L411.391 238.206L412 175.617L410.174 172.578H304.284L275.072 178.655L274.464 176.224L300.632 158.602L374.269 85.0737L373.66 81.4277L330.452 38.2832L327.409 37.6755L248.904 116.673L238.558 134.903L234.298 137.941L233.081 133.687L239.167 109.988V2.43068L237.95 0H174.659Z"
              fill="black"
            />
          </g>
        </svg>
        <div
          className="overflow-hidden"
          style={{
            height: "1.2em",
            fontSize: "calc(clamp(33px, 4vw, 65px) * 1.4)",
            fontWeight: 700,
            lineHeight: 1.2,
            letterSpacing: "-0.02em",
            color: "rgba(24,24,24,0.15)",
            marginBottom: "-0.18em",
          }}
        >
          <div
            style={{
              transform: `translateY(${-(step % PHRASES.length) * 1.2}em)`,
              transition: `transform ${NUMBER_SWITCH_MS}ms cubic-bezier(0.76, 0, 0.24, 1)`,
              willChange: "transform",
            }}
          >
            {PHRASES.map((w, i) => (
              <div key={i} style={{ height: "1.2em", lineHeight: 1.2, whiteSpace: "nowrap" }}>
                {w}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Horizontal line */}
      <div
        className="absolute left-0 right-0"
        style={{
          top: "50%",
          height: "1px",
          background: "rgba(24,24,24,0.15)",
        }}
      >
        <span
          className="block h-full bg-[#181818]"
          style={{
            width: `${progress}%`,
            willChange: "width",
          }}
        />
      </div>
    </div>
  );
}
