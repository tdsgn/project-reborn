import { useEffect, useRef, useState } from "react";
import { StoriesRow } from "./StoriesRow";
import showreel1080 from "@/assets/showreel-v2-1080.mp4.asset.json";
import showreel720 from "@/assets/showreel-v2-720.mp4.asset.json";
import showreel540 from "@/assets/showreel-v2-540.mp4.asset.json";
import showreelPoster from "@/assets/showreel-v2-poster.jpg.asset.json";



// Anchors to silent-house.com typography + user's screenshot spacing:
// - large top padding above the text row
// - stories row directly under the left paragraph
// - deep bottom padding before the full-width showreel
export function Hero() {
  return (
    <section className="relative w-full px-5 md:px-10">
      {/* Row 1 — big top offset so headline sits well below header (matches screenshot 2) */}
      <div className="grid grid-cols-1 gap-6 pt-[110px] md:grid-cols-12 md:gap-16 md:pt-[220px]">
        <div className="order-2 md:order-1 md:col-span-5 md:pt-3">
          <p
            className="lv-m-hero-lead max-w-[460px] text-[#666]"
            style={{
              fontWeight: 400,
              fontSize: "20px",
              lineHeight: 1.35,
              letterSpacing: "-0.02em",
            }}
          >
            Больше 17 лет создаём цифровые продукты. Умеем делать сложные проекты со множеством
            интеграций, работать в сжатые сроки, объединяя данные, клиентский опыт и
            фокусируясь на результате
          </p>

        </div>

        <div className="order-1 md:order-2 md:col-span-7">
          <h1
            className="lv-m-hero-title text-foreground"
            style={{
              fontWeight: 450,
              fontSize: "clamp(29px, 3.75vw, 55px)",
              lineHeight: 1.05,
              letterSpacing: "-0.04em",
            }}
          >
            Мы находим смыслы, умеем их грамотно и красиво упаковывать. Становимся человечной
            командой, которой можно доверять
          </h1>
        </div>
      </div>


      {/* Row 2 — stories under the left paragraph */}
      <div className="mt-[66px] md:mt-[146px]">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-16">
          <div className="md:col-span-7">
            <StoriesRow />
          </div>
          <div className="md:col-span-5" />
        </div>
      </div>

      {/* Air after stories, before the marquee divider line */}
      <div className="h-[50px] md:h-[110px]" />


    </section>
  );
}

/** Silent-house–style showreel that expands to full-bleed as you scroll it into view. */
export function Showreel() {
  const ref = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // Expand later and slower: start near top of viewport, fully expanded well after.
      const start = vh * 0.6;
      const end = -vh * 0.3;
      const p = (start - rect.top) / (start - end);
      setProgress(Math.max(0, Math.min(1, p)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    window.addEventListener("site-preloader:done", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("site-preloader:done", onScroll);
    };
  }, []);


  // Interpolate horizontal padding from 40px down to 0.
  // На мобильных шоурил сразу во всю ширину экрана.
  const isMobile = typeof window !== "undefined" && window.innerWidth < 768;
  const pad = isMobile ? "0px" : `${(1 - progress) * 40}px`;
  const radius = isMobile ? "0px" : `${(1 - progress) * 8}px`;

  return (
    <section ref={ref} className="w-full pt-2 md:pt-3" style={{ paddingLeft: pad, paddingRight: pad }}>
      <div
        data-showreel
        className="relative aspect-[16/9] w-full overflow-hidden bg-neutral-900"
        style={{ borderRadius: radius }}
      >
        <ShowreelVideo />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
      </div>
    </section>
  );
}

/**
 * Бесшовная загрузка шоурила:
 * 1) постер виден мгновенно (он же poster у <video>),
 * 2) при подходе к вьюпорту стартует лёгкая версия (540p) — быстрый первый кадр,
 * 3) когда страница полностью загружена и браузер простаивает, качество тихо
 *    повышается до 720p/1080p: кадр «замораживается» на canvas, поэтому подмена
 *    источника не видна и не вызывает рывков.
 */
function ShowreelVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);
  const started = useRef(false);
  const upgraded = useRef(false);

  const bestSrc = () => {
    const conn = (navigator as any).connection;
    if (conn?.saveData || (conn?.effectiveType && /(^|-)2g|3g/.test(conn.effectiveType)))
      return null;
    const w = window.innerWidth * Math.min(window.devicePixelRatio || 1, 2);
    if (w < 1000) return null;
    if (w < 1700) return showreel720.url;
    return showreel1080.url;
  };

  // 1. Грузим лёгкую версию сразу при монтировании (пока идёт прелоадер),
  //    из кеша она стартует мгновенно — без стоп-кадра.
  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    started.current = true;
    el.preload = "auto";
    el.src = showreel540.url;
    el.load();
    el.play().catch(() => {});

    // Пауза, когда блок далеко за экраном — экономим CPU/батарею.
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) el.play().catch(() => {});
          else el.pause();
        }
      },
      { rootMargin: "1200px 0px", threshold: 0.01 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);


  // 2. Тихий апгрейд качества — только после window.load и в простое
  useEffect(() => {
    if (!ready || upgraded.current) return;
    const target = bestSrc();
    if (!target) return;
    upgraded.current = true;

    let cancelled = false;
    let hi: HTMLVideoElement | null = null;

    const startUpgrade = () => {
      if (cancelled) return;
      hi = document.createElement("video");
      hi.muted = true;
      hi.preload = "auto";
      hi.src = target;
      hi.addEventListener(
        "canplaythrough",
        () => {
          if (cancelled) return;
          const el = videoRef.current;
          const canvas = canvasRef.current;
          if (!el) return;
          // «Замораживаем» текущий кадр, чтобы подмена была невидимой
          if (canvas) {
            canvas.width = el.videoWidth || 1280;
            canvas.height = el.videoHeight || 720;
            try {
              canvas.getContext("2d")?.drawImage(el, 0, 0, canvas.width, canvas.height);
              canvas.style.opacity = "1";
            } catch {}
          }
          const t = el.currentTime;
          el.src = target;
          el.load();
          const resume = () => {
            try {
              el.currentTime = t;
            } catch {}
            el.play().catch(() => {});
          };
          el.addEventListener("loadedmetadata", resume, { once: true });
          el.addEventListener(
            "playing",
            () => {
              if (canvas) canvas.style.opacity = "0";
            },
            { once: true },
          );
        },
        { once: true },
      );
      hi.load();
    };

    const schedule = () => {
      const ric = (window as any).requestIdleCallback;
      if (ric) ric(startUpgrade, { timeout: 3000 });
      else setTimeout(startUpgrade, 1200);
    };

    if (document.readyState === "complete") schedule();
    else window.addEventListener("load", schedule, { once: true });

    return () => {
      cancelled = true;
      window.removeEventListener("load", schedule);
      if (hi) hi.removeAttribute("src");
    };
  }, [ready]);

  return (
    <>
      <video
        ref={videoRef}
        className="absolute inset-0 h-full w-full object-cover"
        poster={showreelPoster.url}
        autoPlay
        muted
        loop
        playsInline
        preload="none"
        onPlaying={() => setReady(true)}
      />
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-200"
      />
    </>
  );
}




