import { useEffect, useState } from "react";

const LOADER_KEY = "tdsgn_loaded_v1";

/**
 * Parametr-style preloader:
 * - big percentage number pinned to bottom-right
 * - thin horizontal line running the full width just above it,
 *   growing from left (0%) to right (100%) as progress fills
 * - on complete, curtain fades out
 */
export function Loader() {
  const [progress, setProgress] = useState(0);
  const [hidden, setHidden] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (typeof window !== "undefined" && sessionStorage.getItem(LOADER_KEY)) {
      setHidden(true);
      return;
    }
    const start = performance.now();
    const duration = 2000;
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(100, ((t - start) / duration) * 100);
      setProgress(p);
      if (p < 100) {
        raf = requestAnimationFrame(tick);
      } else {
        sessionStorage.setItem(LOADER_KEY, "1");
        setTimeout(() => setHidden(true), 500);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  if (!mounted || hidden) return null;

  const shown = Math.floor(progress);

  return (
    <div
      className="fixed inset-0 z-[100] bg-background transition-opacity duration-500"
      style={{ opacity: progress >= 100 ? 0 : 1 }}
      aria-hidden="true"
    >
      {/* Progress line — full width, grows to 100% */}
      <div className="absolute inset-x-0 bottom-[180px] md:bottom-[220px] h-px bg-foreground/10">
        <div
          className="h-full bg-foreground"
          style={{ width: `${progress}%`, transition: "width 60ms linear" }}
        />
      </div>

      {/* Percentage — bottom-right, huge */}
      <div className="absolute bottom-6 right-6 md:bottom-10 md:right-10 flex items-end leading-none tabular-nums text-foreground">
        <span
          style={{
            fontWeight: 400,
            fontSize: "clamp(73px, 10vw, 155px)",
            letterSpacing: "-0.02em",
            lineHeight: 0.85,
          }}
        >
          {shown}%
        </span>
      </div>
    </div>
  );
}
