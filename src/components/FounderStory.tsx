import { useEffect, useState } from "react";
import { Play, X } from "lucide-react";

import ceoPhoto from "@/assets/ceo-penkov.jpg.asset.json";

const FOUNDER_PHOTO = ceoPhoto.url;

/**
 * Founder story — a fixed 3:4 card with a looping video cover, a play button,
 * and the caption set as large type over a bottom gradient (no glass plate).
 */
const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

export function FounderStory() {
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState(true);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const reel = document.querySelector<HTMLElement>("[data-showreel]");
      if (!reel) return;
      const rect = reel.getBoundingClientRect();
      // На мобильных прячем карточку, как только шоурил показался снизу.
      const isMobile = window.innerWidth < 768;
      setVisible(rect.top > window.innerHeight * (isMobile ? 0.97 : 0.5));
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
    <>
      <div
        className="fixed bottom-[16px] right-[16px] z-40 flex w-[132px] items-end justify-end md:bottom-[40px] md:right-[40px] md:w-[264px]"
        style={{
          aspectRatio: "3 / 4",
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(24px)",
          pointerEvents: visible ? "auto" : "none",
          transition: `opacity 500ms ${EASE}, transform 500ms ${EASE}`,
        }}
      >

        <button
          onClick={() => setOpen(true)}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          aria-label="Слово учредителя — Принципы Т-студии"
          className="group relative h-full w-full overflow-hidden bg-neutral-900 text-left ring-1 ring-white/10"
          style={{
            borderRadius: 18,
            boxShadow: hovered
              ? "0 32px 60px -20px rgba(0,0,0,0.55), 0 20px 45px -28px rgba(0,0,0,0.45)"
              : "0 25px 60px -20px rgba(0,0,0,0.6)",
            transform: hovered ? "translateY(-10px) scale(1.03)" : "translateY(0) scale(1)",
            transition: `transform 500ms ${EASE}, box-shadow 600ms ${EASE}`,
          }}
        >
          {/* Photo cover */}
          <img
            src={FOUNDER_PHOTO}
            alt="Валерий Пеньков — основатель студии"
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover object-[center_18%]"
            style={{
              transform: "scale(1)",
              transition: `transform 900ms ${EASE}`,
            }}
          />

          {/* Bottom gradient for legibility */}
          <div
            className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-black/25 via-black/5 to-transparent"
            style={{
              opacity: 1,
              transition: `opacity 600ms ${EASE}`,
            }}
          />

          {/* Play button */}
          <span
            className="pointer-events-none absolute left-1/2 top-1/2 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 ring-1 ring-white/40 backdrop-blur-[2px] transition-all duration-600 ease-out group-hover:bg-white/25 md:h-[72px] md:w-[72px]"
            style={{
              transform: "translate(-50%, -50%)",
            }}
          >
            <Play
              className="h-4 w-4 fill-white stroke-white transition-transform duration-600 ease-out group-hover:scale-110 md:h-[26px] md:w-[26px]"
              style={{ marginLeft: 3 }}
            />
          </span>

          {/* Caption — large type over gradient, no plate */}
          <div
            className="absolute inset-x-3 bottom-3 transition-transform duration-600 ease-out group-hover:-translate-y-1 md:inset-x-5 md:bottom-6"
          >
            <div
              className="lv-founder-kicker text-[9px] uppercase text-white/70 md:text-[11px]"
              style={{ fontWeight: 500, letterSpacing: "0.16em" }}
            >
              Слово учредителя
            </div>
            <div
              className="mt-1 text-[13px] text-white md:mt-2 md:text-[22px]"
              style={{ fontWeight: 550, lineHeight: 1.12, letterSpacing: "-0.02em" }}
            >
              Принципы
              <br />
              Т-студии
            </div>
          </div>

        </button>
      </div>

      {open && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/90 p-4"
          onClick={() => setOpen(false)}
        >
          <button
            onClick={() => setOpen(false)}
            aria-label="Закрыть"
            className="absolute right-6 top-6 text-white/80 transition-colors duration-300 ease-out hover:text-white"
          >
            <X className="h-8 w-8" />
          </button>
          <video
            className="aspect-[9/16] h-[85vh] w-auto rounded-2xl bg-neutral-900 object-cover shadow-2xl"
            src="/media/698685c8-1f62-4457-90b2-80be64faff65/odnoy.mp4"
            autoPlay
            controls
            playsInline
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </>
  );
}
