import { CLIENT_LOGOS_SHORT } from "@/data/clientLogos";
import { byName } from "@/data/team";
import { useEffect, useRef } from "react";
import { Play, ArrowUpRight, ArrowLeft, ArrowRight } from "lucide-react";
import podcastVideo from "@/assets/odnoy.mp4.asset.json";
import pressVc from "@/assets/press/vcru.svg.asset.json";
import pressHabr from "@/assets/press/habr.svg.asset.json";
import pressVtomske from "@/assets/press/vtomske.svg.asset.json";
import article1 from "@/assets/articles/article-1.jpg.asset.json";
import article2 from "@/assets/articles/article-2.jpg.asset.json";
import article3 from "@/assets/articles/article-3.jpg.asset.json";
import article4 from "@/assets/articles/article-4.jpg.asset.json";

const pressLogos: Record<string, string> = {
  "vc.ru": pressVc.url,
  habr: pressHabr.url,
  "news.vtomske.ru": pressVtomske.url,
};

const clientLogos = CLIENT_LOGOS_SHORT;

const articles = [
  {
    author: byName("Карина").name,
    role: byName("Карина").role,
    avatar: byName("Карина").photo,
    cover:
      article1.url,
    title:
      "Продуктовый подход и CustDev в проектах — как применить продуктовые знания при разработке",
    reads: "5 105",
    href: "https://vc.ru/marketing/513177-provalili-produkt-no-uluchshili-zakaznuyu-razrabotku",
    source: "vc.ru",
  },
  {
    author: byName("Александр").name,
    role: byName("Александр").role,
    avatar: byName("Александр").photo,
    cover:
      article2.url,
    title:
      "«Я не буду за это платить!» — роль тестировщиков в проектах и шаблоны документов",
    reads: "3 338",
    href: "https://habr.com/ru/post/692976/",
    source: "habr",
  },
  {
    author: byName("Валерий").name,
    role: byName("Валерий").role,
    avatar: byName("Валерий").photo,
    cover:
      article3.url,
    title:
      "Как выбрать разработчика для сайта: советы поиска студии и на что обратить внимание",
    reads: "4 497",
    href: "https://vc.ru/flood/28646-kak-vybrat-razrabotchika-dlya-sayta-sovety-poiska-studii",
    source: "vc.ru",
  },
  {
    author: byName("Анастасия").name,
    role: byName("Анастасия").role,
    avatar: byName("Анастасия").photo,
    cover:
      article4.url,
    title:
      "Студия ТМ — одно из самых награждаемых digital-агентств Сибири",
    reads: "1 245",
    href: "https://news.vtomske.ru/news/155974-studiya-t-odno-iz-samyh-nagrajdaemyh-digital-agentstv-v-sibiri",
    source: "news.vtomske.ru",
  },
];

/**
 * Full "YouTube" wordmark — red rounded play badge + bold word.
 * Sized by the parent via font-size / height utilities.
 */
