import { useEffect, useRef, useState } from "react";

type Props = {
  /** Fallback single-source url (внешние видео) */
  src?: string;
  /** Оптимизированные исходники */
  webm?: string;
  mp4?: string;
  poster?: string;
  className?: string;
};

/**
 * Обложка-видео: подгружается только когда карточка приближается к вьюпорту,
 * зациклена, без звука, автоплей при появлении и пауза когда ушла с экрана.
 */
export function CoverVideo({ src, webm, mp4, poster, className }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const [load, setLoad] = useState(false);

  const visible = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          visible.current = e.isIntersecting;
          if (e.isIntersecting) {
            setLoad(true);
            el.play().catch(() => {});
          } else {
            el.pause();
          }
        });
      },
      { rootMargin: "400px 0px", threshold: 0.01 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // <source> добавляются после монтирования — нужен явный load()
  useEffect(() => {
    const el = ref.current;
    if (!el || !load) return;
    el.load();
    if (visible.current) el.play().catch(() => {});
  }, [load]);


  const sources = webm || mp4 ? [webm, mp4].filter(Boolean) : src ? [src] : [];

  return (
    <video
      ref={ref}
      poster={poster || undefined}
      autoPlay
      muted
      loop
      playsInline
      preload="none"
      className={className}
    >
      {load &&
        sources.map((u) => (
          <source
            key={u}
            src={u!}
            type={u!.endsWith(".webm") ? "video/webm" : "video/mp4"}
          />
        ))}
    </video>
  );
}
