import { useEffect, useRef, useState } from "react";

/**
 * Rotated grid of image tiles that drift horizontally as the user scrolls
 * past the section. Inspired by tdsgn.ru — on a clean white background.
 * Section is capped at 90vh; tiles are large and every slot is filled.
 */

const BASE = "https://tdsgn.ru/images/main/new";
const pool = [
  "1.jpg", "2.jpg", "3.jpg", "4.jpg", "5.jpg", "6.jpg", "7.jpg",
  "8.jpg", "9.jpg", "10.jpg", "11.jpg", "12.jpg", "13.jpg", "14.jpg",
  "15.jpg", "16.jpg", "18.jpg", "19.jpg", "20.jpg", "21.jpg",
].map((f) => `${BASE}/${f}`);

// 6 rows × 7 tiles, each cell filled, seeded to avoid neighbour duplicates.
const rows: string[][] = [
  [3, 12, 5, 13, 1, 17, 8],
  [11, 6, 14, 2, 15, 9, 4],
  [7, 0, 10, 18, 6, 16, 12],
  [14, 19, 3, 11, 8, 1, 5],
  [2, 17, 9, 15, 13, 4, 10],
  [16, 0, 18, 7, 19, 12, 3],
].map((row) => row.map((i) => pool[i % pool.length]));

const speeds = [1, -1, 1, -1, 1, -1];

export function ParallaxTiles() {
  const sectionRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const center = rect.top + rect.height / 2;
      const p = (vh / 2 - center) / (vh / 2 + rect.height / 2);
      setProgress(Math.max(-1, Math.min(1, p)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="lv-tiles relative w-full overflow-hidden bg-white"
      style={{ height: "90vh" }}
      aria-hidden="true"
    >
      <div
        className="lv-tiles-grid absolute left-1/2 top-1/2 flex h-[156%] w-[180%] flex-col gap-4 md:gap-4"
        style={{
          transform: "translate(-50%, -50%) rotate(-8deg)",
          transformOrigin: "center",
        }}
      >
        {rows.map((row, i) => {
          const drift = speeds[i] * progress * 320;
          return (
            <div
              key={i}
              className="flex w-full flex-1 gap-2 md:gap-4"
              style={{
                transform: `translate3d(${drift}px, 0, 0)`,
                willChange: "transform",
              }}
            >
              {row.map((src, j) => (
                <div
                  key={j}
                  className="lv-tile flex-1 overflow-hidden rounded-2xl bg-neutral-100"
                >
                  <img
                    src={src}
                    alt=""
                    loading="lazy"
                    className="lv-tile-img h-full w-full object-cover"
                  />
                </div>
              ))}
            </div>
          );
        })}
      </div>
    </section>
  );
}
