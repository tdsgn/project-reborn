import { useEffect, useRef } from "react";

type Props = React.VideoHTMLAttributes<HTMLVideoElement> & { src: string };

/** Видео, которое начинает грузиться только при подходе к вьюпорту. */
export function LazyVideo({ src, className, ...rest }: Props) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) {
            el.pause();
            continue;
          }
          if (!el.src) {
            el.src = src;
            el.load();
          }
          el.play().catch(() => {});
        }
      },
      { rootMargin: "300px 0px", threshold: 0.01 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [src]);

  return <video ref={ref} className={className} preload="none" muted playsInline {...rest} />;
}
