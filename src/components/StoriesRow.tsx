import { useCallback, useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";

const useIsomorphicLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;



import s1 from "@/assets/stories/stories_1.jpg.asset.json";
import s2 from "@/assets/stories/stories_2.jpg.asset.json";
import s3 from "@/assets/stories/stories_3.jpg.asset.json";
import s4 from "@/assets/stories/stories_4.jpg.asset.json";
import s5 from "@/assets/stories/stories_5.jpg.asset.json";
import s6 from "@/assets/stories/stories_6.jpg.asset.json";
import s7 from "@/assets/stories/stories_7.jpg.asset.json";
import s8 from "@/assets/stories/stories_8.jpg.asset.json";
import { byName } from "@/data/team";
import { CASE_MEDIA } from "@/data/caseMedia";
import rbc1 from "@/assets/stories/story-rbc_1.jpg.asset.json";
import rbc2 from "@/assets/stories/story-rbc_2.jpg.asset.json";
import rudn1 from "@/assets/stories/story-rudn_1.jpg.asset.json";
import rudn2 from "@/assets/stories/story-rudn_2.jpg.asset.json";
import s7Mp4 from "@/assets/stories/s7-story.mp4.asset.json";
import s7Webm from "@/assets/stories/s7-story.webm.asset.json";
import s7Poster from "@/assets/stories/s7-story.jpg.asset.json";
import s7img2 from "@/assets/stories/story-s7_2.jpg.asset.json";
import s7img3 from "@/assets/stories/story-s7_3.jpg.asset.json";
import s7img4 from "@/assets/stories/story-s7_4.jpg.asset.json";
import vtb1 from "@/assets/stories/story-vtb_1.jpg.asset.json";
import vtb2 from "@/assets/stories/story-vtb_2.jpg.asset.json";
import vtb3 from "@/assets/stories/story-vtb_3.jpg.asset.json";
import axoft1 from "@/assets/stories/story-axoft.jpg.asset.json";
import alfa1 from "@/assets/stories/story-alfa_1.jpg.asset.json";
import brand1 from "@/assets/story_brand_1.jpg.asset.json";
import brand2 from "@/assets/story_brand_2.jpg.asset.json";
import brand3 from "@/assets/story_brand_3.jpg.asset.json";
import brand4 from "@/assets/story_brand_4.jpg.asset.json";
import avitoPoster from "@/assets/stories/story-avito_poster.jpg.asset.json";
import avito1 from "@/assets/stories/story-avito_1.mp4.asset.json";
import avito2 from "@/assets/stories/story-avito_2.mp4.asset.json";
import avito3 from "@/assets/stories/story-avito_3.mp4.asset.json";




type LinkArea = {
  href: string;
  label?: string;
  /** Кликабельная область поверх картинки, в процентах */
  rect?: { top: string; left: string; width: string; height: string };
};
type Slide = {
  title?: string;
  text?: string;
  img?: string;
  video?: { mp4: string; webm: string; poster: string };
  link?: LinkArea;
};
type StoryGroup = { id: number; title: string; img: string; slides: Slide[] };

/** Пример контента — как в сторис на ochen.digital: короткий заголовок + пара строк. */
const STORIES: StoryGroup[] = [
  {
    id: 1,
    title: "РУДН",
    img: s1.url,
    slides: [
      {
        video: CASE_MEDIA.rudn,
        title: "Новый кейс — библиотека и личный кабинет для РУДН",
      },
      { img: rudn1.url },
      {
        img: rudn2.url,
        link: { href: "/cases/rudn", label: "Смотреть кейс целиком" },
      },
    ],
  },
  {
    id: 2,
    title: "Мы на РБК",
    img: s2.url,
    slides: [
      { img: rbc1.url },
      {
        img: rbc2.url,
        link: {
          href: "https://www.rbc.ru/",
          rect: { top: "25%", left: "10%", width: "80%", height: "25%" },
        },
      },
    ],
  },
  {
    id: 3,
    title: "Авито",
    img: s3.url,
    slides: [
      { img: avitoPoster.url },
      {
        video: { mp4: avito1.url, webm: "", poster: "" },
        link: { href: "https://www.youtube.com/watch?v=GqfcGw2AeQk", label: "Смотреть выпуск" },
      },
      {
        video: { mp4: avito2.url, webm: "", poster: "" },
        link: { href: "https://www.youtube.com/watch?v=GqfcGw2AeQk", label: "Смотреть выпуск" },
      },
      {
        video: { mp4: avito3.url, webm: "", poster: "" },
        link: { href: "https://www.youtube.com/watch?v=GqfcGw2AeQk", label: "Смотреть выпуск" },
      },
    ],
  },
  {
    id: 4,
    title: "S7 Airlines",
    img: s4.url,
    slides: [
      { video: { mp4: s7Mp4.url, webm: s7Webm.url, poster: s7Poster.url } },
      { img: s7img2.url },
      { img: s7img3.url },
      {
        img: s7img4.url,
        link: { href: "/cases/s7", label: "Смотреть кейс целиком" },
      },
    ],
  },
  {
    id: 5,
    title: "Альфа-капитал",
    img: s5.url,
    slides: [
      {
        img: alfa1.url,
        link: { href: "/cases/alfacapital", label: "Смотреть кейс целиком" },
      },
    ],
  },
  {
    id: 6,
    title: "AXOFT",
    img: s6.url,
    slides: [
      {
        img: axoft1.url,
        link: { href: "https://axoftglobal.ru/", label: "Перейти на сайт" },
      },
    ],
  },

  {
    id: 7,
    title: "ВТБ",
    img: s7.url,
    slides: [
      { img: vtb1.url },
      { img: vtb2.url },
      {
        img: vtb3.url,
        link: { href: "/cases/vtb", label: "Смотреть кейс целиком" },
      },
    ],
  },
  {
    id: 9,
    title: "Клиентские ошибки",
    img: byName("Екатерина").photo,
    slides: [
      { title: "Нет одного контакта", text: "Когда задачу пересказывают трём людям — сроки плывут." },
      { title: "Правки без приоритетов", text: "Собираем комментарии в один список и сортируем по важности." },
      { title: "Нет цели", text: "Дизайн без метрики — вкусовщина. Сначала задача, потом макет." },
    ],
  },
  {
    id: 10,
    title: "Новый фирстиль",
    img: byName("Дмитрий").photo,
    slides: [
      { img: brand1.url },
      { img: brand2.url },
      { img: brand3.url },
      {
        img: brand4.url,
      },
    ],
  },
];


const SLIDE_MS = 5000;
const VIEWED_KEY = "lv-stories-viewed";
const RING = 106; // px, базовый диаметр кольца (переопределяется через --lv-ring)
const STROKE = 3; // жирность обводки
const PAD = 4; // отступ между обводкой и фото
const VIEWED_STROKE = "#E0E0E0"; // светлый серый как на ochen.digital

function segmentPaths(count: number) {
  const r = 50 - STROKE / 2;
  const c = 2 * Math.PI * r;
  const gap = count > 1 ? (count > 6 ? c * 0.02 : c * 0.03) : 0;
  const seg = c / count - gap;
  return Array.from({ length: count }, (_, i) => ({
    r,
    c,
    dash: `${seg} ${c - seg}`,
    offset: -((c / count) * i) + gap / 2,
  }));
}

// Кэш в памяти: переживает переходы между страницами без задержки
let viewedCache: Record<number, number> | null = null;

function readViewed(): Record<number, number> {
  if (viewedCache) return viewedCache;
  if (typeof window === "undefined") return {};
  try {
    const raw = localStorage.getItem(VIEWED_KEY) ?? sessionStorage.getItem(VIEWED_KEY);
    viewedCache = raw ? JSON.parse(raw) : {};
  } catch {
    viewedCache = {};
  }
  return viewedCache ?? {};
}

export function StoriesRow() {
  const gradientScope = useId().replace(/:/g, "");
  // Первый рендер должен совпадать с SSR-разметкой, иначе React не обновит
  // атрибуты stroke при гидрации (мисматчи атрибутов не патчатся).
  const [viewed, setViewed] = useState<Record<number, number>>({});
  const [hydratedViewed, setHydratedViewed] = useState(false);

  useIsomorphicLayoutEffect(() => {
    const v = readViewed();
    setViewed(v);
    setHydratedViewed(true);
  }, []);

  // Инлайн-стиль до гидрации снимаем только после того, как React уже
  // перерисовал кольца с правильными цветами.
  useIsomorphicLayoutEffect(() => {
    if (!hydratedViewed) return;
    document.getElementById("__stories_viewed")?.remove();
  }, [hydratedViewed, viewed]);



  useEffect(() => {
    if (!Object.keys(viewed).length) return;
    viewedCache = viewed;
    try {
      sessionStorage.setItem(VIEWED_KEY, JSON.stringify(viewed));
      localStorage.setItem(VIEWED_KEY, JSON.stringify(viewed));
    } catch {
      /* noop */
    }
  }, [viewed]);

  const [openGroup, setOpenGroup] = useState<number | null>(null);
  const [slideIndex, setSlideIndex] = useState(0);
  const [lastIdx, setLastIdx] = useState<Record<number, number>>({});
  const [paused, setPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const rafRef = useRef<number | null>(null);
  const dragRef = useRef<{ x: number; t: number } | null>(null);


  const groupIdx = useMemo(
    () => (openGroup === null ? -1 : STORIES.findIndex((s) => s.id === openGroup)),
    [openGroup],
  );
  const group = groupIdx >= 0 ? STORIES[groupIdx] : null;

  // Запоминаем, на какой сторис остановились в каждой группе,
  // чтобы при уезде влево/вправо не «перематывать» её на первый кадр.
  useEffect(() => {
    if (!group) return;
    setLastIdx((prev) =>
      prev[group.id] === slideIndex ? prev : { ...prev, [group.id]: slideIndex },
    );
  }, [group, slideIndex]);

  // Предзагрузка кадров, чтобы смена сторис была мгновенной
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (groupIdx < 0) return;

    // Порядок важен: сначала текущий кадр, затем оставшиеся кадры этой
    // сторис, и только потом соседние группы. Грузим по очереди (не более
    // двух параллельно), чтобы браузер не «размазывал» канал на всё сразу.
    const urls: string[] = [];
    const push = (sl?: Slide) => {
      if (!sl) return;
      if (sl.img) urls.push(sl.img);
      if (sl.video?.poster) urls.push(sl.video.poster);
    };
    const cur = STORIES[groupIdx];
    if (cur) {
      push(cur.slides[slideIndex]);
      cur.slides.forEach((sl, i) => i !== slideIndex && push(sl));
    }
    [groupIdx + 1, groupIdx - 1, groupIdx + 2].forEach((i) => {
      STORIES[i]?.slides.forEach(push);
    });

    const queue = urls.filter((u, i) => urls.indexOf(u) === i);
    let cancelled = false;
    let cursor = 0;
    const pump = () => {
      if (cancelled) return;
      const u = queue[cursor++];
      if (!u) return;
      const im = new Image();
      im.decoding = "async";
      im.onload = im.onerror = pump;
      im.src = u;
    };
    pump();
    pump();
    return () => {
      cancelled = true;
    };
  }, [groupIdx, slideIndex]);




  const markViewed = useCallback((id: number, upTo: number) => {
    setViewed((prev) => ({ ...prev, [id]: Math.max(prev[id] ?? 0, upTo) }));
  }, []);

  const close = useCallback(() => {
    setOpenGroup(null);
    setSlideIndex(0);
    setProgress(0);
  }, []);

  // Как в инсте: открываем группу с первой непросмотренной сторис
  const startIndexFor = useCallback(
    (g: StoryGroup) => {
      const seen = viewed[g.id] ?? 0;
      return seen >= g.slides.length ? 0 : seen;
    },
    [viewed],
  );

  const openGroupAt = useCallback(
    (g: StoryGroup, preferredIdx?: number) => {
      const i = preferredIdx !== undefined ? preferredIdx : startIndexFor(g);
      setOpenGroup(g.id);
      setSlideIndex(i);
      setProgress(0);
      markViewed(g.id, i + 1);
    },
    [markViewed, startIndexFor],
  );

  const open = useCallback(
    (id: number) => {
      const g = STORIES.find((x) => x.id === id);
      if (g) openGroupAt(g);
    },
    [openGroupAt],
  );

  const next = useCallback(() => {
    if (!group) return;
    if (slideIndex + 1 < group.slides.length) {
      const i = slideIndex + 1;
      setSlideIndex(i);
      setProgress(0);
      markViewed(group.id, i + 1);
      return;
    }
    markViewed(group.id, group.slides.length);
    const nextGroup = STORIES[groupIdx + 1];
    if (nextGroup) {
      openGroupAt(nextGroup, lastIdx[nextGroup.id]);
    } else {
      close();
    }
  }, [group, groupIdx, slideIndex, markViewed, close, openGroupAt, lastIdx]);


  const prev = useCallback(() => {
    if (!group) return;
    if (slideIndex > 0) {
      setSlideIndex(slideIndex - 1);
      setProgress(0);
      return;
    }
    const prevGroup = STORIES[groupIdx - 1];
    if (prevGroup) openGroupAt(prevGroup, lastIdx[prevGroup.id]);
  }, [group, groupIdx, slideIndex, openGroupAt, lastIdx]);

  const goNextGroup = useCallback((preferredIdx?: number) => {
    const g = STORIES[groupIdx + 1];
    if (!g) return close();
    openGroupAt(g, preferredIdx);
  }, [groupIdx, openGroupAt, close]);

  const goPrevGroup = useCallback((preferredIdx?: number) => {
    const g = STORIES[groupIdx - 1];
    if (!g) return;
    openGroupAt(g, preferredIdx);
  }, [groupIdx, openGroupAt]);

  // Автопрокрутка
  useEffect(() => {
    if (!group || paused) return;

    const slide = group.slides[slideIndex];
    let duration = SLIDE_MS;
    let videoEl: HTMLVideoElement | null = null;

    const findVideo = () => {
      // Ищем видео в текущем активном контейнере группы
      const container = document.querySelector(`.lv-story-slide[data-active="true"]`);
      if (!container) return null;
      // Ищем видео внутри видимого слайда (opacity-100)
      const visibleSlide = container.querySelector('.opacity-100');
      if (!visibleSlide) return null;
      return visibleSlide.querySelector('video') as HTMLVideoElement;
    };

    if (slide.video) {
      videoEl = findVideo();
    }

    let start = performance.now() - progress * duration;

    const tick = (t: number) => {
      if (!videoEl && slide.video) {
        videoEl = findVideo();
      }

      let currentDuration = duration;
      if (videoEl && !isNaN(videoEl.duration) && videoEl.duration > 0) {
        currentDuration = videoEl.duration * 1000;
      }

      let p;
      if (videoEl && !isNaN(videoEl.duration) && videoEl.duration > 0) {
        // Синхронизируемся с видео
        p = videoEl.currentTime / videoEl.duration;
        
        // Переход если видео закончилось
        if (videoEl.ended || p >= 0.999) {
          next();
          return;
        }
      } else {
        // Стандартный таймер для фото или пока видео не загрузилось
        p = Math.min(1, (t - start) / currentDuration);
        if (p >= 1) {
          next();
          return;
        }
      }
      
      setProgress(p);
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [group?.id, slideIndex, paused, progress]); // Добавил progress для корректного возобновления после паузы

  // Клавиатура + блокировка скролла
  useEffect(() => {
    if (!group) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [group, close, next, prev]);

  // Лента аватарок: центрируем, если всё влезает; иначе — драг-слайдер с фейдом
  const rowRef = useRef<HTMLDivElement>(null);
  const [overflowing, setOverflowing] = useState(false);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  const [dragging, setDragging] = useState(false);
  const rowDrag = useRef<{ x: number; left: number; moved: boolean } | null>(null);
  const rowMoved = useRef(false);

  const syncRow = useCallback(() => {
    const el = rowRef.current;
    if (!el) return;
    const over = el.scrollWidth - el.clientWidth > 24;
    setOverflowing(over);
    setAtStart(el.scrollLeft <= 2);
    setAtEnd(el.scrollLeft >= el.scrollWidth - el.clientWidth - 2);
  }, []);

  useIsomorphicLayoutEffect(() => {
    syncRow();
    const el = rowRef.current;
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(syncRow) : null;
    if (el && ro) ro.observe(el);
    window.addEventListener("resize", syncRow);
    return () => {
      window.removeEventListener("resize", syncRow);
      ro?.disconnect();
    };
  }, [syncRow]);

  const fadeMask =
    !overflowing
      ? "none"
      : `linear-gradient(to right, ${atStart ? "#000 0, #000 0" : "transparent 0, #000 88px"}, ${
          atEnd ? "#000 100%" : "#000 calc(100% - 88px), transparent 100%"
        })`;

  return (
    <div id="media">
      <div
        ref={rowRef}
        onScroll={syncRow}
        onPointerDown={(e) => {
          const el = rowRef.current;
          if (!el || !overflowing) return;
          rowDrag.current = { x: e.clientX, left: el.scrollLeft, moved: false };
          rowMoved.current = false;
          setDragging(true);
        }}
        onPointerMove={(e) => {
          const d = rowDrag.current;
          const el = rowRef.current;
          if (!d || !el) return;
          const dx = e.clientX - d.x;
          if (Math.abs(dx) > 4) {
            d.moved = true;
            rowMoved.current = true;
          }
          el.scrollLeft = d.left - dx;
        }}
        onPointerUp={() => {
          rowDrag.current = null;
          setDragging(false);
          setTimeout(() => (rowMoved.current = false), 0);
        }}
        onPointerLeave={() => {
          rowDrag.current = null;
          setDragging(false);
        }}
        className={`flex gap-5 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${
          overflowing
            ? `overflow-x-auto ${dragging ? "cursor-grabbing" : "cursor-grab"}`
            : "overflow-x-visible justify-start"
        }`}
        style={
          fadeMask === "none"
            ? { maskImage: "none", WebkitMaskImage: "none" }
            : { maskImage: fadeMask, WebkitMaskImage: fadeMask, touchAction: "pan-y" }
        }
      >
        {STORIES.map((s) => {
          const segs = segmentPaths(s.slides.length);
          const seen = viewed[s.id] ?? 0;
          return (
            <button
              key={s.id}
              onClick={() => {
                if (rowMoved.current) return;
                open(s.id);
              }}
              draggable={false}
              className="story-item group flex shrink-0 cursor-pointer flex-col items-center gap-2"
            >
              <span
                className="relative block"
                style={{ width: "var(--lv-ring, 106px)", height: "var(--lv-ring, 106px)" }}
              >
                <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full -rotate-90">
                  <defs>
                    <linearGradient id={`ig-ring-${gradientScope}-${s.id}`} x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#f09433" />
                      <stop offset="25%" stopColor="#e6683c" />
                      <stop offset="50%" stopColor="#dc2743" />
                      <stop offset="75%" stopColor="#cc2366" />
                      <stop offset="100%" stopColor="#bc1888" />
                    </linearGradient>
                  </defs>
                  {segs.map((seg, i) => (
                    <circle
                      key={i}
                      cx="50"
                      cy="50"
                      r={seg.r}
                      fill="none"
                      data-story={s.id}
                      data-seg={i}
                      strokeWidth={STROKE}
                      strokeLinecap="round"
                      strokeDasharray={seg.dash}
                      strokeDashoffset={seg.offset}
                      stroke={i < seen ? VIEWED_STROKE : `url(#ig-ring-${gradientScope}-${s.id})`}
                      className="transition-[stroke] duration-300"
                    />

                  ))}
                </svg>
                <span
                  className="absolute block overflow-hidden rounded-full"
                  style={{ inset: STROKE + PAD }}
                >
                  <img
                    src={s.img}
                    alt={s.title}
                    loading="lazy"
                    className={`block h-full w-full rounded-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform group-hover:scale-[1.08] ${
                      s.id === 9 ? "object-[center_0%]" : s.id === 10 ? "object-[center_30%]" : ""
                    }`}
                  />
                </span>
              </span>

              <span
                className="lv-story-cap max-w-[132px] truncate text-center text-foreground"
                style={{ fontSize: "15px", fontWeight: 400, letterSpacing: "-0.025em" }}
              >
                {s.title}
              </span>
            </button>
          );
        })}
      </div>

      {group && (
        <div
          className="lv-stories-viewer fixed inset-0 z-[80] overflow-hidden bg-black/70 backdrop-blur-md animate-fade-in"
          onClick={close}
        >
          <button
            onClick={close}
            className="lv-stories-close absolute right-5 top-5 z-30 grid h-11 w-11 cursor-pointer place-items-center rounded-full bg-white/15 text-white backdrop-blur-md transition-opacity duration-200 ease-out hover:opacity-80 md:h-auto md:w-auto md:rounded-full md:bg-white md:px-5 md:py-2 md:text-[14px] md:font-medium md:text-black"
          >
            <svg className="h-5 w-5 md:hidden" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M5 5l14 14M19 5L5 19" /></svg>
            <span className="hidden md:inline">Закрыть</span>
          </button>

          {/* Лента: активная сторис по центру, соседние — уменьшенные по бокам */}
          <div
            className="absolute left-1/2 top-1/2 z-10"
            style={{
              transform: `translate(-50%, -50%) translateX(calc(-1 * ${groupIdx} * (var(--st-w) + var(--st-gap))))`,
              transition: "transform 400ms cubic-bezier(0.16, 1, 0.3, 1)",
              width: 0,
              height: 0,
            }}
          >
            {STORIES.map((g, i) => {
              const active = i === groupIdx;
              if (Math.abs(i - groupIdx) > 3) return null;
              return (
                <div
                  key={g.id}
                  className="lv-story-slide absolute top-1/2 cursor-pointer will-change-transform"
                  data-active={active ? "true" : "false"}
                  style={{
                    left: `calc(${i} * (var(--st-w) + var(--st-gap)))`,
                    width: "var(--st-w)",
                    height: "var(--st-h)",
                    transform: `translate(-50%, -50%) scale(${active ? 1 : 0.88})`,
                  }}
                  onClick={(e) => e.stopPropagation()}
                >
                  <div
                    className="relative h-full w-full cursor-pointer select-none overflow-hidden rounded-2xl bg-neutral-900 shadow-[0_30px_90px_rgba(0,0,0,0.45)]"
                    onPointerDown={(e) => {
                      dragRef.current = { x: e.clientX, t: performance.now() };
                      if (active) setPaused(true);
                    }}
                    onPointerUp={(e) => {
                      setPaused(false);
                      const d = dragRef.current;
                      dragRef.current = null;
                      if (!d) return;
                      const dx = e.clientX - d.x;
                      if (!active) {
                        // клик по соседней сторис — переходим к ней
                        if (Math.abs(dx) < 40) {
                          i > groupIdx ? goNextGroup(lastIdx[g.id]) : goPrevGroup(lastIdx[g.id]);
                        }
                        return;
                      }
                      if (Math.abs(dx) > 60) {
                        if (dx < 0) {
                          goNextGroup(lastIdx[STORIES[groupIdx + 1]?.id]);
                        } else {
                          goPrevGroup(lastIdx[STORIES[groupIdx - 1]?.id]);
                        }
                        return;
                      }
                      if (performance.now() - d.t > 350) return; // холд-пауза
                      const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
                      (e.clientX - rect.left) / rect.width < 0.33 ? prev() : next();
                    }}
                    onPointerLeave={() => {
                      setPaused(false);
                      dragRef.current = null;
                    }}
                    >
                      {g.slides.map((slide, si) => {
                        const isCurrent = active
                          ? si === slideIndex
                          : si === Math.min(lastIdx[g.id] ?? 0, g.slides.length - 1);
                        
                        // Загружаем медиа только для текущей или соседних групп, и только если это текущий слайд или мы в активной группе (для прелоада)
                        const shouldRender = (active || Math.abs(groupIdx - i) <= 1) && (isCurrent || active);
                        if (!shouldRender) return null;

                        const hasCaption = Boolean(slide.title || slide.text);
                        const link = slide.link;

                        return (
                          <div
                            key={si}
                            className={`absolute inset-0 transition-opacity duration-300 ${
                              isCurrent ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
                            }`}
                          >
                            {slide.video ? (
                              <video
                                ref={(el) => {
                                  if (el) {
                                    if (isCurrent && active && !paused) {
                                      el.muted = false;
                                      el.play().catch(() => {
                                        el.muted = true;
                                        el.play().catch(() => {});
                                      });
                                    } else {
                                      el.pause();
                                      if (!isCurrent || !active) {
                                        el.currentTime = 0;
                                      }
                                    }
                                  }
                                }}
                                preload={isCurrent && active ? "auto" : "none"}
                                playsInline
                                onLoadedMetadata={(e) => {
                                  // Принудительно триггерим обновление эффекта автопрокрутки 
                                  // когда метаданные видео (включая duration) загружены
                                  if (isCurrent && active) {
                                    setProgress(0);
                                  }
                                }}
                                className="absolute inset-0 h-full w-full object-contain"
                              >
                                <source src={slide.video.mp4} type="video/mp4" />
                                {slide.video.webm && <source src={slide.video.webm} type="video/webm" />}
                              </video>
                            ) : (
                              <img
                                loading={isCurrent && active ? "eager" : "lazy"}
                                fetchPriority={isCurrent && active ? "high" : "low"}
                                decoding="async"
                                src={slide.img ?? g.img}
                                alt={g.title}
                                className={`absolute inset-0 h-full w-full object-contain ${
                                  !slide.img && g.id === 9 ? "object-[center_0%]" : !slide.img && g.id === 10 ? "object-[center_30%]" : ""
                                }`}
                                draggable={false}
                              />
                            )}

                            <div
                              className={`absolute inset-0 ${
                                hasCaption || link?.label
                                  ? "bg-gradient-to-t from-black/80 via-transparent to-black/40"
                                  : "bg-gradient-to-t from-black/25 via-transparent to-black/25"
                              }`}
                            />
                          </div>
                        );
                      })}
                      {(() => {
                        const shown = active
                          ? slideIndex
                          : Math.min(lastIdx[g.id] ?? 0, g.slides.length - 1);
                        const slide = g.slides[shown];
                        const hasCaption = Boolean(slide.title || slide.text);
                        const link = slide.link;
                        return (
                          <div className="relative z-20 h-full w-full pointer-events-none">
                            <div className="pointer-events-auto h-full w-full">


                          {/* Полоски прогресса */}
                          <div className="absolute left-4 right-4 top-4 z-10 flex gap-[6px]">
                            {g.slides.map((_, si) => (
                              <span
                                key={si}
                                className="h-[3px] flex-1 overflow-hidden rounded-full bg-white/35"
                              >
                                <span
                                  className="block h-full rounded-full bg-white"
                                  style={{
                                    width: !active
                                      ? si <= shown
                                        ? "100%"
                                        : "0%"
                                      : si < slideIndex
                                        ? "100%"
                                        : si === slideIndex
                                          ? `${progress * 100}%`
                                          : "0%",

                                  }}
                                />
                              </span>
                            ))}
                          </div>

                          <div className="absolute left-4 right-4 top-9 z-10 flex items-center gap-2">
                            <span className="text-[15px] font-medium text-white/90">{g.title}</span>
                          </div>

                            {/* Кликабельная область поверх картинки */}
                            {link?.rect && (
                              <a
                                href={link.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Читайте нас на РБК"
                                onPointerDown={(e) => e.stopPropagation()}
                                onPointerUp={(e) => e.stopPropagation()}
                                className="absolute z-20 cursor-pointer bg-transparent"
                                style={{
                                  top: link.rect.top,
                                  left: link.rect.left,
                                  width: link.rect.width,
                                  height: link.rect.height,
                                }}
                              />
                            )}

                          {(hasCaption || link?.label) && (
                            <div className="absolute inset-x-0 bottom-0 z-10 p-6 text-white">
                              {slide.title && (
                                <p
                                  key={`${g.id}-${shown}`}
                                  className="animate-fade-in max-w-[80%] text-[26px] font-medium leading-[1.15] tracking-[-0.02em]"
                                >
                                  {slide.title}
                                </p>
                              )}
                              {slide.text && (
                                <p
                                  key={`t-${g.id}-${shown}`}
                                  className="animate-fade-in mt-3 max-w-[80%] text-[16px] leading-[1.35] text-white/85"
                                >
                                  {slide.text}
                                </p>
                              )}
                              {link?.label && (
                                <div className="flex justify-center">
                                  {link.href.startsWith("http") ? (
                                    <a
                                      href={link.href}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      onPointerDown={(e) => e.stopPropagation()}
                                      onPointerUp={(e) => e.stopPropagation()}
                                      className="animate-fade-in mt-5 inline-flex cursor-pointer items-center rounded-full bg-white px-10 py-4 text-[18px] font-medium text-black transition-colors duration-200 ease-out hover:bg-neutral-200"
                                    >
                                      {link.label}
                                    </a>
                                  ) : (
                                    <Link
                                      to={link.href}
                                      onPointerDown={(e) => e.stopPropagation()}
                                      onPointerUp={(e) => e.stopPropagation()}
                                      onClick={close}
                                      className="animate-fade-in mt-5 inline-flex cursor-pointer items-center rounded-full bg-white px-10 py-4 text-[18px] font-medium text-black transition-colors duration-200 ease-out hover:bg-neutral-200"
                                    >
                                      {link.label}
                                    </Link>
                                  )}
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })()}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
