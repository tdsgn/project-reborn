import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { X, Pause, Play } from "lucide-react";
import type { Talk } from "@/data/talks";


type Props = {
  talk: Talk;
  open: boolean;
  onClose: () => void;
};

/**
 * Сторис-плеер для «говорящих» вертикальных видео.
 * Видео монтируется только при открытии — до этого сеть не трогаем.
 */
export function TalkStoryModal({ talk, open, onClose }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [progress, setProgress] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (!open) return;
    setProgress(0);
    setPaused(false);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  if (!open) return null;

  const toggle = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().catch(() => {});
      setPaused(false);
    } else {
      v.pause();
      setPaused(true);
    }
  };

  return createPortal(
    <div
      className="fixed inset-0 z-[120] flex items-center justify-center bg-black/95 p-0 md:p-6"
      onClick={onClose}
    >
      <button
        onClick={onClose}
        aria-label="Закрыть"
        className="absolute right-4 top-4 z-10 grid h-[66px] w-[66px] place-items-center rounded-full bg-white/10 text-white backdrop-blur transition-colors hover:bg-white/20 md:right-8 md:top-8"
      >
        <X className="h-9 w-9" strokeWidth={1.6} />
      </button>


      <div
        className="lv-talk-modal relative h-full w-full overflow-hidden bg-neutral-950 md:h-[90vh] md:w-auto md:rounded-3xl"
        style={{ aspectRatio: "9 / 16" }}
        onClick={(e) => e.stopPropagation()}
      >
        <video
          ref={videoRef}
          src={talk.src}
          poster={talk.poster}
          className="h-full w-full object-contain md:object-cover"
          autoPlay
          playsInline
          preload="auto"
          onClick={toggle}
          onTimeUpdate={(e) => {
            const v = e.currentTarget;
            if (v.duration) setProgress((v.currentTime / v.duration) * 100);
          }}
          onEnded={onClose}
        />

        {/* Прогресс как в сторис */}
        <div className="pointer-events-none absolute inset-x-3 top-3 h-[3px] overflow-hidden rounded-full bg-white/25 md:inset-x-5 md:top-5">
          <div
            className="h-full rounded-full bg-white transition-[width] duration-150 ease-linear"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Подпись */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-5 pb-6 pt-16 md:px-7 md:pb-8">
          <div
            className="uppercase text-white/60"
            style={{ fontSize: "11px", fontWeight: 500, letterSpacing: "0.18em" }}
          >
            {talk.role}
          </div>
          <div
            className="mt-1 text-white"
            style={{ fontSize: "clamp(19px, 2vw, 24px)", fontWeight: 600, letterSpacing: "-0.02em" }}
          >
            {talk.speaker} — {talk.title}
          </div>
        </div>

        {paused && (
          <button
            onClick={toggle}
            aria-label="Продолжить"
            className="absolute inset-0 grid place-items-center bg-black/25"
          >
            <span className="grid h-16 w-16 place-items-center rounded-full bg-white/90 text-black">
              <Play className="ml-1 h-7 w-7 fill-black" />
            </span>
          </button>
        )}
        {!paused && (
          <button
            onClick={toggle}
            aria-label="Пауза"
            className="absolute left-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-black/30 text-white opacity-0 transition-opacity hover:opacity-100 md:top-6"
          >
            <Pause className="h-5 w-5" />
          </button>
        )}
      </div>
    </div>,
    document.body,
  );

}