function YouTubeMark({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-[0.35em] leading-none ${className}`}>
      <span
        className="grid place-items-center rounded-[0.28em] bg-[#FF0000]"
        style={{ height: "1em", width: "1.42em" }}
      >
        <svg viewBox="0 0 24 24" className="h-[0.7em] w-[0.7em]" aria-hidden="true">
          <path d="M9 7.5v9l7-4.5-7-4.5z" fill="#fff" />
        </svg>
      </span>
      <span
        className="text-[#0a0a0a]"
        style={{ fontSize: "1em", fontWeight: 700, letterSpacing: "-0.03em" }}
      >
        YouTube
      </span>
    </span>
  );
}

const stats = [
  { n: "120+", l: "выпусков" },
  { n: "2.4M", l: "просмотров" },
  { n: "180K", l: "подписчиков" },
  { n: "4 года", l: "в эфире" },
];

export function Media() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const drag = useRef({ down: false, startX: 0, startScroll: 0, moved: false });

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = scrollerRef.current;
    if (!el) return;
    drag.current = {
      down: true,
      startX: e.clientX,
      startScroll: el.scrollLeft,
      moved: false,
    };
    el.setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!drag.current.down) return;
    const el = scrollerRef.current;
    if (!el) return;
    const dx = e.clientX - drag.current.startX;
    if (Math.abs(dx) > 5) drag.current.moved = true;
    el.scrollLeft = drag.current.startScroll - dx;
  };
  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    drag.current.down = false;
    try {
      scrollerRef.current?.releasePointerCapture(e.pointerId);
    } catch {}
  };
  const onClickCapture = (e: React.MouseEvent<HTMLDivElement>) => {
    if (drag.current.moved) {
      e.preventDefault();
      e.stopPropagation();
    }
  };
  // A horizontal scroller "latches" the wheel in Chrome: a vertical wheel over
  // it can stall the page scroll. Hand vertical intent back to the window.
  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return; // real horizontal intent
      e.preventDefault();
      window.scrollBy({ top: e.deltaY, behavior: "auto" });
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);

  const scrollByDir = (dir: 1 | -1) => {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.6, behavior: "smooth" });
  };


  return (
    <section
      id="media"
      className="relative w-full bg-white pt-[14rem] pb-24 text-[#0a0a0a] md:pt-[16rem] md:pb-32"
    >
      <div className="relative z-10 px-8 md:px-12">
        {/* ————————————— Video + copy — heading above video on the right, left column aligned to same top */}
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-32">
          {/* Right column — copy on top, 2×2 stats below */}
          <div className="order-2 flex flex-col gap-12 md:order-2" data-reveal-stagger="0.1">

            {/* Invisible spacer that mirrors the left-column heading so the
                paragraph starts at the same Y as the video top. */}
            <div aria-hidden data-no-reveal className="hidden md:block" style={{ visibility: "hidden" }}>
              <h2
                style={{
                  fontWeight: 500,
                  fontSize: "clamp(40px, 4.2vw, 72px)",
                  lineHeight: 0.98,
                  letterSpacing: "-0.04em",
                }}
              >
                Делаем первый и крупнейший подкаст про IT, digital и бизнес в России
              </h2>
            </div>

            <div>
              <p
                className="text-[#0a0a0a]"
                style={{
                  fontSize: "clamp(26px, 2.2vw, 40px)",
                  fontWeight: 500,
                  lineHeight: 1.15,
                  letterSpacing: "-0.025em",
                }}
              >
                Мы запустили его одними из первых на рынке — интервью с
                основателями студий, продакт-менеджерами, разработчиками и
                предпринимателями. Без пресс-релизов, без глянца
              </p>

              <a
                href="https://youtube.com/@odnoynogoy"
                target="_blank"
                rel="noreferrer"
                className="group/allep relative mt-[200px] inline-flex w-fit items-center gap-4 overflow-hidden rounded-full border border-black/25 py-4 pl-7 pr-3 text-[#0a0a0a] transition-colors hover:border-[#0a0a0a] hover:bg-[#0a0a0a] hover:text-white"
                style={{ fontSize: "clamp(16px, 1.1vw, 19px)", fontWeight: 500, letterSpacing: "-0.01em" }}
              >
                <span className="relative block overflow-hidden">
                  <span className="block transition-transform duration-500 group-hover/allep:-translate-y-full">
                    Смотреть все выпуски
                  </span>
                  <span className="absolute inset-0 block translate-y-full transition-transform duration-500 group-hover/allep:translate-y-0">
                    Смотреть все выпуски
                  </span>
                </span>
                <span className="relative grid h-11 w-11 shrink-0 overflow-hidden place-items-center rounded-full bg-[#0a0a0a] text-white transition-colors group-hover/allep:bg-white group-hover/allep:text-[#0a0a0a]">
                  <ArrowUpRight
                    className="h-5 w-5 transition-transform duration-500 group-hover/allep:translate-x-[200%] group-hover/allep:-translate-y-[200%]"
                    strokeWidth={1.75}
                  />
                  <ArrowUpRight
                    className="absolute h-5 w-5 -translate-x-[200%] translate-y-[200%] transition-transform duration-500 group-hover/allep:translate-x-0 group-hover/allep:translate-y-0"
                    strokeWidth={1.75}
                  />
                </span>
              </a>
            </div>

            <div className="border-t border-black/15 pt-8">
              <div
                className="mb-5 uppercase text-black/45"
                style={{ fontSize: "12px", fontWeight: 500, letterSpacing: "0.18em" }}
              >
                снимали для
              </div>
              <div className="flex flex-wrap items-center gap-x-10 gap-y-5 md:gap-x-14 md:gap-y-6">
                {clientLogos.map((l) => (
                  <span
                    key={l.name}
                    className="flex h-16 shrink-0 items-center md:h-[74px]"
                    style={l.offsetY ? { transform: `translateY(${l.offsetY}px)` } : undefined}
                  >
                    <img
                      src={l.url}
                      alt={l.name}
                      loading="lazy"
                      draggable={false}
                      className="h-full w-auto max-w-[230px] object-contain opacity-75 grayscale transition duration-300 hover:opacity-100 hover:grayscale-0 md:max-w-[276px]"
                    />
                  </span>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-x-8 gap-y-10">
              {stats.map((s) => (
                <div key={s.l}>
                  <div
                    style={{
                      fontSize: "clamp(52px, 4.6vw, 88px)",
                      fontWeight: 500,
                      letterSpacing: "-0.045em",
                      lineHeight: 0.9,
                    }}
                  >
                    {s.n}
                  </div>
                  <div
                    className="mt-4 uppercase text-black/55"
                    style={{ fontSize: "13px", fontWeight: 500, letterSpacing: "0.18em" }}
                  >
                    {s.l}
                  </div>
                </div>
              ))}
            </div>

          </div>

          {/* Left column (now on the left) — heading on top, video below */}
          <div className="order-1 flex flex-col gap-10 md:order-1 md:gap-12" data-reveal-stagger="0.1">
            <div>
              <h2
                style={{
                  fontWeight: 500,
                  fontSize: "clamp(40px, 4.2vw, 72px)",
                  lineHeight: 0.98,
                  letterSpacing: "-0.04em",
                }}
              >
                Делаем первый и крупнейший подкаст про IT, digital и бизнес в России
              </h2>
            </div>

            <a
              href="https://youtube.com/@odnoynogoy"
              target="_blank"
              rel="noreferrer"
              className="group relative block aspect-video w-full overflow-hidden rounded-[22px] bg-neutral-900 transition-shadow duration-500 hover:shadow-[0_0_40px_rgba(0,0,0,0.15)] md:rounded-[28px]"
            >
              <video
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                src={podcastVideo.url}
                autoPlay
                loop
                muted
                playsInline
              />
              <div className="absolute inset-0 bg-black/25 transition-colors duration-500 group-hover:bg-black/45" />

              <span
                className="absolute left-5 top-5 inline-flex items-center rounded-full bg-white/95 px-4 py-2.5 uppercase text-[#0a0a0a] md:left-6 md:top-6 md:px-5 md:py-2.5"
                style={{ fontSize: "11px", fontWeight: 500, letterSpacing: "0.16em" }}
              >
                @odnoynogoy
              </span>

              <span
                className="pointer-events-none absolute left-1/2 top-1/2 grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white/12 backdrop-blur-md ring-1 ring-white/40 transition-transform duration-500 group-hover:scale-105"
                style={{ height: "clamp(144px, 16vw, 230px)", width: "clamp(144px, 16vw, 230px)" }}
              >
                <Play
                  className="ml-2 fill-white stroke-white"
                  style={{ height: "40%", width: "40%" }}
                  strokeWidth={1}
                />
              </span>
            </a>
          </div>
        </div>




        {/* ————————————— Articles */}

        <div className="mt-40 md:mt-[17rem]">
          <div className="mb-14 grid grid-cols-1 items-end gap-10 md:mb-16 md:grid-cols-12 md:gap-16" data-reveal-stagger="0.1">
            <div className="md:col-span-3">
              <h3
                style={{
                  fontWeight: 500,
                  fontSize: "clamp(56px, 6.5vw, 112px)",
                  lineHeight: 0.95,
                  letterSpacing: "-0.04em",
                }}
              >
                Медиа
              </h3>
            </div>
            <div className="md:col-span-7">
              <p
                className="text-[#0a0a0a]"
                style={{
                  fontWeight: 450,
                  fontSize: "clamp(28px, 3.75vw, 54px)",
                  lineHeight: 1.05,
                  letterSpacing: "-0.04em",
                }}
              >
                Мы пишем для крупнейших<br />изданий страны
              </p>
            </div>
            <div className="flex items-center justify-start gap-3 md:col-span-2 md:justify-end">
              <button
                type="button"
                onClick={() => scrollByDir(-1)}
                aria-label="Пролистать назад"
                className="grid h-14 w-14 place-items-center rounded-full border border-black/25 text-[#0a0a0a] transition-colors hover:border-[#0a0a0a] hover:bg-[#0a0a0a] hover:text-white md:h-16 md:w-16"
              >
                <ArrowLeft className="h-5 w-5 md:h-6 md:w-6" strokeWidth={1.75} />
              </button>
              <button
                type="button"
                onClick={() => scrollByDir(1)}
                aria-label="Пролистать вперёд"
                className="grid h-14 w-14 place-items-center rounded-full border border-black/25 text-[#0a0a0a] transition-colors hover:border-[#0a0a0a] hover:bg-[#0a0a0a] hover:text-white md:h-16 md:w-16"
              >
                <ArrowRight className="h-5 w-5 md:h-6 md:w-6" strokeWidth={1.75} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Horizontal drag-scroll — ~3 cards visible, grab cursor */}
      <div className="relative -mt-6">
        <div
          ref={scrollerRef}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          onClickCapture={onClickCapture}
          className="lv-media-scroller flex cursor-grab select-none gap-14 overflow-x-auto px-8 pt-12 pb-12 active:cursor-grabbing md:gap-24 md:px-12 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          data-reveal-stagger="0.1"
          style={{ touchAction: "pan-y" }}
        >
          {articles.map((a) => (
            <a
              key={a.href}
              href={a.href}
              target="_blank"
              rel="noreferrer"
              draggable={false}
              className="lv-media-card group flex w-[85vw] shrink-0 flex-col sm:w-[60vw] md:w-[calc((100vw-3rem-12rem)/2.1)]"
            >
              <div className="relative aspect-video w-full overflow-hidden rounded-[22px] bg-neutral-200 transition-shadow duration-500 group-hover:shadow-[0_0_40px_rgba(0,0,0,0.15)] md:rounded-[28px]">
                <img
                  src={a.cover}
                  alt=""
                  loading="lazy"
                  draggable={false}
                  className="pointer-events-none h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                <span
                  className="absolute left-4 top-4 rounded-full bg-white px-3.5 py-1.5 uppercase text-[#0a0a0a]"
                  style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.06em" }}
                >
                  {a.source}
                </span>
                <span
                  className="absolute right-4 top-4 rounded-full bg-white px-3.5 py-1.5 uppercase text-[#0a0a0a]"
                  style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.06em" }}
                >
                  {a.reads} прочтений
                </span>

                <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/55 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  <span
                    className="grid h-32 w-32 place-items-center rounded-full bg-white text-center text-[#0a0a0a] transition-transform duration-500 scale-90 group-hover:scale-100 md:h-[180px] md:w-[180px]"
                    style={{
                      fontWeight: 400,
                      fontSize: "clamp(14px, 1.12vw, 18px)",
                      lineHeight: 1.2,
                      letterSpacing: "-0.02em",
                    }}
                  >
                    <span className="flex flex-col items-center gap-3">
                      <ArrowUpRight className="h-[38px] w-[38px] md:h-[51px] md:w-[51px]" strokeWidth={1.25} />
                      <span>Читать статью</span>
                    </span>
                  </span>
                </div>
              </div>

              <div className="mt-6 flex w-full items-start gap-4">
                <h4
                  className="flex-1 text-[#0a0a0a]"
                  style={{
                    fontSize: "clamp(20px, 1.5vw, 26px)",
                    fontWeight: 500,
                    lineHeight: 1.2,
                    letterSpacing: "-0.02em",
                  }}
                >
                  {a.title}
                </h4>
                <ArrowUpRight
                  className="mt-1 h-6 w-6 shrink-0 text-black/50 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-black md:h-7 md:w-7"
                  strokeWidth={1.5}
                />
              </div>

              <div className="mt-5 flex w-full items-center gap-4">
                <span className="block h-20 w-20 shrink-0 overflow-hidden rounded-full ring-1 ring-black/10 md:h-24 md:w-24">
                  <img
                    src={a.avatar}
                    alt={a.author}
                    draggable={false}
                    className="pointer-events-none h-full w-full object-cover object-[center_18%]"
                  />
                </span>

                <span className="flex min-w-0 flex-1 flex-col leading-tight text-[#0a0a0a]">
                  <span
                    style={{
                      fontSize: "clamp(16px, 1.1vw, 19px)",
                      fontWeight: 500,
                      letterSpacing: "-0.01em",
                    }}
                  >
                    {a.author}
                  </span>
                  <span
                    className="mt-1 uppercase text-black/55"
                    style={{ fontSize: "11px", fontWeight: 500, letterSpacing: "0.16em" }}
                  >
                    {a.role}
                  </span>
                </span>
                {pressLogos[a.source] && (
                  <img
                    src={pressLogos[a.source]}
                    alt={a.source}
                    draggable={false}
                    className="pointer-events-none ml-auto h-7 w-auto shrink-0 object-contain md:h-9"
                  />
                )}
              </div>

            </a>
          ))}
        </div>
      </div>


    </section>
  );
}
