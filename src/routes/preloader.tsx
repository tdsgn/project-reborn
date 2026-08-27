import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";


const PHRASES = [
  "-студия",
  "ворчество",
  "ехнологии",
  "актичность",
  "рансформация",
  "еплота",
  "очность",
];

export const Route = createFileRoute("/preloader")({
  head: () => ({
    meta: [
      { title: "Loader — превью" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: LoaderPreview,
});

// Steps from parametr.space preloader
const STEPS = [0, 14, 22, 46, 71, 95, 100];
// Duration of the line-fill between STEPS[i] and STEPS[i+1] — slower, more "cinematic"
const STEP_DURATIONS = [700, 500, 1000, 900, 900, 400];
const HOLD_END = 1100;
const HOLD_START = 300;
// Number switch tween (matches the vertical slide)
const NUMBER_SWITCH_MS = 720;
const AFTER_NUMBER_SWITCH_HOLD = 120;


function LoaderPreview() {
  const [step, setStep] = useState(0); // index into STEPS
  const [progress, setProgress] = useState(0); // 0..100 for the line

  useEffect(() => {
    let cancelled = false;
    let raf = 0;
    let timer: ReturnType<typeof setTimeout> | null = null;

    const runCycle = () => {
      if (cancelled) return;
      setStep(0);
      setProgress(0);

      const play = (i: number) => {
        if (cancelled) return;
        if (i >= STEPS.length - 1) {
          timer = setTimeout(runCycle, HOLD_END);
          return;
        }
        const from = STEPS[i];
        const to = STEPS[i + 1];
        const dur = STEP_DURATIONS[i];
        const start = performance.now();

        const tick = (t: number) => {
          if (cancelled) return;
          const p = Math.min(1, (t - start) / dur);
          const eased =
            p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
          const nextProgress = p === 1 ? to : from + (to - from) * eased;
          setProgress(nextProgress);
          if (p < 1) {
            raf = requestAnimationFrame(tick);
          } else {
            // The number changes only after the line has physically reached this checkpoint.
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
    };

    runCycle();
    return () => {
      cancelled = true;
      if (raf) cancelAnimationFrame(raf);
      if (timer) clearTimeout(timer);
    };
  }, []);

  return (
    <div className="fixed inset-0 z-[9999] bg-white">
      {/* Numbers — big, right-aligned, sit directly above the horizontal line */}
      <div
        className="absolute right-0 overflow-hidden text-[#181818]"
        style={{
          bottom: "calc(50% + clamp(6px, 0.8vw, 16px))",
          paddingRight: "clamp(24px, 3vw, 56px)",
          height: "1em",
          fontFamily: '"TT Firs Neue", Helvetica, Arial, sans-serif',
          fontWeight: 500,
          fontSize: "clamp(96px, 13vw, 220px)",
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

      {/* Left — logo + rotating text barrel, mirroring the numbers row */}
      <div
        className="absolute left-0 flex items-end gap-[2px]"
        style={{
          bottom: "calc(50% + clamp(18px, 2vw, 36px) + 1.5vh)",
          paddingLeft: "clamp(24px, 3vw, 56px)",
          color: "#181818",
          fontFamily: '"Panton", "TT Firs Neue", Helvetica, Arial, sans-serif',
        }}
      >
        <svg
          viewBox="0 0 859 412"
          xmlns="http://www.w3.org/2000/svg"
          aria-label="Логотип"
          style={{
            height: "clamp(32px, 4vw, 64px)",
            width: "auto",
            display: "block",
            overflow: "visible",
          }}
        >
          {/* т */}
          <path
            d="M658.213 76.8312C687.9 64.9437 719.205 59 753.209 59C823.916 59 859 94.6623 859 166.527V330.25C859 342.677 855.222 347 842.807 347H813.121C800.707 347 796.389 342.677 796.389 330.25V168.689C796.389 133.567 779.117 116.276 744.033 116.276C727.841 116.276 710.569 119.518 691.678 126.002C695.456 136.268 697.615 149.777 697.615 166.527V330.25C697.615 342.677 693.297 347 680.883 347H651.736C639.322 347 635.004 342.677 635.004 330.25V168.689C635.004 133.567 617.192 116.276 582.109 116.276C566.456 116.276 552.423 118.437 538.929 122.76C536.23 123.841 534.611 126.002 534.611 129.244V330.25C534.611 342.677 530.833 347 518.418 347H488.732C476.318 347 472 342.677 472 330.25V108.171C472 90.8799 476.318 84.3959 493.05 77.3715C522.736 64.9437 555.661 59 591.285 59C619.891 59 642.021 64.9437 658.213 76.8312Z"
            fill="black"
          />
          {/* звёздочка */}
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
            fontSize: "calc(clamp(32px, 4vw, 64px) * 1.4)",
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

      {/* Horizontal line — vertically centered on the screen, filled from left */}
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
